-- Eluntra Image Service (image_db) Initial Migration
-- Compatible with Neon PostgreSQL (SSL) and local PostgreSQL

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS image_operations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id UUID,
  tenant_id TEXT NOT NULL DEFAULT 'default',
  user_id TEXT NOT NULL DEFAULT 'anonymous',
  operation_type TEXT NOT NULL CHECK (
    operation_type IN ('compress', 'convert', 'resize', 'crop', 'enhance', 'remove-background')
  ),
  status TEXT NOT NULL DEFAULT 'PENDING' CHECK (
    status IN ('PENDING', 'QUEUED', 'PROCESSING', 'COMPLETED', 'FAILED', 'CANCELLED')
  ),
  input_file_id TEXT,
  output_file_id TEXT,
  source_format TEXT,
  target_format TEXT,
  original_size_bytes BIGINT NOT NULL DEFAULT 0,
  processed_size_bytes BIGINT NOT NULL DEFAULT 0,
  reduction_percent NUMERIC(6, 2) NOT NULL DEFAULT 0,
  width INTEGER,
  height INTEGER,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  error_message TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS image_operation_options (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  operation_id UUID NOT NULL REFERENCES image_operations(id) ON DELETE CASCADE,
  option_key TEXT NOT NULL,
  option_value JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_image_operations_tenant_created
  ON image_operations (tenant_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_image_operations_job_id
  ON image_operations (job_id);

CREATE INDEX IF NOT EXISTS idx_image_operation_options_op_id
  ON image_operation_options (operation_id);
