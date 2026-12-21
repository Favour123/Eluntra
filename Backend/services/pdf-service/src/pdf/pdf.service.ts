import { Injectable, Logger, NotFoundException, OnModuleInit } from '@nestjs/common';
import { randomUUID as uuidv4 } from 'crypto';
import { DatabaseService } from '../database/database.service';
import { EventEnvelope, RabbitMqService } from '../messaging/rabbitmq.service';
import { ImageInput, PdfWorker, PdfWorkerResult } from './pdf.worker';

export type PdfOperationType = 'compress' | 'merge' | 'split' | 'images-to-pdf' | 'rotate';

export interface PdfOperationRecord {
  id: string;
  jobId: string | null;
  tenantId: string;
  userId: string;
  operationType: PdfOperationType;
  status: 'PENDING' | 'QUEUED' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
  inputFileIds: string[];
  outputFileId: string | null;
  originalSizeBytes: number;
  processedSizeBytes: number;
  reductionPercent: number;
  pageCount: number;
  options: Record<string, unknown>;
  metadata: Record<string, unknown>;
  errorMessage: string | null;
  createdAt: string;
  updatedAt: string;
  completedAt: string | null;
}

export interface RequestContext {
  tenantId: string;
  userId: string;
  correlationId?: string;
}

@Injectable()
export class PdfService implements OnModuleInit {
  private readonly logger = new Logger(PdfService.name);
  private readonly memoryStore = new Map<string, PdfOperationRecord>();

  constructor(
    private readonly db: DatabaseService,
    private readonly rabbit: RabbitMqService,
    private readonly worker: PdfWorker,
  ) {}

  async onModuleInit(): Promise<void> {
    await this.rabbit.subscribe('pdf.processing.requested', async (event: EventEnvelope) => {
      await this.handleQueuedEvent(event);
    });
  }

  async compress(
    input: {
      buffer?: Buffer;
      sourceFileId?: string;
      jobId?: string;
      quality?: 'low' | 'medium' | 'high';
      targetSizeBytes?: number;
    },
    ctx: RequestContext,
  ) {
    const options = {
      quality: input.quality || 'medium',
      targetSizeBytes: input.targetSizeBytes ?? null,
    };
    return this.executeOperation(
      'compress',
      input.sourceFileId ? [input.sourceFileId] : [],
      options,
      input.jobId ?? null,
      ctx,
      input.buffer
        ? () => this.worker.compressPdf(input.buffer!, { quality: input.quality })
        : null,
    );
  }

  async merge(
    input: {
      buffers?: Buffer[];
      sourceFileIds?: string[];
      jobId?: string;
    },
    ctx: RequestContext,
  ) {
    const options = { fileCount: input.buffers?.length || input.sourceFileIds?.length || 0 };
    return this.executeOperation(
      'merge',
      input.sourceFileIds || [],
      options,
      input.jobId ?? null,
      ctx,
      input.buffers && input.buffers.length > 0
        ? () => this.worker.mergePdfs(input.buffers!)
        : null,
    );
  }

  async split(
    input: {
      buffer?: Buffer;
      sourceFileId?: string;
      ranges?: string;
      pages?: number[];
      jobId?: string;
    },
    ctx: RequestContext,
  ) {
    const options = { ranges: input.ranges ?? null, pages: input.pages ?? null };
    return this.executeOperation(
      'split',
      input.sourceFileId ? [input.sourceFileId] : [],
      options,
      input.jobId ?? null,
      ctx,
      input.buffer
        ? () => this.worker.splitPdf(input.buffer!, { ranges: input.ranges, pages: input.pages })
        : null,
    );
  }

  async imagesToPdf(
    input: {
      images?: ImageInput[];
      sourceFileIds?: string[];
      pageSize?: 'A4' | 'LETTER' | 'FIT';
      jobId?: string;
    },
    ctx: RequestContext,
  ) {
    const options = {
      pageSize: input.pageSize || 'A4',
      imageCount: input.images?.length || input.sourceFileIds?.length || 0,
    };
    return this.executeOperation(
      'images-to-pdf',
      input.sourceFileIds || [],
      options,
      input.jobId ?? null,
      ctx,
      input.images && input.images.length > 0
        ? () => this.worker.imagesToPdf(input.images!, input.pageSize || 'A4')
        : null,
    );
  }

