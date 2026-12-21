-- Eluntra Video Service (video_db) Initial Migration
-- Compatible with Neon PostgreSQL (SSL) and local PostgreSQL

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS video_operations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id UUID,
  tenant_id TEXT NOT NULL DEFAULT 'default',
  user_id TEXT NOT NULL DEFAULT 'anonymous',
  operation_type TEXT NOT NULL CHECK (
    operation_type IN ('compress', 'convert', 'trim', 'merge', 'extract-audio', 'to-gif')
  ),
  status TEXT NOT NULL DEFAULT 'PENDING' CHECK (
    status IN ('PENDING', 'QUEUED', 'PROCESSING', 'COMPLETED', 'FAILED', 'CANCELLED')
  ),
  preset TEXT,
  input_file_id TEXT,
  output_file_id TEXT,
  source_format TEXT,
  target_format TEXT,
  original_size_bytes BIGINT NOT NULL DEFAULT 0,
  processed_size_bytes BIGINT NOT NULL DEFAULT 0,
  reduction_percent NUMERIC(6, 2) NOT NULL DEFAULT 0,
  duration_seconds NUMERIC(10, 2),
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  error_message TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS video_operation_options (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  operation_id UUID NOT NULL REFERENCES video_operations(id) ON DELETE CASCADE,
  option_key TEXT NOT NULL,
  option_value JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_video_operations_tenant_created
  ON video_operations (tenant_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_video_operations_job_id
  ON video_operations (job_id);

CREATE INDEX IF NOT EXISTS idx_video_operation_options_op_id
  ON video_operation_options (operation_id);
