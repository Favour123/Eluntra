import { Injectable, Logger, NotFoundException, OnModuleInit } from '@nestjs/common';
import { randomUUID as uuidv4 } from 'crypto';
import { DatabaseService } from '../database/database.service';
import { EventEnvelope, RabbitMqService } from '../messaging/rabbitmq.service';
import {
  AudioFormat,
  CompressionPreset,
  VideoFormat,
  VideoWorker,
  VideoWorkerResult,
} from './video.worker';

export type VideoOperationType = 'compress' | 'convert' | 'trim' | 'extract-audio' | 'to-gif';

export interface VideoOperationRecord {
  id: string;
  jobId: string | null;
  tenantId: string;
  userId: string;
  operationType: VideoOperationType;
  status: 'PENDING' | 'QUEUED' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
  preset: string | null;
  inputFileId: string | null;
  outputFileId: string | null;
  sourceFormat: string | null;
  targetFormat: string | null;
  originalSizeBytes: number;
  processedSizeBytes: number;
  reductionPercent: number;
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
export class VideoService implements OnModuleInit {
  private readonly logger = new Logger(VideoService.name);
  private readonly memoryStore = new Map<string, VideoOperationRecord>();

  constructor(
    private readonly db: DatabaseService,
    private readonly rabbit: RabbitMqService,
    private readonly worker: VideoWorker,
  ) {}

