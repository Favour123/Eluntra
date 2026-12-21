import { Injectable, Logger, NotFoundException, OnModuleInit } from '@nestjs/common';
import { randomUUID as uuidv4 } from 'crypto';
import { DatabaseService } from '../database/database.service';
import { EventEnvelope, RabbitMqService } from '../messaging/rabbitmq.service';
import { ImageWorker, ImageWorkerResult, SupportedImageFormat } from './image.worker';

export type ImageOperationType = 'compress' | 'convert' | 'resize' | 'crop';

export interface ImageOperationRecord {
  id: string;
  jobId: string | null;
  tenantId: string;
  userId: string;
  operationType: ImageOperationType;
  status: 'PENDING' | 'QUEUED' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
  inputFileId: string | null;
  outputFileId: string | null;
  sourceFormat: string | null;
  targetFormat: string | null;
  originalSizeBytes: number;
  processedSizeBytes: number;
  reductionPercent: number;
  width: number | null;
  height: number | null;
  options: Record<string, unknown>;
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
export class ImageService implements OnModuleInit {
  private readonly logger = new Logger(ImageService.name);
  private readonly memoryStore = new Map<string, ImageOperationRecord>();

  constructor(
    private readonly db: DatabaseService,
    private readonly rabbit: RabbitMqService,
    private readonly worker: ImageWorker,
  ) {}

  async onModuleInit(): Promise<void> {
    await this.rabbit.subscribe('image.processing.requested', async (event: EventEnvelope) => {
      const operationId = event.payload.operationId as string | undefined;
      if (!operationId) return;
      this.logger.log(`Consumed image.processing.requested for operation=${operationId}`);
      await this.rabbit.publish(
        'job.progress',
        {
          jobId: (event.payload.jobId as string) || operationId,
          operationId,
          service: 'image-service',
          progress: 50,
          status: 'PROCESSING',
        },
        { tenantId: event.tenantId, correlationId: event.correlationId, causationId: event.id },
      );
    });
  }

  async compress(
    input: {
      buffer?: Buffer;
      sourceFileId?: string;
      quality?: number;
      format?: SupportedImageFormat;
      jobId?: string;
    },
    ctx: RequestContext,
  ) {
    const options = { quality: input.quality ?? 78, format: input.format ?? null };
    return this.executeOperation(
      'compress',
      input.sourceFileId ?? null,
      options,
      input.jobId ?? null,
      ctx,
      input.buffer
        ? () => this.worker.compressImage(input.buffer!, { quality: input.quality, format: input.format })
        : null,
    );
  }

  async convert(
    input: {
      buffer?: Buffer;
      sourceFileId?: string;
      targetFormat: SupportedImageFormat;
      quality?: number;
      jobId?: string;
    },
    ctx: RequestContext,
  ) {
    const options = { targetFormat: input.targetFormat, quality: input.quality ?? 85 };
    return this.executeOperation(
      'convert',
      input.sourceFileId ?? null,
      options,
      input.jobId ?? null,
      ctx,
      input.buffer
        ? () => this.worker.convertImage(input.buffer!, input.targetFormat, input.quality)
        : null,
    );
  }

  async resize(
    input: {
      buffer?: Buffer;
      sourceFileId?: string;
      width?: number;
      height?: number;
      fit?: 'cover' | 'contain' | 'fill' | 'inside' | 'outside';
      withoutEnlargement?: boolean;
      format?: SupportedImageFormat;
      quality?: number;
      jobId?: string;
    },
    ctx: RequestContext,
  ) {
    const options = {
      width: input.width ?? null,
      height: input.height ?? null,
      fit: input.fit || 'inside',
      withoutEnlargement: input.withoutEnlargement ?? true,
    };
    return this.executeOperation(
      'resize',
      input.sourceFileId ?? null,
      options,
      input.jobId ?? null,
      ctx,
      input.buffer
        ? () =>
            this.worker.resizeImage(input.buffer!, {
              width: input.width,
              height: input.height,
              fit: input.fit,
              withoutEnlargement: input.withoutEnlargement,
              format: input.format,
              quality: input.quality,
            })
        : null,
    );
  }

