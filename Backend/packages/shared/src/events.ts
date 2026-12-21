import { randomUUID } from 'crypto';

/**
 * Standard RabbitMQ topology constants for Eluntra microservices.
 */
export const ELUNTRA_EXCHANGE = 'eluntra.events';
export const ELUNTRA_DLX_EXCHANGE = 'eluntra.events.dlx';

/**
 * Canonical routing keys / event types across Eluntra.
 */
export const EVENT_TYPES = {
  JOB_CREATED: 'job.created',
  JOB_PROGRESS: 'job.progress',
  JOB_COMPLETED: 'job.completed',
  JOB_FAILED: 'job.failed',
  FILE_UPLOADED: 'file.uploaded',
  AI_COMMAND_ROUTED: 'ai.command.routed',
} as const;

export type EluntraEventType = (typeof EVENT_TYPES)[keyof typeof EVENT_TYPES];

/**
 * Standard Job lifecycle statuses (architecture section 6.5 & 14.1).
 */
export type JobStatus =
  | 'PENDING'
  | 'QUEUED'
  | 'PROCESSING'
  | 'COMPLETED'
  | 'FAILED'
  | 'CANCEL_REQUESTED'
  | 'CANCELLED';

/**
 * Standard Event Envelope (architecture section 8.3).
 * Never include raw file bytes, passwords, or API keys in event payloads.
 */
export interface EventEnvelope<TPayload = Record<string, unknown>, TType extends string = EluntraEventType> {
  id: string;
  type: TType;
  version: number;
  occurredAt: string;
  producer: string;
  correlationId: string;
  causationId?: string;
  tenantId: string;
  userId?: string;
  payload: TPayload;
}

export interface JobCreatedPayload {
  jobId: string;
  jobType: string;
  targetService:
    | 'pdf-service'
    | 'image-service'
    | 'video-service'
    | 'presentation-service'
    | 'ai-gateway'
    | string;
  sourceFileIds?: string[];
  parameters?: Record<string, unknown>;
  idempotencyKey?: string;
}

export interface JobProgressPayload {
  jobId: string;
  status: Extract<JobStatus, 'QUEUED' | 'PROCESSING'>;
  progress: number; // 0..100
  currentStep: string;
  message?: string;
}

export interface JobCompletedPayload {
  jobId: string;
  status: 'COMPLETED';
  outputFileId?: string;
  outputFileIds?: string[];
  metrics?: {
    originalSizeBytes?: number;
    processedSizeBytes?: number;
    reductionPercent?: number;
    durationMs?: number;
  };
  result?: Record<string, unknown>;
}

export interface JobFailedPayload {
  jobId: string;
  status: 'FAILED';
  errorCode: string;
  errorMessage: string;
  retryable: boolean;
  attempt?: number;
}

export interface FileUploadedPayload {
  fileId: string;
  storageKey: string;
  bucket: string;
  originalName: string;
  mimeType: string;
  sizeBytes: number;
  checksum?: string;
  version: number;
}

export interface AiCommandRoutedPayload {
  requestId: string;
  sessionId?: string;
  interactionId?: string;
  tool: string;
  targetService: string;
  jobId?: string;
  model: string;
  summary: string;
  arguments?: Record<string, unknown>;
}

export type JobCreatedEvent = EventEnvelope<JobCreatedPayload, typeof EVENT_TYPES.JOB_CREATED>;
export type JobProgressEvent = EventEnvelope<JobProgressPayload, typeof EVENT_TYPES.JOB_PROGRESS>;
export type JobCompletedEvent = EventEnvelope<JobCompletedPayload, typeof EVENT_TYPES.JOB_COMPLETED>;
export type JobFailedEvent = EventEnvelope<JobFailedPayload, typeof EVENT_TYPES.JOB_FAILED>;
export type FileUploadedEvent = EventEnvelope<FileUploadedPayload, typeof EVENT_TYPES.FILE_UPLOADED>;
export type AiCommandRoutedEvent = EventEnvelope<
  AiCommandRoutedPayload,
  typeof EVENT_TYPES.AI_COMMAND_ROUTED
>;

export type EluntraEvent =
  | JobCreatedEvent
  | JobProgressEvent
  | JobCompletedEvent
  | JobFailedEvent
  | FileUploadedEvent
  | AiCommandRoutedEvent;

export interface CreateEventOptions<TPayload, TType extends string = EluntraEventType> {
  type: TType;
  producer: string;
  tenantId: string;
  payload: TPayload;
  userId?: string;
  correlationId?: string;
  causationId?: string;
  version?: number;
}

export function createEventEnvelope<TPayload, TType extends string = EluntraEventType>(
  options: CreateEventOptions<TPayload, TType>,
): EventEnvelope<TPayload, TType> {
  return {
    id: randomUUID(),
    type: options.type,
    version: options.version ?? 1,
    occurredAt: new Date().toISOString(),
    producer: options.producer,
    correlationId: options.correlationId ?? randomUUID(),
    ...(options.causationId ? { causationId: options.causationId } : {}),
    tenantId: options.tenantId,
    ...(options.userId ? { userId: options.userId } : {}),
    payload: options.payload,
  };
}
