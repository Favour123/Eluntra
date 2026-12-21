-- =============================================================================
-- Eluntra Microservices — Database-per-Service Initialization Script
-- =============================================================================
-- Compatible with:
--   1. Local Docker PostgreSQL (mounted at /docker-entrypoint-initdb.d/01-init-databases.sql)
--   2. Neon PostgreSQL branches via psql:
--        psql "$NEON_ADMIN_DATABASE_URL" -f Backend/infra/neon/init-databases.sql
--
-- Creates 8 isolated logical databases following the Database-per-Service
-- principle (architecture section 7). Each service owns its own migrations
-- and must never query another service's database.
-- =============================================================================

SELECT 'CREATE DATABASE identity_db'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'identity_db')\gexec

SELECT 'CREATE DATABASE file_db'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'file_db')\gexec

SELECT 'CREATE DATABASE job_db'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'job_db')\gexec

SELECT 'CREATE DATABASE pdf_db'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'pdf_db')\gexec

SELECT 'CREATE DATABASE image_db'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'image_db')\gexec

SELECT 'CREATE DATABASE video_db'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'video_db')\gexec

SELECT 'CREATE DATABASE presentation_db'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'presentation_db')\gexec

SELECT 'CREATE DATABASE ai_db'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'ai_db')\gexec

-- Enable pgcrypto (gen_random_uuid) in each isolated database
\connect identity_db
CREATE EXTENSION IF NOT EXISTS pgcrypto;

\connect file_db
CREATE EXTENSION IF NOT EXISTS pgcrypto;

\connect job_db
CREATE EXTENSION IF NOT EXISTS pgcrypto;

\connect pdf_db
CREATE EXTENSION IF NOT EXISTS pgcrypto;

\connect image_db
CREATE EXTENSION IF NOT EXISTS pgcrypto;

\connect video_db
CREATE EXTENSION IF NOT EXISTS pgcrypto;

\connect presentation_db
CREATE EXTENSION IF NOT EXISTS pgcrypto;

\connect ai_db
CREATE EXTENSION IF NOT EXISTS pgcrypto;
