import { Injectable, Logger, NotFoundException, OnModuleInit } from '@nestjs/common';
import { randomUUID as uuidv4 } from 'crypto';
import { DatabaseService } from '../database/database.service';
import { EventEnvelope, RabbitMqService } from '../messaging/rabbitmq.service';
import { BrandTheme, PresentationWorker, SlideSpec } from './presentation.worker';

export interface TemplateProfileRecord {
  id: string;
  tenantId: string;
  ownerUserId: string;
  name: string;
  description: string | null;
  sourceFileId: string | null;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  fontFamily: string;
  slideWidth: number;
  slideHeight: number;
  layoutConfig: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

export interface PresentationVersionRecord {
  id: string;
  presentationId: string;
  versionNumber: number;
  outputFileId: string | null;
  changeSummary: string | null;
  createdBy: string;
  createdAt: string;
}

export interface PresentationRecord {
  id: string;
  jobId: string | null;
  tenantId: string;
  ownerUserId: string;
  title: string;
  description: string | null;
  status: 'DRAFT' | 'QUEUED' | 'PROCESSING' | 'READY' | 'FAILED';
  templateId: string | null;
  sourceFileId: string | null;
  outputFileId: string | null;
  slideCount: number;
  currentVersion: number;
  slides?: SlideSpec[];
  versions?: PresentationVersionRecord[];
  errorMessage: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface RequestContext {
  tenantId: string;
  userId: string;
  correlationId?: string;
}

@Injectable()
export class PresentationService implements OnModuleInit {
  private readonly logger = new Logger(PresentationService.name);
  private readonly presentationMemory = new Map<string, PresentationRecord>();
  private readonly templateMemory = new Map<string, TemplateProfileRecord>();

  constructor(
    private readonly db: DatabaseService,
    private readonly rabbit: RabbitMqService,
    private readonly worker: PresentationWorker,
  ) {}

  async onModuleInit(): Promise<void> {
    await this.rabbit.subscribe(
      'presentation.generation.requested',
      async (event: EventEnvelope) => {
        const presentationId = event.payload.presentationId as string | undefined;
        if (!presentationId) return;
        this.logger.log(
          `Consumed presentation.generation.requested for presentation=${presentationId}`,
        );
        await this.rabbit.publish(
          'job.progress',
          {
            jobId: (event.payload.jobId as string) || presentationId,
            presentationId,
            service: 'presentation-service',
            progress: 50,
            status: 'PROCESSING',
          },
          { tenantId: event.tenantId, correlationId: event.correlationId, causationId: event.id },
        );
      },
    );
  }

  async createPresentation(
    input: {
      title: string;
      description?: string;
      templateId?: string;
      slides?: SlideSpec[];
    },
    ctx: RequestContext,
  ): Promise<PresentationRecord> {
    const id = uuidv4();
    const now = new Date().toISOString();
    const slides = (input.slides || []).map((s, i) => ({ ...s, slideIndex: i }));

    const record: PresentationRecord = {
      id,
      jobId: null,
      tenantId: ctx.tenantId,
      ownerUserId: ctx.userId,
      title: input.title,
      description: input.description ?? null,
      status: 'DRAFT',
      templateId: input.templateId ?? null,
      sourceFileId: null,
      outputFileId: null,
      slideCount: slides.length,
      currentVersion: 1,
      slides,
      versions: [
        {
          id: uuidv4(),
          presentationId: id,
          versionNumber: 1,
          outputFileId: null,
          changeSummary: 'Initial draft created',
          createdBy: ctx.userId,
          createdAt: now,
        },
      ],
      errorMessage: null,
      createdAt: now,
      updatedAt: now,
    };

    await this.persistPresentation(record);
    return record;
  }