  async crop(
    input: {
      buffer?: Buffer;
      sourceFileId?: string;
      left: number;
      top: number;
      width: number;
      height: number;
      format?: SupportedImageFormat;
      jobId?: string;
    },
    ctx: RequestContext,
  ) {
    const options = {
      left: input.left,
      top: input.top,
      width: input.width,
      height: input.height,
      format: input.format ?? null,
    };
    return this.executeOperation(
      'crop',
      input.sourceFileId ?? null,
      options,
      input.jobId ?? null,
      ctx,
      input.buffer
        ? () =>
            this.worker.cropImage(
              input.buffer!,
              { left: input.left, top: input.top, width: input.width, height: input.height },
              input.format,
            )
        : null,
    );
  }

  async getOperation(id: string): Promise<ImageOperationRecord> {
    if (this.db.isConnected()) {
      const opResult = await this.db.query(`SELECT * FROM image_operations WHERE id = $1`, [id]);
      if (opResult.rows.length === 0) {
        throw new NotFoundException(`Image operation ${id} not found`);
      }
      const optsResult = await this.db.query(
        `SELECT option_key, option_value FROM image_operation_options WHERE operation_id = $1`,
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
      throw new NotFoundException(`Image operation ${id} not found`);
    }
    return record;
  }

  private async executeOperation(
    operationType: ImageOperationType,
    inputFileId: string | null,
    options: Record<string, unknown>,
    jobId: string | null,
    ctx: RequestContext,
    workFn: (() => Promise<ImageWorkerResult>) | null,
  ) {
    const operationId = uuidv4();
    const resolvedJobId = jobId || uuidv4();
    const now = new Date().toISOString();

    const record: ImageOperationRecord = {
      id: operationId,
      jobId: resolvedJobId,
      tenantId: ctx.tenantId,
      userId: ctx.userId,
      operationType,
      status: workFn ? 'PROCESSING' : 'QUEUED',
      inputFileId,
      outputFileId: null,
      sourceFormat: null,
      targetFormat: null,
      originalSizeBytes: 0,
      processedSizeBytes: 0,
      reductionPercent: 0,
      width: null,
      height: null,
      options,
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
        service: 'image-service',
        operationType,
        progress: workFn ? 25 : 10,
        status: record.status,
      },
      { tenantId: ctx.tenantId, correlationId: ctx.correlationId },
    );

    if (!workFn) {
      await this.rabbit.publish(
        'image.processing.requested',
        {
          jobId: resolvedJobId,
          operationId,
          operationType,
          inputFileId,
          options,
        },
        { tenantId: ctx.tenantId, correlationId: ctx.correlationId },
      );

      return { operation: record, queued: true };
    }

    try {
      const result = await workFn();
      const outputFileId = `processed/images/${operationId}.${result.targetFormat}`;

      record.status = 'COMPLETED';
      record.outputFileId = outputFileId;
      record.sourceFormat = result.sourceFormat;
      record.targetFormat = result.targetFormat;
      record.originalSizeBytes = result.originalSizeBytes;
      record.processedSizeBytes = result.processedSizeBytes;
      record.reductionPercent = result.reductionPercent;
      record.width = result.width;
      record.height = result.height;
      record.completedAt = new Date().toISOString();
      record.updatedAt = record.completedAt;

      await this.updateOperation(record);

      await this.rabbit.publish(
        'job.completed',
        {
          jobId: resolvedJobId,
          operationId,
          service: 'image-service',
          operationType,
          outputFileId,
          originalSizeBytes: result.originalSizeBytes,
          processedSizeBytes: result.processedSizeBytes,
          reductionPercent: result.reductionPercent,
          width: result.width,
          height: result.height,
        },
        { tenantId: ctx.tenantId, correlationId: ctx.correlationId },
      );

      await this.rabbit.publish(
        'image.processing.completed',
        {
          jobId: resolvedJobId,
          operationId,
          operationType,
          outputFileId,
          targetFormat: result.targetFormat,
        },
        { tenantId: ctx.tenantId, correlationId: ctx.correlationId },
      );

      return {
        operation: record,
        outputBase64: result.buffer.toString('base64'),
        mimeType: result.mimeType,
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
          service: 'image-service',
          operationType,
          error: errorMessage,
        },
        { tenantId: ctx.tenantId, correlationId: ctx.correlationId },
      );

      throw err;
    }
  }

