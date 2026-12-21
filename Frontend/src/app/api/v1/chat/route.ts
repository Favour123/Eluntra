import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export interface ChatAttachmentMeta {
  name: string;
  type: string;
  size: number;
}

export interface ChatActionCard {
  tool: string;
  label: string;
  route: string;
  service: string;
  status: 'ready' | 'queued' | 'processing' | 'completed' | 'fallback' | 'failed';
  jobId?: string;
  summary: string;
  params?: Record<string, unknown>;
}

export interface ChatResponsePayload {
  reply: string;
  interactionId: string | null;
  sessionId?: string;
  model: string;
  source: 'ai-gateway' | 'gemini-direct' | 'local-router';
  actions: ChatActionCard[];
  note?: string;
}

interface ChatRequestBody {
  message?: string;
  interactionId?: string | null;
  sessionId?: string | null;
  model?: string;
  attachments?: ChatAttachmentMeta[];
}

const ALLOWED_MODELS = new Set([
  'gemini-4-hydrogen',
  'gemini-4-neon',
  'gemini-4-carbon',
]);

const DEFAULT_MODEL = 'gemini-4-hydrogen';

function normalizeModel(requested?: string): { model: string; note?: string } {
  if (!requested) {
    return { model: DEFAULT_MODEL };
  }
  const trimmed = requested.trim();
  if (ALLOWED_MODELS.has(trimmed)) {
    return { model: trimmed };
  }
  return {
    model: DEFAULT_MODEL,
    note: `Substituted deprecated or unsupported model "${trimmed}" with "${DEFAULT_MODEL}".`,
  };
}

interface ToolCatalogEntry {
  label: string;
  route: string;
  service: string;
  description: string;
  parameters: Record<string, unknown>;
}

const ELUNTRA_TOOL_CATALOG: Record<string, ToolCatalogEntry> = {
  compress_pdf: {
    label: 'Compress PDF Studio',
    route: '/compress-pdf',
    service: 'pdf-service',
    description:
      'Compress a PDF file to reduce its file size while preserving readability. Use when the user wants to shrink a PDF, hit a target MB size, or optimize a PDF for email/upload.',
    parameters: {
      type: 'object',
      properties: {
        fileName: { type: 'string', description: 'Name of the PDF file if provided.' },
        targetSizeMb: { type: 'number', description: 'Target file size in MB, if specified.' },
        compressionLevel: {
          type: 'string',
          enum: ['extreme', 'recommended', 'less'],
          description: 'Compression preset.',
        },
      },
    },
  },
  merge_pdf: {
    label: 'Merge PDF Studio',
    route: '/merge-pdf',
    service: 'pdf-service',
    description:
      'Merge or combine multiple PDF files into a single ordered PDF document, or split/reorder PDF pages.',
    parameters: {
      type: 'object',
      properties: {
        fileCount: { type: 'number', description: 'Number of PDF files to combine.' },
        outputName: { type: 'string', description: 'Desired merged PDF filename.' },
      },
    },
  },
  images_to_pdf: {
    label: 'Image to PDF Studio',
    route: '/image-to-pdf',
    service: 'pdf-service',
    description: 'Convert one or more images (JPG, PNG, WebP) into a single PDF document.',
    parameters: {
      type: 'object',
      properties: {
        imageCount: { type: 'number', description: 'Number of images to combine into PDF.' },
        orientation: { type: 'string', enum: ['portrait', 'landscape', 'auto'] },
      },
    },
  },
  compress_image: {
    label: 'Compress Image Studio',
    route: '/compress-image',
    service: 'image-service',
    description: 'Compress PNG, JPG, or WebP images to reduce file size for web or sharing.',
    parameters: {
      type: 'object',
      properties: {
        fileName: { type: 'string', description: 'Image filename if provided.' },
        quality: { type: 'number', description: 'Target quality from 1 to 100.' },
      },
    },
  },
  convert_image: {
    label: 'Convert Image Studio',
    route: '/convert-image',
    service: 'image-service',
    description: 'Convert images between formats such as PNG, JPG, WebP, or AVIF.',
    parameters: {
      type: 'object',
      properties: {
        fileName: { type: 'string', description: 'Image filename if provided.' },
        targetFormat: { type: 'string', enum: ['png', 'jpg', 'webp', 'avif'] },
      },
    },
  },
  compress_video: {
    label: 'Compress Video Studio',
    route: '/compress-video',
    service: 'video-service',
    description:
      'Compress MP4, MOV, or WebM videos using FFmpeg presets (extreme, recommended, less) or reduce 1080p/4K bitrate.',
    parameters: {
      type: 'object',
      properties: {
        fileName: { type: 'string', description: 'Video filename if provided.' },
        resolution: { type: 'string', description: 'Target or source resolution (e.g., 1080p, 720p).' },
        preset: { type: 'string', enum: ['extreme', 'recommended', 'less'] },
      },
    },
  },
  generate_presentation: {
    label: 'Presentation & Slide Studio',
    route: '/text-editor',
    service: 'presentation-service',
    description:
      'Create a structured slide deck outline, board presentation, or convert notes/DOCX into PowerPoint (.pptx).',
    parameters: {
      type: 'object',
      properties: {
        topic: { type: 'string', description: 'Presentation topic or title.' },
        slideCount: { type: 'number', description: 'Requested number of slides.' },
        audience: { type: 'string', description: 'Target audience (e.g., board, investors, team).' },
      },
    },
  },
  write_document: {
    label: 'Text Editor & Document Export',
    route: '/text-editor',
    service: 'presentation-service',
    description:
      'Draft, format, or export reports, memos, and articles to Word (.docx), PDF, or PowerPoint (.pptx).',
    parameters: {
      type: 'object',
      properties: {
        title: { type: 'string', description: 'Document title or topic.' },
        exportFormat: { type: 'string', enum: ['pdf', 'docx', 'pptx'] },
      },
    },
  },
};

