-- Eluntra AI Gateway Service (ai_db)
-- Neon PostgreSQL compatible schema migration

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Chat Sessions (stateful multi-turn conversations chained via Interactions API)
CREATE TABLE IF NOT EXISTS chat_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id VARCHAR(128) NOT NULL DEFAULT 'default',
    user_id VARCHAR(128) NOT NULL DEFAULT 'anonymous',
    title VARCHAR(255) NOT NULL DEFAULT 'New Eluntra Chat',
    model VARCHAR(100) NOT NULL DEFAULT 'gemini-4-hydrogen',
    last_interaction_id VARCHAR(255),
    metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_chat_sessions_tenant_user
    ON chat_sessions (tenant_id, user_id, updated_at DESC);

CREATE INDEX IF NOT EXISTS idx_chat_sessions_interaction
    ON chat_sessions (last_interaction_id);

-- 2. Chat Messages (turn-by-turn history + structured tool action cards)
CREATE TABLE IF NOT EXISTS chat_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID NOT NULL REFERENCES chat_sessions(id) ON DELETE CASCADE,
    role VARCHAR(32) NOT NULL CHECK (role IN ('user', 'assistant', 'system', 'tool')),
    content TEXT NOT NULL,
    interaction_id VARCHAR(255),
    model VARCHAR(100),
    actions JSONB NOT NULL DEFAULT '[]'::jsonb,
    attachments JSONB NOT NULL DEFAULT '[]'::jsonb,
    token_usage JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_chat_messages_session_created
    ON chat_messages (session_id, created_at ASC);

-- 3. AI Requests (audit log of every AI Gateway request)
CREATE TABLE IF NOT EXISTS ai_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id VARCHAR(128) NOT NULL DEFAULT 'default',
    user_id VARCHAR(128) NOT NULL DEFAULT 'anonymous',
    session_id UUID REFERENCES chat_sessions(id) ON DELETE SET NULL,
    endpoint VARCHAR(100) NOT NULL,
    provider VARCHAR(64) NOT NULL DEFAULT 'google-gemini',
    model VARCHAR(100) NOT NULL,
    interaction_id VARCHAR(255),
    prompt_tokens INTEGER NOT NULL DEFAULT 0,
    completion_tokens INTEGER NOT NULL DEFAULT 0,
    total_tokens INTEGER NOT NULL DEFAULT 0,
    estimated_cost_usd NUMERIC(12, 6) NOT NULL DEFAULT 0,
    latency_ms INTEGER NOT NULL DEFAULT 0,
    status VARCHAR(32) NOT NULL DEFAULT 'completed',
    error_message TEXT,
    request_metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_ai_requests_tenant_created
    ON ai_requests (tenant_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_ai_requests_endpoint
    ON ai_requests (endpoint, created_at DESC);

-- 4. Provider Usage (daily aggregated token & cost telemetry per tenant/model)
CREATE TABLE IF NOT EXISTS provider_usage (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id VARCHAR(128) NOT NULL DEFAULT 'default',
    user_id VARCHAR(128) NOT NULL DEFAULT 'anonymous',
    provider VARCHAR(64) NOT NULL DEFAULT 'google-gemini',
    model VARCHAR(100) NOT NULL,
    request_count INTEGER NOT NULL DEFAULT 0,
    prompt_tokens BIGINT NOT NULL DEFAULT 0,
    completion_tokens BIGINT NOT NULL DEFAULT 0,
    total_tokens BIGINT NOT NULL DEFAULT 0,
    estimated_cost_usd NUMERIC(14, 6) NOT NULL DEFAULT 0,
    period_date DATE NOT NULL DEFAULT CURRENT_DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_provider_usage_daily UNIQUE (tenant_id, user_id, provider, model, period_date)
);

CREATE INDEX IF NOT EXISTS idx_provider_usage_tenant_date
    ON provider_usage (tenant_id, period_date DESC);