  async rotate(
    input: {
      buffer?: Buffer;
      sourceFileId?: string;
      degrees: number;
      pages?: number[];
      jobId?: string;
    },
    ctx: RequestContext,
  ) {
    const options = { degrees: input.degrees, pages: input.pages ?? null };
    return this.executeOperation(
      'rotate',
      input.sourceFileId ? [input.sourceFileId] : [],
      options,
      input.jobId ?? null,
      ctx,
      input.buffer
        ? () => this.worker.rotatePdf(input.buffer!, input.degrees, input.pages)
        : null,
    );
  }

  async getOperation(id: string): Promise<PdfOperationRecord> {
    if (this.db.isConnected()) {
      const opResult = await this.db.query(
        `SELECT * FROM pdf_operations WHERE id = $1`,
        [id],
      );
      if (opResult.rows.length === 0) {
        throw new NotFoundException(`PDF operation ${id} not found`);
      }
      const optsResult = await this.db.query(
        `SELECT option_key, option_value FROM pdf_operation_options WHERE operation_id = $1`,
        [id],
      );
      const options: Record<string, unknown> = {};
      for (const row of optsResult.rows) {
        options[row.option_key as string] = row.option_value;
      }
      return this.mapDbRow(opResult.rows[0], options);
    }

    const record = this.memoryStore.get(id);
    if (!record) {
      throw new NotFoundException(`PDF operation ${id} not found`);
    }
    return record;
  }

  private async executeOperation(
    operationType: PdfOperationType,
    inputFileIds: string[],
    options: Record<string, unknown>,
    jobId: string | null,
    ctx: RequestContext,
    workFn: (() => Promise<PdfWorkerResult>) | null,
  ) {
    const operationId = uuidv4();
    const resolvedJobId = jobId || uuidv4();
    const now = new Date().toISOString();

    const record: PdfOperationRecord = {
      id: operationId,
      jobId: resolvedJobId,
      tenantId: ctx.tenantId,
      userId: ctx.userId,
      operationType,
      status: workFn ? 'PROCESSING' : 'QUEUED',
      inputFileIds,
      outputFileId: null,
      originalSizeBytes: 0,
      processedSizeBytes: 0,
      reductionPercent: 0,
      pageCount: 0,
      options,
      metadata: {},
      errorMessage: null,
      createdAt: now,
      updatedAt: now,
      completedAt: null,
    };

    await this.saveOperation(record);

    await this.rabbit.publish(
      'job.progress',
      {
        jobId: resolvedJobId,
        operationId,
        service: 'pdf-service',
        operationType,
        progress: workFn ? 25 : 10,
        status: record.status,
      },
      { tenantId: ctx.tenantId, correlationId: ctx.correlationId },
    );

    if (!workFn) {
      await this.rabbit.publish(
        'pdf.processing.requested',
        {
          jobId: resolvedJobId,
          operationId,
          operationType,
          inputFileIds,
          options,
        },
        { tenantId: ctx.tenantId, correlationId: ctx.correlationId },
      );

      return {
        operation: record,
        queued: true,
      };
    }

    try {
      const result = await workFn();
      const outputFileId = `processed/pdf/${operationId}.pdf`;
      record.status = 'COMPLETED';
      record.outputFileId = outputFileId;
      record.originalSizeBytes = result.originalSizeBytes;
      record.processedSizeBytes = result.processedSizeBytes;
      record.reductionPercent = result.reductionPercent;
      record.pageCount = result.pageCount;
      record.completedAt = new Date().toISOString();
      record.updatedAt = record.completedAt;

      await this.updateOperation(record);

      await this.rabbit.publish(
        'job.completed',
        {
          jobId: resolvedJobId,
          operationId,
          service: 'pdf-service',
          operationType,
          outputFileId,
          originalSizeBytes: result.originalSizeBytes,
          processedSizeBytes: result.processedSizeBytes,
          reductionPercent: result.reductionPercent,
          pageCount: result.pageCount,
        },
        { tenantId: ctx.tenantId, correlationId: ctx.correlationId },
      );

      await this.rabbit.publish(
        'pdf.processing.completed',
        {
          jobId: resolvedJobId,
          operationId,
          operationType,
          outputFileId,
          pageCount: result.pageCount,
        },
        { tenantId: ctx.tenantId, correlationId: ctx.correlationId },
      );

      return {
        operation: record,
        outputBase64: result.buffer.toString('base64'),
        mimeType: 'application/pdf',
      };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : String(err);
      record.status = 'FAILED';
      record.errorMessage = errorMessage;
      record.updatedAt = new Date().toISOString();

      await this.updateOperation(record);

      await this.rabbit.publish(
        'job.failed',
        {
          jobId: resolvedJobId,
          operationId,
          service: 'pdf-service',
          operationType,
          error: errorMessage,
        },
        { tenantId: ctx.tenantId, correlationId: ctx.correlationId },
      );

      throw err;
    }
  }