const SYSTEM_INSTRUCTION = `You are Eluntra AI, the unified conversational orchestrator for the Eluntra productivity suite.
Eluntra provides instant browser studios and distributed microservices for:
- PDF Studio (/compress-pdf, /merge-pdf, /image-to-pdf) powered by pdf-service
- Image Studio (/compress-image, /convert-image) powered by image-service
- Video Studio (/compress-video) powered by video-service (FFmpeg)
- Presentation & Document Studio (/text-editor for DOCX, PDF, and PPTX export) powered by presentation-service

When a user asks to perform a file, media, document, or presentation task:
1. Call the appropriate Eluntra tool function(s) so the UI renders a live action card and one-click button to the exact studio.
2. Provide a concise, structured, helpful response. If they asked for a slide deck outline or report draft, actually write the high-quality outline or draft in your reply AND trigger the relevant studio tool so they can export it immediately.
3. If files are attached, reference their names and sizes in your recommendation.`;

const GEMINI_TOOLS = Object.entries(ELUNTRA_TOOL_CATALOG).map(([name, def]) => ({
  type: 'function' as const,
  name,
  description: def.description,
  parameters: def.parameters,
}));

function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const idx = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const value = bytes / 1024 ** idx;
  return `${value >= 10 || idx === 0 ? value.toFixed(0) : value.toFixed(1)} ${units[idx]}`;
}

function buildUserPrompt(message: string, attachments?: ChatAttachmentMeta[]): string {
  if (!attachments || attachments.length === 0) {
    return message;
  }
  const fileLines = attachments.map(
    (f) => `- ${f.name} (${f.type || 'unknown mime'}, ${formatBytes(f.size)})`
  );
  return `${message}\n\n[Attached files metadata]\n${fileLines.join('\n')}`;
}

