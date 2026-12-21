-- Eluntra PDF Service (pdf_db) Initial Migration
-- Compatible with Neon PostgreSQL (SSL) and local PostgreSQL

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS pdf_operations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id UUID,
  tenant_id TEXT NOT NULL DEFAULT 'default',
  user_id TEXT NOT NULL DEFAULT 'anonymous',
  operation_type TEXT NOT NULL CHECK (
    operation_type IN ('compress', 'merge', 'split', 'images-to-pdf', 'rotate', 'extract-pages')
  ),
  status TEXT NOT NULL DEFAULT 'PENDING' CHECK (
    status IN ('PENDING', 'QUEUED', 'PROCESSING', 'COMPLETED', 'FAILED', 'CANCELLED')
  ),
  input_file_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  output_file_id TEXT,
  original_size_bytes BIGINT NOT NULL DEFAULT 0,
  processed_size_bytes BIGINT NOT NULL DEFAULT 0,
  reduction_percent NUMERIC(6, 2) NOT NULL DEFAULT 0,
  page_count INTEGER NOT NULL DEFAULT 0,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  error_message TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS pdf_operation_options (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  operation_id UUID NOT NULL REFERENCES pdf_operations(id) ON DELETE CASCADE,
  option_key TEXT NOT NULL,
  option_value JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_pdf_operations_tenant_created
  ON pdf_operations (tenant_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_pdf_operations_job_id
  ON pdf_operations (job_id);

CREATE INDEX IF NOT EXISTS idx_pdf_operation_options_op_id
  ON pdf_operation_options (operation_id);