  private async saveOperation(record: ImageOperationRecord): Promise<void> {
    if (this.db.isConnected()) {
      await this.db.withTransaction(async (client) => {
        await client.query(
          `INSERT INTO image_operations (
            id, job_id, tenant_id, user_id, operation_type, status,
            input_file_id, output_file_id, source_format, target_format,
            original_size_bytes, processed_size_bytes, reduction_percent,
            width, height, error_message
          ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16)`,
          [
            record.id,
            record.jobId,
            record.tenantId,
            record.userId,
            record.operationType,
            record.status,
            record.inputFileId,
            record.outputFileId,
            record.sourceFormat,
            record.targetFormat,
            record.originalSizeBytes,
            record.processedSizeBytes,
            record.reductionPercent,
            record.width,
            record.height,
            record.errorMessage,
          ],
        );

        for (const [key, value] of Object.entries(record.options)) {
          await client.query(
            `INSERT INTO image_operation_options (operation_id, option_key, option_value)
             VALUES ($1, $2, $3)`,
            [record.id, key, JSON.stringify(value)],
          );
        }
      });
      return;
    }

    this.memoryStore.set(record.id, { ...record });
  }

  private async updateOperation(record: ImageOperationRecord): Promise<void> {
    if (this.db.isConnected()) {
      await this.db.query(
        `UPDATE image_operations
         SET status = $2,
             output_file_id = $3,
             source_format = $4,
             target_format = $5,
             original_size_bytes = $6,
             processed_size_bytes = $7,
             reduction_percent = $8,
             width = $9,
             height = $10,
             error_message = $11,
             updated_at = NOW(),
             completed_at = $12
         WHERE id = $1`,
        [
          record.id,
          record.status,
          record.outputFileId,
          record.sourceFormat,
          record.targetFormat,
          record.originalSizeBytes,
          record.processedSizeBytes,
          record.reductionPercent,
          record.width,
          record.height,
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
  ): ImageOperationRecord {
    return {
      id: String(row.id),
      jobId: row.job_id ? String(row.job_id) : null,
      tenantId: String(row.tenant_id),
      userId: String(row.user_id),
      operationType: row.operation_type as ImageOperationType,
      status: row.status as ImageOperationRecord['status'],
      inputFileId: row.input_file_id ? String(row.input_file_id) : null,
      outputFileId: row.output_file_id ? String(row.output_file_id) : null,
      sourceFormat: row.source_format ? String(row.source_format) : null,
      targetFormat: row.target_format ? String(row.target_format) : null,
      originalSizeBytes: Number(row.original_size_bytes || 0),
      processedSizeBytes: Number(row.processed_size_bytes || 0),
      reductionPercent: Number(row.reduction_percent || 0),
      width: row.width !== null && row.width !== undefined ? Number(row.width) : null,
      height: row.height !== null && row.height !== undefined ? Number(row.height) : null,
      options,
      errorMessage: row.error_message ? String(row.error_message) : null,
      createdAt: new Date(row.created_at as string).toISOString(),
      updatedAt: new Date(row.updated_at as string).toISOString(),
      completedAt: row.completed_at ? new Date(row.completed_at as string).toISOString() : null,
    };
  }
}
