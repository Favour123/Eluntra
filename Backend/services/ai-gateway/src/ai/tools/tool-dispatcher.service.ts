import { Injectable, Logger } from '@nestjs/common';
import { loadEnvConfig } from '../../config/env.config';
import { ActionCard, RequestContext } from '../types/ai.types';

interface ToolRouteDefinition {
  service: string;
  label: string;
  route: string;
  method: 'POST' | 'GET';
  buildUrl: (args: Record<string, unknown>) => string;
  jobType?: string;
}

export interface ToolDispatchResult {
  action: ActionCard;
  toolResponsePayload: Record<string, unknown>;
}

@Injectable()
export class ToolDispatcherService {
  private readonly logger = new Logger(ToolDispatcherService.name);
  private readonly config = loadEnvConfig();

  private readonly toolMap: Record<string, ToolRouteDefinition> = {
    compress_pdf: {
      service: 'pdf-service',
      label: 'Compress PDF',
      route: '/compress-pdf',
      method: 'POST',
      buildUrl: () => `${this.config.services.pdfServiceUrl}/pdf/compress`,
      jobType: 'pdf.compress',
    },
    merge_pdf: {
      service: 'pdf-service',
      label: 'Merge PDFs',
      route: '/merge-pdf',
      method: 'POST',
      buildUrl: () => `${this.config.services.pdfServiceUrl}/pdf/merge`,
      jobType: 'pdf.merge',
    },
    split_pdf: {
      service: 'pdf-service',
      label: 'Split PDF',
      route: '/compress-pdf',
      method: 'POST',
      buildUrl: () => `${this.config.services.pdfServiceUrl}/pdf/split`,
      jobType: 'pdf.split',
    },
    images_to_pdf: {
      service: 'pdf-service',
      label: 'Images to PDF',
      route: '/image-to-pdf',
      method: 'POST',
      buildUrl: () => `${this.config.services.pdfServiceUrl}/pdf/images-to-pdf`,
      jobType: 'pdf.images_to_pdf',
    },
    compress_image: {
      service: 'image-service',
      label: 'Compress Image',
      route: '/compress-image',
      method: 'POST',
      buildUrl: () => `${this.config.services.imageServiceUrl}/images/compress`,
      jobType: 'image.compress',
    },
    convert_image: {
      service: 'image-service',
      label: 'Convert Image',
      route: '/convert-image',
      method: 'POST',
      buildUrl: () => `${this.config.services.imageServiceUrl}/images/convert`,
      jobType: 'image.convert',
    },
    resize_image: {
      service: 'image-service',
      label: 'Resize Image',
      route: '/compress-image',
      method: 'POST',
      buildUrl: () => `${this.config.services.imageServiceUrl}/images/resize`,
      jobType: 'image.resize',
    },
    compress_video: {
      service: 'video-service',
      label: 'Compress Video',
      route: '/compress-video',
      method: 'POST',
      buildUrl: () => `${this.config.services.videoServiceUrl}/videos/compress`,
      jobType: 'video.compress',
    },
    trim_video: {
      service: 'video-service',
      label: 'Trim Video',
      route: '/compress-video',
      method: 'POST',
      buildUrl: () => `${this.config.services.videoServiceUrl}/videos/trim`,
      jobType: 'video.trim',
    },
    video_to_gif: {
      service: 'video-service',
      label: 'Video to GIF',
      route: '/compress-video',
      method: 'POST',
      buildUrl: () => `${this.config.services.videoServiceUrl}/videos/to-gif`,
      jobType: 'video.to_gif',
    },
    extract_audio: {
      service: 'video-service',
      label: 'Extract Audio',
      route: '/compress-video',
      method: 'POST',
      buildUrl: () => `${this.config.services.videoServiceUrl}/videos/extract-audio`,
      jobType: 'video.extract_audio',
    },
    generate_presentation: {
      service: 'presentation-service',
      label: 'Generate Presentation',
      route: '/text-editor',
      method: 'POST',
      buildUrl: () => `${this.config.services.presentationServiceUrl}/presentations/generate`,
      jobType: 'presentation.generate',
    },
    convert_docx_to_pptx: {
      service: 'presentation-service',
      label: 'Convert DOCX to PPTX',
      route: '/text-editor',
      method: 'POST',
      buildUrl: () => `${this.config.services.presentationServiceUrl}/presentations/convert-docx`,
      jobType: 'presentation.convert_docx',
    },
    check_job_status: {
      service: 'job-service',
      label: 'Check Job Status',
      route: '/chat',
      method: 'GET',
      buildUrl: (args) =>
        `${this.config.services.jobServiceUrl}/jobs/${encodeURIComponent(String(args.jobId || ''))}`,
    },
  };

  async dispatch(
    toolName: string,
    args: Record<string, unknown>,
    ctx: RequestContext,
  ): Promise<ToolDispatchResult> {
    const def = this.toolMap[toolName];
    if (!def) {
      const action: ActionCard = {
        tool: toolName,
        label: toolName,
        service: 'ai-gateway',
        route: '/chat',
        status: 'failed',
        summary: `Unknown tool "${toolName}".`,
      };
      return {
        action,
        toolResponsePayload: { ok: false, error: `Unknown tool: ${toolName}` },
      };
    }

    const url = def.buildUrl(args);
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'x-tenant-id': ctx.tenantId,
      'x-user-id': ctx.userId,
    };
    if (ctx.authorization) {
      headers['authorization'] = ctx.authorization;
    }