function inferRouteForTool(toolName: string): { label: string; route: string; service: string } {
  const direct = ELUNTRA_TOOL_CATALOG[toolName];
  if (direct) {
    return { label: direct.label, route: direct.route, service: direct.service };
  }
  const lower = toolName.toLowerCase();
  if (lower.includes('merge') || lower.includes('split')) {
    return { label: 'Merge PDF Studio', route: '/merge-pdf', service: 'pdf-service' };
  }
  if (lower.includes('image_to_pdf') || lower.includes('images_to_pdf')) {
    return { label: 'Image to PDF Studio', route: '/image-to-pdf', service: 'pdf-service' };
  }
  if (lower.includes('pdf')) {
    return { label: 'Compress PDF Studio', route: '/compress-pdf', service: 'pdf-service' };
  }
  if (lower.includes('video') || lower.includes('gif') || lower.includes('audio')) {
    return { label: 'Compress Video Studio', route: '/compress-video', service: 'video-service' };
  }
  if (lower.includes('convert_image')) {
    return { label: 'Convert Image Studio', route: '/convert-image', service: 'image-service' };
  }
  if (lower.includes('image')) {
    return { label: 'Compress Image Studio', route: '/compress-image', service: 'image-service' };
  }
  return { label: 'Text Editor & Export Studio', route: '/text-editor', service: 'presentation-service' };
}

function summarizeToolAction(toolName: string, args: Record<string, unknown>): string {
  const parts: string[] = [];
  if (typeof args.fileName === 'string' && args.fileName) {
    parts.push(`File: ${args.fileName}`);
  }
  if (typeof args.targetSizeMb === 'number') {
    parts.push(`Target <= ${args.targetSizeMb} MB`);
  }
  if (typeof args.compressionLevel === 'string') {
    parts.push(`Preset: ${args.compressionLevel}`);
  }
  if (typeof args.preset === 'string') {
    parts.push(`Preset: ${args.preset}`);
  }
  if (typeof args.resolution === 'string') {
    parts.push(`Resolution: ${args.resolution}`);
  }
  if (typeof args.targetFormat === 'string') {
    parts.push(`Format: ${args.targetFormat.toUpperCase()}`);
  }
  if (typeof args.slideCount === 'number') {
    parts.push(`${args.slideCount} slides`);
  }
  if (typeof args.topic === 'string' && args.topic) {
    parts.push(`Topic: ${args.topic}`);
  }
  if (typeof args.exportFormat === 'string') {
    parts.push(`Export: ${args.exportFormat.toUpperCase()}`);
  }
  if (parts.length > 0) {
    return parts.join(' · ');
  }
  const info = inferRouteForTool(toolName);
  return `Ready to launch ${info.label} with your workflow parameters.`;
}

function normalizeGatewayResponse(
  raw: Record<string, unknown>,
  fallbackModel: string,
  note?: string
): ChatResponsePayload {
  const reply =
    (typeof raw.reply === 'string' && raw.reply) ||
    (typeof raw.response === 'string' && raw.response) ||
    (typeof raw.text === 'string' && raw.text) ||
    (typeof raw.message === 'string' && raw.message) ||
    'Request processed by Eluntra AI Gateway.';

  const interactionId =
    (typeof raw.interactionId === 'string' && raw.interactionId) ||
    (typeof raw.interaction_id === 'string' && raw.interaction_id) ||
    null;

  const sessionId =
    (typeof raw.sessionId === 'string' && raw.sessionId) ||
    (typeof raw.session_id === 'string' && raw.session_id) ||
    undefined;

  const model = (typeof raw.model === 'string' && raw.model) || fallbackModel;

  const rawActions = Array.isArray(raw.actions)
    ? raw.actions
    : Array.isArray(raw.toolCalls)
      ? raw.toolCalls
      : [];

  const actions: ChatActionCard[] = rawActions
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
    .map((item) => {
      const toolName = String(item.tool || item.name || 'write_document');
      const defaults = inferRouteForTool(toolName);
      const rawStatus = String(item.status || 'ready').toLowerCase();
      const mappedStatus = rawStatus === 'offline_fallback' ? 'fallback' : rawStatus;
      const validStatuses: ChatActionCard['status'][] = [
        'ready',
        'queued',
        'processing',
        'completed',
        'fallback',
        'failed',
      ];
      const status: ChatActionCard['status'] = validStatuses.includes(
        mappedStatus as ChatActionCard['status']
      )
        ? (mappedStatus as ChatActionCard['status'])
        : 'ready';

      return {
        tool: toolName,
        label: typeof item.label === 'string' ? item.label : defaults.label,
        route: typeof item.route === 'string' ? item.route : defaults.route,
        service: typeof item.service === 'string' ? item.service : defaults.service,
        status,
        jobId:
          typeof item.jobId === 'string'
            ? item.jobId
            : typeof item.job_id === 'string'
              ? item.job_id
              : undefined,
        summary:
          typeof item.summary === 'string'
            ? item.summary
            : `Routed to ${defaults.service} (${defaults.label}).`,
        params:
          item.params && typeof item.params === 'object'
            ? (item.params as Record<string, unknown>)
            : undefined,
      };
    });

  return {
    reply,
    interactionId,
    sessionId,
    model,
    source: 'ai-gateway',
    actions,
    note,
  };
}