  private async handleQueuedEvent(event: EventEnvelope): Promise<void> {
    const operationId = event.payload.operationId as string | undefined;
    const jobId = event.payload.jobId as string | undefined;
    if (!operationId) return;

    this.logger.log(`Consumed pdf.processing.requested for operation=${operationId}`);
    await this.rabbit.publish(
      'job.progress',
      {
        jobId: jobId || operationId,
        operationId,
        service: 'pdf-service',
        progress: 50,
        status: 'PROCESSING',
      },
      { tenantId: event.tenantId, correlationId: event.correlationId, causationId: event.id },
    );
  }

  private async saveOperation(record: PdfOperationRecord): Promise<void> {
    if (this.db.isConnected()) {
      await this.db.withTransaction(async (client) => {
        await client.query(
          `INSERT INTO pdf_operations (
            id, job_id, tenant_id, user_id, operation_type, status,
            input_file_ids, output_file_id, original_size_bytes, processed_size_bytes,
            reduction_percent, page_count, metadata, error_message
          ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)`,
          [
            record.id,
            record.jobId,
            record.tenantId,
            record.userId,
            record.operationType,
            record.status,
            JSON.stringify(record.inputFileIds),
            record.outputFileId,
            record.originalSizeBytes,
            record.processedSizeBytes,
            record.reductionPercent,
            record.pageCount,
            JSON.stringify(record.metadata),
            record.errorMessage,
          ],
        );

        for (const [key, value] of Object.entries(record.options)) {
          await client.query(
            `INSERT INTO pdf_operation_options (operation_id, option_key, option_value)
             VALUES ($1, $2, $3)`,
            [record.id, key, JSON.stringify(value)],
          );
        }
      });
      return;
    }

    this.memoryStore.set(record.id, { ...record });
  }

  private async updateOperation(record: PdfOperationRecord): Promise<void> {
    if (this.db.isConnected()) {
      await this.db.query(
        `UPDATE pdf_operations
         SET status = $2,
             output_file_id = $3,
             original_size_bytes = $4,
             processed_size_bytes = $5,
             reduction_percent = $6,
             page_count = $7,
             error_message = $8,
             updated_at = NOW(),
             completed_at = $9
         WHERE id = $1`,
        [
          record.id,
          record.status,
          record.outputFileId,
          record.originalSizeBytes,
          record.processedSizeBytes,
          record.reductionPercent,
          record.pageCount,
          record.errorMessage,
          record.completedAt,
        ],
      );
      return;
    }

    this.memoryStore.set(record.id, { ...record });
  }

  private mapDbRow(
    row: Record<string, unknown>,
    options: Record<string, unknown>,
  ): PdfOperationRecord {
    return {
      id: String(row.id),
      jobId: row.job_id ? String(row.job_id) : null,
      tenantId: String(row.tenant_id),
      userId: String(row.user_id),
      operationType: row.operation_type as PdfOperationType,
      status: row.status as PdfOperationRecord['status'],
      inputFileIds: Array.isArray(row.input_file_ids) ? (row.input_file_ids as string[]) : [],
      outputFileId: row.output_file_id ? String(row.output_file_id) : null,
      originalSizeBytes: Number(row.original_size_bytes || 0),
      processedSizeBytes: Number(row.processed_size_bytes || 0),
      reductionPercent: Number(row.reduction_percent || 0),
      pageCount: Number(row.page_count || 0),
      options,
      metadata: (row.metadata as Record<string, unknown>) || {},
      errorMessage: row.error_message ? String(row.error_message) : null,
      createdAt: new Date(row.created_at as string).toISOString(),
      updatedAt: new Date(row.updated_at as string).toISOString(),
      completedAt: row.completed_at ? new Date(row.completed_at as string).toISOString() : null,
    };
  }
}