  async listPresentations(tenantId: string): Promise<PresentationRecord[]> {
    if (this.db.isConnected()) {
      const res = await this.db.query(
        `SELECT * FROM presentations WHERE tenant_id = $1 ORDER BY created_at DESC LIMIT 100`,
        [tenantId],
      );
      return res.rows.map((r) => this.mapPresentationRow(r));
    }

    return Array.from(this.presentationMemory.values())
      .filter((p) => p.tenantId === tenantId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async getPresentation(id: string): Promise<PresentationRecord> {
    if (this.db.isConnected()) {
      const res = await this.db.query(`SELECT * FROM presentations WHERE id = $1`, [id]);
      if (res.rows.length === 0) {
        throw new NotFoundException(`Presentation ${id} not found`);
      }
      const slidesRes = await this.db.query(
        `SELECT * FROM slides WHERE presentation_id = $1 ORDER BY slide_index ASC`,
        [id],
      );
      const versionsRes = await this.db.query(
        `SELECT * FROM presentation_versions WHERE presentation_id = $1 ORDER BY version_number DESC`,
        [id],
      );

      const record = this.mapPresentationRow(res.rows[0]);
      record.slides = slidesRes.rows.map((s) => ({
        slideIndex: Number(s.slide_index),
        layoutType: (s.layout_type as SlideSpec['layoutType']) || 'content',
        title: String(s.title),
        subtitle: s.subtitle ? String(s.subtitle) : undefined,
        bullets: Array.isArray(s.bullets) ? (s.bullets as string[]) : [],
        speakerNotes: s.speaker_notes ? String(s.speaker_notes) : undefined,
      }));
      record.versions = versionsRes.rows.map((v) => ({
        id: String(v.id),
        presentationId: String(v.presentation_id),
        versionNumber: Number(v.version_number),
        outputFileId: v.output_file_id ? String(v.output_file_id) : null,
        changeSummary: v.change_summary ? String(v.change_summary) : null,
        createdBy: String(v.created_by),
        createdAt: new Date(v.created_at as string).toISOString(),
      }));
      return record;
    }

    const record = this.presentationMemory.get(id);
    if (!record) {
      throw new NotFoundException(`Presentation ${id} not found`);
    }
    return record;
  }

  async generatePresentation(
    input: {
      title?: string;
      topic?: string;
      description?: string;
      slideCount?: number;
      slides?: SlideSpec[];
      templateId?: string;
      jobId?: string;
    },
    ctx: RequestContext,
  ) {
    const id = uuidv4();
    const jobId = input.jobId || uuidv4();
    const title = input.title || input.topic || 'Untitled Presentation';
    const template = input.templateId ? await this.findTemplate(input.templateId) : null;
    const theme: Partial<BrandTheme> | undefined = template
      ? {
          primaryColor: template.primaryColor,
          secondaryColor: template.secondaryColor,
          accentColor: template.accentColor,
          backgroundColor: template.backgroundColor,
          fontFamily: template.fontFamily,
        }
      : undefined;

    const slides =
      input.slides && input.slides.length > 0
        ? input.slides.map((s, idx) => ({ ...s, slideIndex: idx }))
        : this.worker.generateDefaultOutline(title, input.slideCount || 6);

    await this.rabbit.publish(
      'job.progress',
      {
        jobId,
        presentationId: id,
        service: 'presentation-service',
        operationType: 'generate',
        progress: 30,
        status: 'PROCESSING',
      },
      { tenantId: ctx.tenantId, correlationId: ctx.correlationId },
    );

    try {
      const built = await this.worker.buildPptx(title, slides, theme);
      const outputFileId = `processed/presentations/${id}.pptx`;
      const now = new Date().toISOString();

      const record: PresentationRecord = {
        id,
        jobId,
        tenantId: ctx.tenantId,
        ownerUserId: ctx.userId,
        title,
        description: input.description ?? null,
        status: 'READY',
        templateId: template?.id ?? null,
        sourceFileId: null,
        outputFileId,
        slideCount: built.slideCount,
        currentVersion: 1,
        slides: built.slides,
        versions: [
          {
            id: uuidv4(),
            presentationId: id,
            versionNumber: 1,
            outputFileId,
            changeSummary: 'Generated PPTX deck via PptxGenJS',
            createdBy: ctx.userId,
            createdAt: now,
          },
        ],
        errorMessage: null,
        createdAt: now,
        updatedAt: now,
      };

      await this.persistPresentation(record);

      await this.rabbit.publish(
        'job.completed',
        {
          jobId,
          presentationId: id,
          service: 'presentation-service',
          operationType: 'generate',
          outputFileId,
          slideCount: built.slideCount,
          sizeBytes: built.sizeBytes,
        },
        { tenantId: ctx.tenantId, correlationId: ctx.correlationId },
      );

      await this.rabbit.publish(
        'presentation.generated',
        {
          jobId,
          presentationId: id,
          outputFileId,
          slideCount: built.slideCount,
        },
        { tenantId: ctx.tenantId, correlationId: ctx.correlationId },
      );

      return {
        presentation: record,
        outputBase64: built.buffer.toString('base64'),
        mimeType: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : String(err);
      await this.rabbit.publish(
        'job.failed',
        {
          jobId,
          presentationId: id,
          service: 'presentation-service',
          operationType: 'generate',
          error: errorMessage,
        },
        { tenantId: ctx.tenantId, correlationId: ctx.correlationId },
      );
      await this.rabbit.publish(
        'presentation.failed',
        { jobId, presentationId: id, error: errorMessage },
        { tenantId: ctx.tenantId, correlationId: ctx.correlationId },
      );
      throw err;
    }
  }

  async convertDocx(
    input: {
      buffer?: Buffer;
      sourceFileId?: string;
      title?: string;
      maxSlides?: number;
      templateId?: string;
      jobId?: string;
    },
    ctx: RequestContext,
  ) {
    const id = uuidv4();
    const jobId = input.jobId || uuidv4();
    const now = new Date().toISOString();
    const template = input.templateId ? await this.findTemplate(input.templateId) : null;

    if (!input.buffer) {
      const queuedRecord: PresentationRecord = {
        id,
        jobId,
        tenantId: ctx.tenantId,
        ownerUserId: ctx.userId,
        title: input.title || 'DOCX Conversion',
        description: null,
        status: 'QUEUED',
        templateId: template?.id ?? null,
        sourceFileId: input.sourceFileId ?? null,
        outputFileId: null,
        slideCount: 0,
        currentVersion: 1,
        slides: [],
        versions: [],
        errorMessage: null,
        createdAt: now,
        updatedAt: now,
      };
      await this.persistPresentation(queuedRecord);
      await this.rabbit.publish(
        'presentation.generation.requested',
        {
          jobId,
          presentationId: id,
          sourceFileId: input.sourceFileId,
          templateId: template?.id ?? null,
          maxSlides: input.maxSlides ?? 15,
        },
        { tenantId: ctx.tenantId, correlationId: ctx.correlationId },
      );
      return { presentation: queuedRecord, queued: true };
    }

    await this.rabbit.publish(
      'job.progress',
      {
        jobId,
        presentationId: id,
        service: 'presentation-service',
        operationType: 'convert-docx',
        progress: 35,
        status: 'PROCESSING',
      },
      { tenantId: ctx.tenantId, correlationId: ctx.correlationId },
    );

    try {
      const built = await this.worker.convertDocxToPptx(input.buffer, {
        title: input.title,
        maxSlides: input.maxSlides,
        theme: template
          ? {
              primaryColor: template.primaryColor,
              secondaryColor: template.secondaryColor,
              accentColor: template.accentColor,
              backgroundColor: template.backgroundColor,
              fontFamily: template.fontFamily,
            }
          : undefined,
      });

      const outputFileId = `processed/presentations/${id}.pptx`;
      const record: PresentationRecord = {
        id,
        jobId,
        tenantId: ctx.tenantId,
        ownerUserId: ctx.userId,
        title: input.title || built.slides[0]?.title || 'Converted Presentation',
        description: 'Converted from DOCX via Mammoth + PptxGenJS',
        status: 'READY',
        templateId: template?.id ?? null,
        sourceFileId: input.sourceFileId ?? null,
        outputFileId,
        slideCount: built.slideCount,
        currentVersion: 1,
        slides: built.slides,
        versions: [
          {
            id: uuidv4(),
            presentationId: id,
            versionNumber: 1,
            outputFileId,
            changeSummary: 'Converted from DOCX document',
            createdBy: ctx.userId,
            createdAt: now,
          },
        ],
        errorMessage: null,
        createdAt: now,
        updatedAt: now,
      };

      await this.persistPresentation(record);

      await this.rabbit.publish(
        'job.completed',
        {
          jobId,
          presentationId: id,
          service: 'presentation-service',
          operationType: 'convert-docx',
          outputFileId,
          slideCount: built.slideCount,
          sizeBytes: built.sizeBytes,
        },
        { tenantId: ctx.tenantId, correlationId: ctx.correlationId },
      );

      await this.rabbit.publish(
        'presentation.generated',
        { jobId, presentationId: id, outputFileId, slideCount: built.slideCount },
        { tenantId: ctx.tenantId, correlationId: ctx.correlationId },
      );

      return {
        presentation: record,
        outputBase64: built.buffer.toString('base64'),
        mimeType: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : String(err);
      await this.rabbit.publish(
        'job.failed',
        {
          jobId,
          presentationId: id,
          service: 'presentation-service',
          operationType: 'convert-docx',
          error: errorMessage,
        },
        { tenantId: ctx.tenantId, correlationId: ctx.correlationId },
      );
      throw err;
    }
  }

  async createTemplate(
    input: {
      name: string;
      description?: string;
      sourceFileId?: string;
      primaryColor?: string;
      secondaryColor?: string;
      accentColor?: string;
      backgroundColor?: string;
      fontFamily?: string;
      layoutConfig?: Record<string, unknown>;
    },
    ctx: RequestContext,
  ): Promise<TemplateProfileRecord> {
    const id = uuidv4();
    const now = new Date().toISOString();
    const record: TemplateProfileRecord = {
      id,
      tenantId: ctx.tenantId,
      ownerUserId: ctx.userId,
      name: input.name,
      description: input.description ?? null,
      sourceFileId: input.sourceFileId ?? null,
      primaryColor: input.primaryColor || '#0A2239',
      secondaryColor: input.secondaryColor || '#088395',
      accentColor: input.accentColor || '#22D3EE',
      backgroundColor: input.backgroundColor || '#FFFFFF',
      fontFamily: input.fontFamily || 'Plus Jakarta Sans',
      slideWidth: 13.33,
      slideHeight: 7.5,
      layoutConfig: input.layoutConfig || {},
      createdAt: now,
      updatedAt: now,
    };

    if (this.db.isConnected()) {
      await this.db.query(
        `INSERT INTO template_profiles (
          id, tenant_id, owner_user_id, name, description, source_file_id,
          primary_color, secondary_color, accent_color, background_color,
          font_family, slide_width, slide_height, layout_config
        ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)`,
        [
          record.id,
          record.tenantId,
          record.ownerUserId,
          record.name,
          record.description,
          record.sourceFileId,
          record.primaryColor,
          record.secondaryColor,
          record.accentColor,
          record.backgroundColor,
          record.fontFamily,
          record.slideWidth,
          record.slideHeight,
          JSON.stringify(record.layoutConfig),
        ],
      );
      return record;
    }

    this.templateMemory.set(record.id, record);
    return record;
  }

  async listTemplates(tenantId: string): Promise<TemplateProfileRecord[]> {
    if (this.db.isConnected()) {
      const res = await this.db.query(
        `SELECT * FROM template_profiles WHERE tenant_id = $1 ORDER BY created_at DESC LIMIT 100`,
        [tenantId],
      );
      return res.rows.map((r) => this.mapTemplateRow(r));
    }

    return Array.from(this.templateMemory.values())
      .filter((t) => t.tenantId === tenantId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  private async findTemplate(id: string): Promise<TemplateProfileRecord | null> {
    if (this.db.isConnected()) {
      const res = await this.db.query(`SELECT * FROM template_profiles WHERE id = $1`, [id]);
      return res.rows.length > 0 ? this.mapTemplateRow(res.rows[0]) : null;
    }
    return this.templateMemory.get(id) ?? null;
  }

  private async persistPresentation(record: PresentationRecord): Promise<void> {
    if (this.db.isConnected()) {
      await this.db.withTransaction(async (client) => {
        await client.query(
          `INSERT INTO presentations (
            id, job_id, tenant_id, owner_user_id, title, description, status,
            template_id, source_file_id, output_file_id, slide_count, current_version, error_message
          ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)`,
          [
            record.id,
            record.jobId,
            record.tenantId,
            record.ownerUserId,
            record.title,
            record.description,
            record.status,
            record.templateId,
            record.sourceFileId,
            record.outputFileId,
            record.slideCount,
            record.currentVersion,
            record.errorMessage,
          ],
        );

        for (const slide of record.slides || []) {
          await client.query(
            `INSERT INTO slides (
              presentation_id, slide_index, layout_type, title, subtitle, bullets, speaker_notes
            ) VALUES ($1,$2,$3,$4,$5,$6,$7)`,
            [
              record.id,
              slide.slideIndex,
              slide.layoutType,
              slide.title,
              slide.subtitle ?? null,
              JSON.stringify(slide.bullets || []),
              slide.speakerNotes ?? null,
            ],
          );
        }

        for (const ver of record.versions || []) {
          await client.query(
            `INSERT INTO presentation_versions (
              id, presentation_id, version_number, output_file_id, change_summary, created_by
            ) VALUES ($1,$2,$3,$4,$5,$6)`,
            [
              ver.id,
              record.id,
              ver.versionNumber,
              ver.outputFileId,
              ver.changeSummary,
              ver.createdBy,
            ],
          );
        }
      });
      return;
    }

    this.presentationMemory.set(record.id, record);
  }

  private mapPresentationRow(row: Record<string, unknown>): PresentationRecord {
    return {
      id: String(row.id),
      jobId: row.job_id ? String(row.job_id) : null,
      tenantId: String(row.tenant_id),
      ownerUserId: String(row.owner_user_id),
      title: String(row.title),
      description: row.description ? String(row.description) : null,
      status: row.status as PresentationRecord['status'],
      templateId: row.template_id ? String(row.template_id) : null,
      sourceFileId: row.source_file_id ? String(row.source_file_id) : null,
      outputFileId: row.output_file_id ? String(row.output_file_id) : null,
      slideCount: Number(row.slide_count || 0),
      currentVersion: Number(row.current_version || 1),
      errorMessage: row.error_message ? String(row.error_message) : null,
      createdAt: new Date(row.created_at as string).toISOString(),
      updatedAt: new Date(row.updated_at as string).toISOString(),
    };
  }

  private mapTemplateRow(row: Record<string, unknown>): TemplateProfileRecord {
    return {
      id: String(row.id),
      tenantId: String(row.tenant_id),
      ownerUserId: String(row.owner_user_id),
      name: String(row.name),
      description: row.description ? String(row.description) : null,
      sourceFileId: row.source_file_id ? String(row.source_file_id) : null,
      primaryColor: String(row.primary_color),
      secondaryColor: String(row.secondary_color),
      accentColor: String(row.accent_color),
      backgroundColor: String(row.background_color),
      fontFamily: String(row.font_family),
      slideWidth: Number(row.slide_width || 13.33),
      slideHeight: Number(row.slide_height || 7.5),
      layoutConfig: (row.layout_config as Record<string, unknown>) || {},
      createdAt: new Date(row.created_at as string).toISOString(),
      updatedAt: new Date(row.updated_at as string).toISOString(),
    };
  }
}
