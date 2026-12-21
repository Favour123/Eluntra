-- Eluntra Presentation Service (presentation_db) Initial Migration
-- Compatible with Neon PostgreSQL (SSL) and local PostgreSQL

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS template_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id TEXT NOT NULL DEFAULT 'default',
  owner_user_id TEXT NOT NULL DEFAULT 'anonymous',
  name TEXT NOT NULL,
  description TEXT,
  source_file_id TEXT,
  primary_color TEXT NOT NULL DEFAULT '#0A2239',
  secondary_color TEXT NOT NULL DEFAULT '#088395',
  accent_color TEXT NOT NULL DEFAULT '#22D3EE',
  background_color TEXT NOT NULL DEFAULT '#FFFFFF',
  font_family TEXT NOT NULL DEFAULT 'Plus Jakarta Sans',
  slide_width NUMERIC(6, 2) NOT NULL DEFAULT 13.33,
  slide_height NUMERIC(6, 2) NOT NULL DEFAULT 7.50,
  layout_config JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS presentations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id UUID,
  tenant_id TEXT NOT NULL DEFAULT 'default',
  owner_user_id TEXT NOT NULL DEFAULT 'anonymous',
  title TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'DRAFT' CHECK (
    status IN ('DRAFT', 'QUEUED', 'PROCESSING', 'READY', 'FAILED')
  ),
  template_id UUID REFERENCES template_profiles(id) ON DELETE SET NULL,
  source_file_id TEXT,
  output_file_id TEXT,
  slide_count INTEGER NOT NULL DEFAULT 0,
  current_version INTEGER NOT NULL DEFAULT 1,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  error_message TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS slides (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  presentation_id UUID NOT NULL REFERENCES presentations(id) ON DELETE CASCADE,
  slide_index INTEGER NOT NULL,
  layout_type TEXT NOT NULL DEFAULT 'content',
  title TEXT NOT NULL,
  subtitle TEXT,
  bullets JSONB NOT NULL DEFAULT '[]'::jsonb,
  content_blocks JSONB NOT NULL DEFAULT '[]'::jsonb,
  speaker_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (presentation_id, slide_index)
);

CREATE TABLE IF NOT EXISTS presentation_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  presentation_id UUID NOT NULL REFERENCES presentations(id) ON DELETE CASCADE,
  version_number INTEGER NOT NULL,
  output_file_id TEXT,
  change_summary TEXT,
  created_by TEXT NOT NULL DEFAULT 'anonymous',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (presentation_id, version_number)
);

CREATE INDEX IF NOT EXISTS idx_presentations_tenant_created
  ON presentations (tenant_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_slides_presentation_order
  ON slides (presentation_id, slide_index ASC);

CREATE INDEX IF NOT EXISTS idx_template_profiles_tenant
  ON template_profiles (tenant_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_presentation_versions_pres
  ON presentation_versions (presentation_id, version_number DESC);