    try {
      const response = await this.fetchWithTimeout(url, {
        method: def.method,
        headers,
        body: def.method === 'POST' ? JSON.stringify(args) : undefined,
      });

      const bodyText = await response.text();
      let parsed: Record<string, unknown> = {};
      try {
        parsed = bodyText ? (JSON.parse(bodyText) as Record<string, unknown>) : {};
      } catch {
        parsed = { raw: bodyText };
      }

      if (!response.ok) {
        const errorSummary =
          String(parsed.message || parsed.error || `HTTP ${response.status}`) ||
          `${def.service} returned ${response.status}`;
        const action: ActionCard = {
          tool: toolName,
          label: def.label,
          service: def.service,
          route: def.route,
          status: 'failed',
          summary: `${def.label} failed on ${def.service}: ${errorSummary}`,
          data: parsed,
        };
        return {
          action,
          toolResponsePayload: {
            ok: false,
            status: 'failed',
            service: def.service,
            httpStatus: response.status,
            error: errorSummary,
            playgroundRoute: def.route,
          },
        };
      }

      let jobId = this.extractJobId(parsed);

      // For PDF/media operations that did not return a jobId directly, try registering a tracking job in job-service
      if (!jobId && def.jobType && def.service !== 'job-service') {
        jobId = await this.tryCreateTrackingJob(def.jobType, args, parsed, headers);
      }

      const rawStatus = String(parsed.status || '').toLowerCase();
      const actionStatus =
        rawStatus === 'completed' || rawStatus === 'done' || rawStatus === 'succeeded'
          ? 'completed'
          : 'queued';

      const summary = this.buildSuccessSummary(def.label, def.service, actionStatus, jobId, args, parsed);

      const action: ActionCard = {
        tool: toolName,
        label: def.label,
        service: def.service,
        route: def.route,
        status: actionStatus,
        ...(jobId ? { jobId } : {}),
        summary,
        data: parsed,
      };

      return {
        action,
        toolResponsePayload: {
          ok: true,
          status: actionStatus,
          service: def.service,
          jobId: jobId || null,
          playgroundRoute: def.route,
          result: parsed,
        },
      };
    } catch (error) {
      const errMsg = error instanceof Error ? error.message : String(error);
      this.logger.warn(`Downstream call to ${def.service} (${url}) failed: ${errMsg}`);

      const summary = `${def.service} is currently offline; prepared ${def.label} with your parameters. Open ${def.route} to run it locally.`;
      const action: ActionCard = {
        tool: toolName,
        label: def.label,
        service: def.service,
        route: def.route,
        status: 'offline_fallback',
        summary,
        data: {
          requestedArgs: args,
          targetEndpoint: url,
          reason: errMsg,
        },
      };

      return {
        action,
        toolResponsePayload: {
          ok: false,
          status: 'offline_fallback',
          service: def.service,
          playgroundRoute: def.route,
          requestedArgs: args,
          message: summary,
        },
      };
    }
  }

  private async tryCreateTrackingJob(
    jobType: string,
    args: Record<string, unknown>,
    serviceResult: Record<string, unknown>,
    headers: Record<string, string>,
  ): Promise<string | undefined> {
    try {
      const res = await this.fetchWithTimeout(`${this.config.services.jobServiceUrl}/jobs`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          type: jobType,
          payload: args,
          metadata: { source: 'ai-gateway', serviceResult },
        }),
      });
      if (!res.ok) return undefined;
      const json = (await res.json()) as Record<string, unknown>;
      return this.extractJobId(json);
    } catch {
      return undefined;
    }
  }

  private extractJobId(payload: Record<string, unknown>): string | undefined {
    const candidates = [
      payload.jobId,
      payload.job_id,
      payload.operationId,
      payload.operation_id,
      payload.id,
      (payload.job as Record<string, unknown> | undefined)?.id,
      (payload.data as Record<string, unknown> | undefined)?.jobId,
      (payload.data as Record<string, unknown> | undefined)?.id,
    ];
    for (const c of candidates) {
      if (typeof c === 'string' && c.trim().length > 0) {
        return c.trim();
      }
    }
    return undefined;
  }

  private buildSuccessSummary(
    label: string,
    service: string,
    status: 'queued' | 'completed',
    jobId: string | undefined,
    args: Record<string, unknown>,
    parsed: Record<string, unknown>,
  ): string {
    if (service === 'job-service') {
      const jobState = String(parsed.status || 'unknown');
      const progress = parsed.progress !== undefined ? ` (${parsed.progress}%)` : '';
      return `Job ${args.jobId || jobId || ''} is currently ${jobState}${progress}.`;
    }
    const target =
      typeof args.fileName === 'string'
        ? ` for "${args.fileName}"`
        : typeof args.title === 'string'
          ? ` for "${args.title}"`
          : '';
    const jobSuffix = jobId ? ` (Job ID: ${jobId})` : '';
    return `${label}${target} ${status} via ${service}${jobSuffix}.`;
  }

  private async fetchWithTimeout(url: string, init: RequestInit): Promise<Response> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), this.config.serviceTimeoutMs);
    try {
      return await fetch(url, { ...init, signal: controller.signal });
    } finally {
      clearTimeout(timeout);
    }
  }
}