  async onModuleInit(): Promise<void> {
    await this.rabbit.subscribe('video.processing.requested', async (event: EventEnvelope) => {
      const operationId = event.payload.operationId as string | undefined;
      if (!operationId) return;
      this.logger.log(`Consumed video.processing.requested for operation=${operationId}`);
      await this.rabbit.publish(
        'job.progress',
        {
          jobId: (event.payload.jobId as string) || operationId,
          operationId,
          service: 'video-service',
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
      sourceExt?: string;
      preset?: CompressionPreset;
      crf?: number;
      maxWidth?: number;
      jobId?: string;
    },
    ctx: RequestContext,
  ) {
    const preset: CompressionPreset = input.preset || 'recommended';
    const options = { preset, crf: input.crf ?? null, maxWidth: input.maxWidth ?? null };
    return this.executeOperation(
      'compress',
      preset,
      input.sourceFileId ?? null,
      options,
      input.jobId ?? null,
      ctx,
      input.buffer
        ? () =>
            this.worker.compressVideo(input.buffer!, {
              sourceExt: input.sourceExt,
              preset,
              crf: input.crf,
              maxWidth: input.maxWidth,
            })
        : null,
    );
  }

  async convert(
    input: {
      buffer?: Buffer;
      sourceFileId?: string;
      sourceExt?: string;
      targetFormat: VideoFormat;
      jobId?: string;
    },
    ctx: RequestContext,
  ) {
    const options = { targetFormat: input.targetFormat };
    return this.executeOperation(
      'convert',
      null,
      input.sourceFileId ?? null,
      options,
      input.jobId ?? null,
      ctx,
      input.buffer
        ? () =>
            this.worker.convertVideo(input.buffer!, {
              sourceExt: input.sourceExt,
              targetFormat: input.targetFormat,
            })
        : null,
    );
  }

  async trim(
    input: {
      buffer?: Buffer;
      sourceFileId?: string;
      sourceExt?: string;
      startTime: string;
      endTime?: string;
      duration?: string;
      jobId?: string;
    },
    ctx: RequestContext,
  ) {
    const options = {
      startTime: input.startTime,
      endTime: input.endTime ?? null,
      duration: input.duration ?? null,
    };
    return this.executeOperation(
      'trim',
      null,
      input.sourceFileId ?? null,
      options,
      input.jobId ?? null,
      ctx,
      input.buffer
        ? () =>
            this.worker.trimVideo(input.buffer!, {
              sourceExt: input.sourceExt,
              startTime: input.startTime,
              endTime: input.endTime,
              duration: input.duration,
            })
        : null,
    );
  }

  async extractAudio(
    input: {
      buffer?: Buffer;
      sourceFileId?: string;
      sourceExt?: string;
      audioFormat?: AudioFormat;
      bitrate?: string;
      jobId?: string;
    },
    ctx: RequestContext,
  ) {
    const options = {
      audioFormat: input.audioFormat || 'mp3',
      bitrate: input.bitrate || '192k',
    };
    return this.executeOperation(
      'extract-audio',
      null,
      input.sourceFileId ?? null,
      options,
      input.jobId ?? null,
      ctx,
      input.buffer
        ? () =>
            this.worker.extractAudio(input.buffer!, {
              sourceExt: input.sourceExt,
              audioFormat: input.audioFormat,
              bitrate: input.bitrate,
            })
        : null,
    );
  }

  async toGif(
    input: {
      buffer?: Buffer;
      sourceFileId?: string;
      sourceExt?: string;
      fps?: number;
      width?: number;
      startTime?: string;
      duration?: string;
      jobId?: string;
    },
    ctx: RequestContext,
  ) {
    const options = {
      fps: input.fps ?? 12,
      width: input.width ?? 480,
      startTime: input.startTime ?? null,
      duration: input.duration ?? null,
    };
    return this.executeOperation(
      'to-gif',
      null,
      input.sourceFileId ?? null,
      options,
      input.jobId ?? null,
      ctx,
      input.buffer
        ? () =>
            this.worker.videoToGif(input.buffer!, {
              sourceExt: input.sourceExt,
              fps: input.fps,
              width: input.width,
              startTime: input.startTime,
              duration: input.duration,
            })
        : null,
    );
  }

  async getOperation(id: string): Promise<VideoOperationRecord> {
    if (this.db.isConnected()) {
      const opResult = await this.db.query(`SELECT * FROM video_operations WHERE id = $1`, [id]);
      if (opResult.rows.length === 0) {
        throw new NotFoundException(`Video operation ${id} not found`);
      }
      const optsResult = await this.db.query(
        `SELECT option_key, option_value FROM video_operation_options WHERE operation_id = $1`,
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
      throw new NotFoundException(`Video operation ${id} not found`);
    }
    return record;
  }

  private async executeOperation(
    operationType: VideoOperationType,
    preset: string | null,
    inputFileId: string | null,
    options: Record<string, unknown>,
    jobId: string | null,
    ctx: RequestContext,
    workFn: (() => Promise<VideoWorkerResult>) | null,
  ) {
    const operationId = uuidv4();
    const resolvedJobId = jobId || uuidv4();
    const now = new Date().toISOString();

    const record: VideoOperationRecord = {
      id: operationId,
      jobId: resolvedJobId,
      tenantId: ctx.tenantId,
      userId: ctx.userId,
      operationType,
      status: workFn ? 'PROCESSING' : 'QUEUED',
      preset,
      inputFileId,
      outputFileId: null,
      sourceFormat: null,
      targetFormat: null,
      originalSizeBytes: 0,
      processedSizeBytes: 0,
      reductionPercent: 0,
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
        service: 'video-service',
        operationType,
        preset,
        progress: workFn ? 20 : 10,
        status: record.status,
      },
      { tenantId: ctx.tenantId, correlationId: ctx.correlationId },
    );

    if (!workFn) {
      await this.rabbit.publish(
        'video.processing.requested',
        {
          jobId: resolvedJobId,
          operationId,
          operationType,
          preset,
          inputFileId,
          options,
        },
        { tenantId: ctx.tenantId, correlationId: ctx.correlationId },
      );

      return { operation: record, queued: true };
    }

    try {
      const result = await workFn();
      const outputFileId = `processed/videos/${operationId}.${result.targetFormat}`;

      record.status = 'COMPLETED';
      record.outputFileId = outputFileId;
      record.sourceFormat = result.sourceFormat;
      record.targetFormat = result.targetFormat;
      record.originalSizeBytes = result.originalSizeBytes;
      record.processedSizeBytes = result.processedSizeBytes;
      record.reductionPercent = result.reductionPercent;
      record.completedAt = new Date().toISOString();
      record.updatedAt = record.completedAt;

      await this.updateOperation(record);

      await this.rabbit.publish(
        'job.completed',
        {
          jobId: resolvedJobId,
          operationId,
          service: 'video-service',
          operationType,
          outputFileId,
          originalSizeBytes: result.originalSizeBytes,
          processedSizeBytes: result.processedSizeBytes,
          reductionPercent: result.reductionPercent,
        },
        { tenantId: ctx.tenantId, correlationId: ctx.correlationId },
      );

      await this.rabbit.publish(
        'video.processing.completed',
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
          service: 'video-service',
          operationType,
          error: errorMessage,
        },
        { tenantId: ctx.tenantId, correlationId: ctx.correlationId },
      );

      throw err;
    }
  }

  private async saveOperation(record: VideoOperationRecord): Promise<void> {
    if (this.db.isConnected()) {
      await this.db.withTransaction(async (client) => {
        await client.query(
          `INSERT INTO video_operations (
            id, job_id, tenant_id, user_id, operation_type, status, preset,
            input_file_id, output_file_id, source_format, target_format,
            original_size_bytes, processed_size_bytes, reduction_percent, error_message
          ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)`,
          [
            record.id,
            record.jobId,
            record.tenantId,
            record.userId,
            record.operationType,
            record.status,
            record.preset,
            record.inputFileId,
            record.outputFileId,
            record.sourceFormat,
            record.targetFormat,
            record.originalSizeBytes,
            record.processedSizeBytes,
            record.reductionPercent,
            record.errorMessage,
          ],
        );

        for (const [key, value] of Object.entries(record.options)) {
          await client.query(
            `INSERT INTO video_operation_options (operation_id, option_key, option_value)
             VALUES ($1, $2, $3)`,
            [record.id, key, JSON.stringify(value)],
          );
        }
      });
      return;
    }

    this.memoryStore.set(record.id, { ...record });
  }

  private async updateOperation(record: VideoOperationRecord): Promise<void> {
    if (this.db.isConnected()) {
      await this.db.query(
        `UPDATE video_operations
         SET status = $2,
             output_file_id = $3,
             source_format = $4,
             target_format = $5,
             original_size_bytes = $6,
             processed_size_bytes = $7,
             reduction_percent = $8,
             error_message = $9,
             updated_at = NOW(),
             completed_at = $10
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
  ): VideoOperationRecord {
    return {
      id: String(row.id),
      jobId: row.job_id ? String(row.job_id) : null,
      tenantId: String(row.tenant_id),
      userId: String(row.user_id),
      operationType: row.operation_type as VideoOperationType,
      status: row.status as VideoOperationRecord['status'],
      preset: row.preset ? String(row.preset) : null,
      inputFileId: row.input_file_id ? String(row.input_file_id) : null,
      outputFileId: row.output_file_id ? String(row.output_file_id) : null,
      sourceFormat: row.source_format ? String(row.source_format) : null,
      targetFormat: row.target_format ? String(row.target_format) : null,
      originalSizeBytes: Number(row.original_size_bytes || 0),
      processedSizeBytes: Number(row.processed_size_bytes || 0),
      reductionPercent: Number(row.reduction_percent || 0),
      options,
      errorMessage: row.error_message ? String(row.error_message) : null,
      createdAt: new Date(row.created_at as string).toISOString(),
      updatedAt: new Date(row.updated_at as string).toISOString(),
      completedAt: row.completed_at ? new Date(row.completed_at as string).toISOString() : null,
    };
  }
}