async function callUpstreamGateway(
  gatewayBaseUrl: string,
  isDirectAiGateway: boolean,
  body: {
    message: string;
    interactionId?: string | null;
    sessionId?: string | null;
    model: string;
    attachments?: ChatAttachmentMeta[];
  },
  note?: string
): Promise<ChatResponsePayload> {
  const trimmedBase = gatewayBaseUrl.replace(/\/+$/, '');
  const endpoint = trimmedBase.endsWith('/chat')
    ? trimmedBase
    : isDirectAiGateway
      ? `${trimmedBase}/ai/chat`
      : `${trimmedBase}/api/v1/ai/chat`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      message: body.message,
      previousInteractionId: body.interactionId || undefined,
      sessionId: body.sessionId || undefined,
      model: body.model,
      attachments: (body.attachments || []).map((a) => ({
        name: a.name,
        mimeType: a.type,
        sizeBytes: a.size,
      })),
    }),
    signal: AbortSignal.timeout(45_000),
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => '');
    throw new Error(`Upstream AI Gateway returned ${response.status}: ${errorText.slice(0, 200)}`);
  }

  const data = (await response.json()) as Record<string, unknown>;
  return normalizeGatewayResponse(data, body.model, note);
}

async function runDirectGeminiInteractions(params: {
  apiKey: string;
  message: string;
  interactionId?: string | null;
  model: string;
  attachments?: ChatAttachmentMeta[];
  note?: string;
}): Promise<ChatResponsePayload> {
  const ai = new GoogleGenAI({ apiKey: params.apiKey });
  const inputText = buildUserPrompt(params.message, params.attachments);

  const firstTurn = await ai.interactions.create({
    model: params.model,
    input: inputText,
    previous_interaction_id: params.interactionId || undefined,
    system_instruction: SYSTEM_INSTRUCTION,
    tools: GEMINI_TOOLS,
    store: true,
  });

  const actions: ChatActionCard[] = [];
  const functionResults: Array<{
    type: 'function_result';
    call_id: string;
    name: string;
    result: string;
  }> = [];

  for (const step of firstTurn.steps ?? []) {
    if (step.type === 'function_call') {
      const toolName = step.name;
      const args = (step.arguments ?? {}) as Record<string, unknown>;
      const info = inferRouteForTool(toolName);
      const summary = summarizeToolAction(toolName, args);

      actions.push({
        tool: toolName,
        label: info.label,
        route: info.route,
        service: info.service,
        status: 'ready',
        summary,
        params: args,
      });

      functionResults.push({
        type: 'function_result',
        call_id: step.id,
        name: toolName,
        result: JSON.stringify({
          status: 'ready',
          service: info.service,
          studioRoute: info.route,
          studioLabel: info.label,
          summary,
        }),
      });
    }
  }

  let finalInteraction = firstTurn;
  if (functionResults.length > 0 && firstTurn.id) {
    finalInteraction = await ai.interactions.create({
      model: params.model,
      previous_interaction_id: firstTurn.id,
      input: functionResults,
      system_instruction: SYSTEM_INSTRUCTION,
      tools: GEMINI_TOOLS,
      store: true,
    });
  }

  const reply =
    finalInteraction.output_text?.trim() ||
    (actions.length > 0
      ? `I routed your request to ${actions.map((a) => a.label).join(', ')}. Use the action card below to launch the studio directly.`
      : 'I am ready to help with your PDF, image, video, presentation, or document workflow.');

  return {
    reply,
    interactionId: finalInteraction.id ?? null,
    model: params.model,
    source: 'gemini-direct',
    actions,
    note: params.note,
  };
}

