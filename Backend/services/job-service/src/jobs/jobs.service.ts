import {
  BadRequestException,
  Injectable,
  Logger,
  MessageEvent,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Observable, Subject, filter, interval, map, merge, of, takeWhile } from 'rxjs';
import { DatabaseService } from '../database/database.service';
import { EventEnvelope, RabbitMqService } from '../messaging/rabbitmq.service';
import { CreateJobDto, ListJobsQueryDto } from './dto/jobs.dto';

export type JobStatus =
  | 'PENDING'
  | 'QUEUED'
  | 'PROCESSING'
  | 'COMPLETED'
  | 'FAILED'
  | 'CANCEL_REQUESTED'
  | 'CANCELLED';

const TERMINAL_STATUSES = new Set<string>(['COMPLETED', 'FAILED', 'CANCELLED']);

export interface JobRecord {
  id: string;
  type: string;
  status: JobStatus;
  progress: number;
  tenant_id: string;
  owner_user_id: string;
  input_file_ids: string[];
  output_file_id: string | null;
  payload: Record<string, unknown>;
  result: Record<string, unknown> | null;
  error_message: string | null;
  retry_count: number;
  max_retries: number;
  correlation_id: string | null;
  created_at: Date;
  updated_at: Date;
  started_at: Date | null;
  completed_at: Date | null;
}

export interface JobStepRecord {
  id: string;
  job_id: string;
  step_name: string;
  status: string;
  progress: number;
  details: Record<string, unknown>;
  started_at: Date | null;
  completed_at: Date | null;
  created_at: Date;
}

export interface JobEventRecord {
  id: string;
  job_id: string;
  event_type: string;
  payload: Record<string, unknown>;
  created_at: Date;
}

interface JobProgressBroadcast {
  jobId: string;
  status: string;
  progress: number;
  step?: string;
  outputFileId?: string | null;
  result?: Record<string, unknown> | null;
  errorMessage?: string | null;
  timestamp: string;
}

interface RequestContext {
  userId: string;
  tenantId: string;
  correlationId?: string;
  idempotencyKey?: string;
}

@Injectable()
export class JobsService implements OnModuleInit {
  private readonly logger = new Logger(JobsService.name);
  private readonly progressStream$ = new Subject<JobProgressBroadcast>();

  constructor(
    private readonly db: DatabaseService,
    private readonly rabbitMq: RabbitMqService,
  ) {}

  onModuleInit(): void {
    this.rabbitMq.registerJobUpdateHandler((envelope) => this.handleIncomingJobEvent(envelope));
  }

