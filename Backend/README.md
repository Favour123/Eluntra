# Eluntra Distributed Microservices Backend

A true distributed NestJS + TypeScript microservices architecture for **Eluntra** (AI Productivity & Creative Suite), backed by **Neon PostgreSQL** (Database-per-Service), **RabbitMQ**, **Redis**, and **S3/MinIO/R2** private object storage.

---

## Architecture & Port Assignments

| Service | Port | Database | Responsibility |
| --- | --- | --- | --- |
| `api-gateway` | `4000` | — | Public BFF gateway, JWT verification, tenant header propagation, routing (`/api/v1/*`) |
| `identity-service` | `4001` | `identity_db` | User registration, login, sessions, refresh tokens, profile |
| `file-service` | `4002` | `file_db` | Signed upload/download URLs, S3/R2/MinIO storage metadata, `file.uploaded` events |
| `job-service` | `4003` | `job_db` | Async job lifecycle, SSE progress streaming, RabbitMQ orchestration |
| `pdf-service` | `4004` | `pdf_db` | PDF compress, merge, split, images-to-PDF, rotate (`pdf-lib`) |
| `image-service` | `4005` | `image_db` | Image compress, convert, resize, crop (`sharp`) |
| `video-service` | `4006` | `video_db` | Video compress, convert, trim, extract audio, GIF (`ffmpeg`) |
| `presentation-service` | `4007` | `presentation_db` | AI deck generation, DOCX-to-PPTX conversion, templates (`pptxgenjs` + `mammoth`) |
| `ai-gateway` | `4008` | `ai_db` | Unified Gemini Interactions API (`gemini-4-hydrogen`) chat & tool orchestration |

### Supporting Infrastructure (Local Docker Compose)

| Component | Ports | Notes |
| --- | --- | --- |
| PostgreSQL 16 (local fallback) | `5432` | Auto-provisions all 8 databases via `infra/neon/init-databases.sql` |
| RabbitMQ + Management UI | `5672` / `15672` | Topic exchange `eluntra.events` + DLX `eluntra.events.dlx` |
| Redis 7 | `6379` | Caching, rate limiting, ephemeral workflow coordination |
| MinIO (S3-compatible) | `9000` / `9001` | Private `eluntra-storage` bucket auto-created by `minio-init` |

### Shared Package (`Backend/packages/shared`)

`@eluntra/shared` provides reusable infrastructure primitives without coupling service business logic:
- **Event Contracts** (`events.ts`): Standard `EventEnvelope`, `EVENT_TYPES` (`job.created`, `job.progress`, `job.completed`, `job.failed`, `file.uploaded`, `ai.command.routed`), `createEventEnvelope()`.
- **Neon PostgreSQL Helper** (`db.ts`): `createNeonPool()` with automatic TLS/SSL detection for Neon pooled URLs, `checkDbHealth()`, and `runSqlMigration()`.
- **RabbitMQ Helper** (`rabbitmq.ts`): `RabbitMQClient` with bounded retry, auto-reconnect, dead-letter queue routing, and graceful fallback.
- **Context & Health** (`context.ts`): `SERVICE_PORTS`, `INTERNAL_HEADERS`, `parseAuthContextFromHeaders()`, and `createHealthPayload()` for `GET /health`.

---

## Quick Start (Local Docker Compose)

1. **Create your environment file:**
   ```bash
   cd Backend
   cp .env.example .env
   ```
   Add your `GEMINI_API_KEY` in `Backend/.env` to enable live AI chat and tool orchestration.

2. **Start all infrastructure and all 9 microservices:**
   ```bash
   docker compose up --build
   ```

3. **Verify health endpoints:**
   - API Gateway: `http://localhost:4000/health`
   - RabbitMQ Management UI: `http://localhost:15672` (user/pass: `eluntra` / `eluntra`)
   - MinIO Console: `http://localhost:9001`

---

## Deploying with Neon PostgreSQL + Vercel

Eluntra is designed so the **Next.js Frontend** deploys seamlessly to **Vercel**, while the **9 NestJS microservices** run on any container platform (Fly.io, Railway, Render, Cloud Run, AWS ECS, or Kubernetes) connected to **Neon PostgreSQL**.

### 1. Provision Neon Databases

1. Create a Neon project (or connect Neon via the Vercel Marketplace integration).
2. Run the database initialization script against your Neon branch using the direct (non-pooled) URL:
   ```bash
   psql "$NEON_DIRECT_URL" -f Backend/infra/neon/init-databases.sql
   ```
   See [infra/neon/README.md](infra/neon/README.md) for single-database schema-isolation instructions if needed.

### 2. Configure Microservice Environment Variables

Set each microservice's `DATABASE_URL` to its corresponding **Neon pooled SSL URL** (`-pooler` hostname + `?sslmode=require`):
- `identity-service` -> `.../identity_db?sslmode=require`
- `file-service` -> `.../file_db?sslmode=require`
- `job-service` -> `.../job_db?sslmode=require`
- `pdf-service` -> `.../pdf_db?sslmode=require`
- `image-service` -> `.../image_db?sslmode=require`
- `video-service` -> `.../video_db?sslmode=require`
- `presentation-service` -> `.../presentation_db?sslmode=require`
- `ai-gateway` -> `.../ai_db?sslmode=require`

Also configure:
- Managed RabbitMQ (`RABBITMQ_URL`, e.g., CloudAMQP)
- Managed Redis (`REDIS_URL`, e.g., Upstash / Redis Cloud)
- Private S3 or Cloudflare R2 (`OBJECT_STORAGE_*`)
- `GEMINI_API_KEY`, `JWT_SECRET`, `INTERNAL_SERVICE_SECRET`

### 3. Connect Vercel Frontend to API Gateway

In **Vercel Project Settings -> Environment Variables** for `Frontend`:
- `API_GATEWAY_URL=https://api.your-eluntra-domain.com` (forwards `/api/v1/chat` and future BFF calls to `api-gateway:4000`)
- `GEMINI_API_KEY=...` (optional fallback so `/chat` works directly on Vercel even if backend containers are offline)
- Add your Vercel production and preview URLs to `CORS_ORIGINS` on `api-gateway`.