function runLocalIntentRouter(
  message: string,
  model: string,
  attachments?: ChatAttachmentMeta[],
  extraNote?: string
): ChatResponsePayload {
  const lower = message.toLowerCase();
  const actions: ChatActionCard[] = [];
  const fileNames = (attachments ?? []).map((f) => f.name);
  const firstFile = fileNames[0];

  if (lower.includes('merge') || (lower.includes('combine') && lower.includes('pdf'))) {
    actions.push({
      tool: 'merge_pdf',
      label: 'Merge PDF Studio',
      route: '/merge-pdf',
      service: 'pdf-service',
      status: 'ready',
      summary: firstFile
        ? `Ready to merge ${fileNames.join(', ')} in Merge PDF Studio.`
        : 'Drag, reorder, and merge multiple PDFs into one clean document.',
    });
  } else if (
    (lower.includes('image') || lower.includes('jpg') || lower.includes('png')) &&
    lower.includes('pdf')
  ) {
    actions.push({
      tool: 'images_to_pdf',
      label: 'Image to PDF Studio',
      route: '/image-to-pdf',
      service: 'pdf-service',
      status: 'ready',
      summary: 'Convert JPG, PNG, and WebP images into a print-ready PDF.',
    });
  } else if (lower.includes('pdf') || lower.includes('compress my pdf')) {
    actions.push({
      tool: 'compress_pdf',
      label: 'Compress PDF Studio',
      route: '/compress-pdf',
      service: 'pdf-service',
      status: 'ready',
      summary: firstFile
        ? `Ready to compress ${firstFile} with balanced quality optimization.`
        : 'Reduce PDF size for email or upload with zero quality guesswork.',
    });
  }

  if (lower.includes('video') || lower.includes('mp4') || lower.includes('1080p') || lower.includes('mov')) {
    actions.push({
      tool: 'compress_video',
      label: 'Compress Video Studio',
      route: '/compress-video',
      service: 'video-service',
      status: 'ready',
      summary: firstFile
        ? `Ready to compress ${firstFile} using recommended bitrate preset.`
        : 'Shrink 1080p/4K MP4 videos with extreme, recommended, or light presets.',
    });
  }

  if (lower.includes('convert') && (lower.includes('image') || lower.includes('png') || lower.includes('jpg') || lower.includes('webp'))) {
    actions.push({
      tool: 'convert_image',
      label: 'Convert Image Studio',
      route: '/convert-image',
      service: 'image-service',
      status: 'ready',
      summary: 'Convert images instantaneously between PNG, JPG, WebP, and AVIF.',
    });
  } else if (lower.includes('image') && !lower.includes('pdf')) {
    actions.push({
      tool: 'compress_image',
      label: 'Compress Image Studio',
      route: '/compress-image',
      service: 'image-service',
      status: 'ready',
      summary: 'Optimize PNG, JPG, and WebP file sizes while keeping crisp detail.',
    });
  }

  if (
    lower.includes('slide') ||
    lower.includes('deck') ||
    lower.includes('presentation') ||
    lower.includes('pptx') ||
    lower.includes('report') ||
    lower.includes('word') ||
    lower.includes('docx') ||
    lower.includes('write')
  ) {
    const isDeck =
      lower.includes('slide') || lower.includes('deck') || lower.includes('presentation') || lower.includes('pptx');
    actions.push({
      tool: isDeck ? 'generate_presentation' : 'write_document',
      label: isDeck ? 'Presentation & Slide Studio' : 'Text Editor & Document Export',
      route: '/text-editor',
      service: 'presentation-service',
      status: 'ready',
      summary: isDeck
        ? 'Draft your slide deck structure and export directly to PowerPoint (.pptx).'
        : 'Write, format, and export your document to Word (.docx), PDF, or PPTX.',
    });
  }

  if (actions.length === 0) {
    actions.push({
      tool: 'write_document',
      label: 'Text Editor & Document Export',
      route: '/text-editor',
      service: 'presentation-service',
      status: 'ready',
      summary: 'Open Eluntra Text Editor to draft and export to PDF, DOCX, or PPTX.',
    });
  }

  const replyLines: string[] = [
    `I matched your request to **${actions.map((a) => a.label).join(' & ')}**.`,
  ];

  if (attachments && attachments.length > 0) {
    replyLines.push(
      `Detected ${attachments.length} attached file${attachments.length > 1 ? 's' : ''}: ${attachments
        .map((f) => `${f.name} (${formatBytes(f.size)})`)
        .join(', ')}.`
    );
  }

  replyLines.push(
    'Click any studio card below to launch the live browser playground immediately. To enable full Gemini 4 conversational orchestration, set `GEMINI_API_KEY` or `API_GATEWAY_URL` in your environment.'
  );

  return {
    reply: replyLines.join('\n\n'),
    interactionId: null,
    model,
    source: 'local-router',
    actions,
    note: extraNote,
  };
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ChatRequestBody;
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!message) {
      return NextResponse.json(
        { error: 'Please enter a message before sending.' },
        { status: 400 }
      );
    }

    const { model, note } = normalizeModel(body.model);
    const attachments = Array.isArray(body.attachments)
      ? body.attachments.slice(0, 10).map((item) => ({
          name: String(item.name || 'file'),
          type: String(item.type || 'application/octet-stream'),
          size: Number(item.size || 0),
        }))
      : [];

    const aiGatewayUrl = process.env.AI_GATEWAY_URL?.trim();
    const apiGatewayUrl = process.env.API_GATEWAY_URL?.trim();
    const geminiApiKey = process.env.GEMINI_API_KEY?.trim();

    let gatewayErrorNote: string | undefined;

    if (aiGatewayUrl || apiGatewayUrl) {
      try {
        const payload = await callUpstreamGateway(
          aiGatewayUrl || apiGatewayUrl!,
          Boolean(aiGatewayUrl),
          {
            message,
            interactionId: body.interactionId,
            sessionId: body.sessionId,
            model,
            attachments,
          },
          note
        );
        return NextResponse.json(payload);
      } catch (err) {
        const reason = err instanceof Error ? err.message : 'Upstream gateway unavailable';
        gatewayErrorNote = `AI Gateway fallback (${reason})`;
      }
    }

    if (geminiApiKey) {
      const combinedNote = [note, gatewayErrorNote].filter(Boolean).join(' · ') || undefined;
      const payload = await runDirectGeminiInteractions({
        apiKey: geminiApiKey,
        message,
        interactionId: body.interactionId,
        model,
        attachments,
        note: combinedNote,
      });
      return NextResponse.json(payload);
    }

    const combinedNote = [note, gatewayErrorNote].filter(Boolean).join(' · ') || undefined;
    const localPayload = runLocalIntentRouter(message, model, attachments, combinedNote);
    return NextResponse.json(localPayload);
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Unexpected error while processing chat request.';
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}