  async createJob(dto: CreateJobDto, ctx: RequestContext) {
    if (ctx.idempotencyKey) {
      const existing = await this.db.query<{ job_id: string }>(
        `SELECT job_id FROM idempotency_records
         WHERE idempotency_key = $1 AND tenant_id = $2
         LIMIT 1`,
        [ctx.idempotencyKey, ctx.tenantId],
      );
      if (existing.rows.length > 0) {
        return this.getJob(existing.rows[0].job_id, ctx.tenantId);
      }
    }

    const jobId = randomUUID();
    const correlationId = ctx.correlationId || randomUUID();

    const jobRes = await this.db.query<JobRecord>(
      `INSERT INTO jobs (
         id, type, status, progress, tenant_id, owner_user_id,
         input_file_ids, payload, max_retries, correlation_id
       )
       VALUES ($1, $2, 'QUEUED', 0, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [
        jobId,
        dto.type,
        ctx.tenantId,
        ctx.userId,
        JSON.stringify(dto.inputFileIds ?? []),
        JSON.stringify(dto.payload ?? {}),
        dto.maxRetries ?? 3,
        correlationId,
      ],
    );

    await this.db.query(
      `INSERT INTO job_steps (job_id, step_name, status, progress)
       VALUES ($1, 'queued', 'COMPLETED', 100)`,
      [jobId],
    );

    await this.db.query(
      `INSERT INTO job_events (job_id, event_type, payload)
       VALUES ($1, 'job.created', $2)`,
      [
        jobId,
        JSON.stringify({
          type: dto.type,
          inputFileIds: dto.inputFileIds ?? [],
        }),
      ],
    );

    if (ctx.idempotencyKey) {
      await this.db.query(
        `INSERT INTO idempotency_records (idempotency_key, job_id, tenant_id)
         VALUES ($1, $2, $3)
         ON CONFLICT (idempotency_key) DO NOTHING`,
        [ctx.idempotencyKey, jobId, ctx.tenantId],
      );
    }

    const published = await this.rabbitMq.publishEvent(
      'job.created',
      {
        jobId,
        type: dto.type,
        ownerUserId: ctx.userId,
        tenantId: ctx.tenantId,
        inputFileIds: dto.inputFileIds ?? [],
        payload: dto.payload ?? {},
      },
      { tenantId: ctx.tenantId, correlationId },
    );

    return {
      ...this.toJobDto(jobRes.rows[0]),
      dispatchedToBroker: published,
    };
  }

  async listJobs(tenantId: string, query: ListJobsQueryDto) {
    const limit = query.limit ?? 50;
    const offset = query.offset ?? 0;
    const conditions: string[] = ['tenant_id = $1'];
    const params: unknown[] = [tenantId];

    if (query.status) {
      params.push(query.status.toUpperCase());
      conditions.push(`status = $${params.length}`);
    }
    if (query.type) {
      params.push(query.type);
      conditions.push(`type = $${params.length}`);
    }

    const whereClause = conditions.join(' AND ');

    const [itemsRes, countRes] = await Promise.all([
      this.db.query<JobRecord>(
        `SELECT * FROM jobs
         WHERE ${whereClause}
         ORDER BY created_at DESC
         LIMIT $${params.length + 1} OFFSET $${params.length + 2}`,
        [...params, limit, offset],
      ),
      this.db.query<{ total: string }>(
        `SELECT COUNT(*)::text AS total FROM jobs WHERE ${whereClause}`,
        params,
      ),
    ]);

    return {
      items: itemsRes.rows.map((row) => this.toJobDto(row)),
      total: Number(countRes.rows[0]?.total ?? 0),
      limit,
      offset,
    };
  }

  async getJob(jobId: string, tenantId: string) {
    const job = await this.findJobOrThrow(jobId, tenantId);
    const [stepsRes, eventsRes] = await Promise.all([
      this.db.query<JobStepRecord>(
        'SELECT * FROM job_steps WHERE job_id = $1 ORDER BY created_at ASC',
        [jobId],
      ),
      this.db.query<JobEventRecord>(
        'SELECT * FROM job_events WHERE job_id = $1 ORDER BY created_at DESC LIMIT 50',
        [jobId],
      ),
    ]);

    return {
      ...this.toJobDto(job),
      steps: stepsRes.rows.map((s) => ({
        id: s.id,
        stepName: s.step_name,
        status: s.status,
        progress: s.progress,
        details: s.details,
        startedAt: s.started_at,
        completedAt: s.completed_at,
        createdAt: s.created_at,
      })),
      events: eventsRes.rows.map((e) => ({
        id: e.id,
        eventType: e.event_type,
        payload: e.payload,
        createdAt: e.created_at,
      })),
    };
  }

  async cancelJob(jobId: string, tenantId: string) {
    const job = await this.findJobOrThrow(jobId, tenantId);
    if (TERMINAL_STATUSES.has(job.status)) {
      throw new BadRequestException(`Cannot cancel job in terminal state ${job.status}`);
    }

    const nextStatus: JobStatus = job.status === 'PROCESSING' ? 'CANCEL_REQUESTED' : 'CANCELLED';

    const updatedRes = await this.db.query<JobRecord>(
      `UPDATE jobs
       SET status = $2,
           completed_at = CASE WHEN $2 = 'CANCELLED' THEN NOW() ELSE completed_at END,
           updated_at = NOW()
       WHERE id = $1
       RETURNING *`,
      [jobId, nextStatus],
    );

    await this.db.query(
      `INSERT INTO job_events (job_id, event_type, payload)
       VALUES ($1, 'job.cancelled', $2)`,
      [jobId, JSON.stringify({ previousStatus: job.status, status: nextStatus })],
    );

    await this.rabbitMq.publishEvent(
      'job.cancelled',
      { jobId, type: job.type, status: nextStatus },
      { tenantId, correlationId: job.correlation_id || undefined },
    );

    const updated = updatedRes.rows[0];
    this.emitProgress(updated);
    return this.toJobDto(updated);
  }

  async retryJob(jobId: string, tenantId: string) {
    const job = await this.findJobOrThrow(jobId, tenantId);
    if (job.status !== 'FAILED' && job.status !== 'CANCELLED') {
      throw new BadRequestException(`Only FAILED or CANCELLED jobs can be retried`);
    }

    const updatedRes = await this.db.query<JobRecord>(
      `UPDATE jobs
       SET status = 'QUEUED',
           progress = 0,
           error_message = NULL,
           retry_count = retry_count + 1,
           completed_at = NULL,
           updated_at = NOW()
       WHERE id = $1
       RETURNING *`,
      [jobId],
    );

    await this.db.query(
      `INSERT INTO job_events (job_id, event_type, payload)
       VALUES ($1, 'job.retried', $2)`,
      [jobId, JSON.stringify({ retryCount: updatedRes.rows[0].retry_count })],
    );

    const updated = updatedRes.rows[0];
    await this.rabbitMq.publishEvent(
      'job.created',
      {
        jobId: updated.id,
        type: updated.type,
        ownerUserId: updated.owner_user_id,
        tenantId: updated.tenant_id,
        inputFileIds: updated.input_file_ids,
        payload: updated.payload,
        retryCount: updated.retry_count,
      },
      { tenantId, correlationId: updated.correlation_id || undefined },
    );

    this.emitProgress(updated);
    return this.toJobDto(updated);
  }

  async streamJobProgress(jobId: string, tenantId: string): Promise<Observable<MessageEvent>> {
    const job = await this.findJobOrThrow(jobId, tenantId);

    const initialSnapshot: JobProgressBroadcast = {
      jobId: job.id,
      status: job.status,
      progress: job.progress,
      outputFileId: job.output_file_id,
      result: job.result,
      errorMessage: job.error_message,
      timestamp: new Date().toISOString(),
    };

    const initial$ = of<MessageEvent>({
      type: 'job.snapshot',
      data: initialSnapshot,
    });

    if (TERMINAL_STATUSES.has(job.status)) {
      return initial$;
    }

    const liveUpdates$ = this.progressStream$.pipe(
      filter((event) => event.jobId === jobId),
      takeWhile((event) => !TERMINAL_STATUSES.has(event.status), true),
      map<JobProgressBroadcast, MessageEvent>((event) => ({
        type: 'job.progress',
        data: event,
      })),
    );

    const heartbeat$ = interval(15_000).pipe(
      map<number, MessageEvent>(() => ({
        type: 'heartbeat',
        data: { jobId, timestamp: new Date().toISOString() },
      })),
    );

    return new Observable<MessageEvent>((subscriber) => {
      const sub = merge(initial$, liveUpdates$, heartbeat$).subscribe({
        next: (evt) => {
          subscriber.next(evt);
          const payload = evt.data as Partial<JobProgressBroadcast> | undefined;
          if (payload?.status && TERMINAL_STATUSES.has(payload.status)) {
            subscriber.complete();
          }
        },
        error: (err) => subscriber.error(err),
        complete: () => subscriber.complete(),
      });

      return () => sub.unsubscribe();
    });
  }

  async handleIncomingJobEvent(envelope: EventEnvelope<Record<string, unknown>>): Promise<void> {
    const payload = envelope.payload || {};
    const jobId = typeof payload.jobId === 'string' ? payload.jobId : undefined;
    if (!jobId) {
      this.logger.warn(`Ignoring ${envelope.type} event missing payload.jobId`);
      return;
    }

    const eventType = envelope.type;
    let nextStatus: JobStatus | null = null;
    let progress: number | null =
      typeof payload.progress === 'number'
        ? Math.max(0, Math.min(100, Math.round(payload.progress)))
        : null;
    const outputFileId =
      typeof payload.outputFileId === 'string' ? payload.outputFileId : null;
    const errorMessage =
      typeof payload.error === 'string'
        ? payload.error
        : typeof payload.errorMessage === 'string'
          ? payload.errorMessage
          : null;
    const resultObj =
      payload.result && typeof payload.result === 'object'
        ? (payload.result as Record<string, unknown>)
        : null;

    if (eventType === 'job.progress' || eventType === 'job.progress.updated') {
      nextStatus = 'PROCESSING';
    } else if (eventType === 'job.completed') {
      nextStatus = 'COMPLETED';
      progress = 100;
    } else if (eventType === 'job.failed') {
      nextStatus = 'FAILED';
    } else {
      return;
    }

    const updatedRes = await this.db.query<JobRecord>(
      `UPDATE jobs
       SET status = $2,
           progress = COALESCE($3, progress),
           output_file_id = COALESCE($4, output_file_id),
           result = COALESCE($5::jsonb, result),
           error_message = COALESCE($6, error_message),
           started_at = CASE WHEN started_at IS NULL AND $2 = 'PROCESSING' THEN NOW() ELSE started_at END,
           completed_at = CASE WHEN $2 IN ('COMPLETED', 'FAILED') THEN NOW() ELSE completed_at END,
           updated_at = NOW()
       WHERE id = $1
       RETURNING *`,
      [
        jobId,
        nextStatus,
        progress,
        outputFileId,
        resultObj ? JSON.stringify(resultObj) : null,
        errorMessage,
      ],
    );

    if (updatedRes.rows.length === 0) {
      this.logger.warn(`Received ${eventType} for unknown jobId=${jobId}`);
      return;
    }

    await this.db.query(
      `INSERT INTO job_events (job_id, event_type, payload)
       VALUES ($1, $2, $3)`,
      [jobId, eventType, JSON.stringify(payload)],
    );

    if (typeof payload.step === 'string' && payload.step.trim().length > 0) {
      await this.db.query(
        `INSERT INTO job_steps (job_id, step_name, status, progress, details, started_at, completed_at)
         VALUES ($1, $2, $3, $4, $5, NOW(), CASE WHEN $3 = 'COMPLETED' THEN NOW() ELSE NULL END)`,
        [
          jobId,
          payload.step,
          nextStatus,
          progress ?? 0,
          JSON.stringify(payload),
        ],
      );
    }

    const updated = updatedRes.rows[0];
    this.emitProgress(updated, typeof payload.step === 'string' ? payload.step : undefined);
  }

  private emitProgress(job: JobRecord, step?: string): void {
    this.progressStream$.next({
      jobId: job.id,
      status: job.status,
      progress: job.progress,
      step,
      outputFileId: job.output_file_id,
      result: job.result,
      errorMessage: job.error_message,
      timestamp: new Date().toISOString(),
    });
  }

  private async findJobOrThrow(jobId: string, tenantId: string): Promise<JobRecord> {
    const res = await this.db.query<JobRecord>(
      'SELECT * FROM jobs WHERE id = $1 AND tenant_id = $2 LIMIT 1',
      [jobId, tenantId],
    );
    const job = res.rows[0];
    if (!job) {
      throw new NotFoundException(`Job ${jobId} not found`);
    }
    return job;
  }

  private toJobDto(job: JobRecord) {
    return {
      id: job.id,
      type: job.type,
      status: job.status,
      progress: job.progress,
      tenantId: job.tenant_id,
      ownerUserId: job.owner_user_id,
      inputFileIds: job.input_file_ids,
      outputFileId: job.output_file_id,
      payload: job.payload,
      result: job.result,
      errorMessage: job.error_message,
      retryCount: job.retry_count,
      maxRetries: job.max_retries,
      correlationId: job.correlation_id,
      createdAt: job.created_at,
      updatedAt: job.updated_at,
      startedAt: job.started_at,
      completedAt: job.completed_at,
    };
  }
}
