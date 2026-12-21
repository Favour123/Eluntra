# Eluntra Neon PostgreSQL Setup

Eluntra uses the **Database-per-Service** pattern (see `writing-block.md`, Section 7). Each microservice owns its own isolated PostgreSQL database and schema migrations.

## Isolated Databases

| Microservice | Port | Database |
| --- | --- | --- |
| `identity-service` | 4001 | `identity_db` |
| `file-service` | 4002 | `file_db` |
| `job-service` | 4003 | `job_db` |
| `pdf-service` | 4004 | `pdf_db` |
| `image-service` | 4005 | `image_db` |
| `video-service` | 4006 | `video_db` |
| `presentation-service` | 4007 | `presentation_db` |
| `ai-gateway` | 4008 | `ai_db` |

> `api-gateway` (4000) is stateless and does not own a PostgreSQL database.

---

## Option A: Local Development (Docker Compose Postgres)

`Backend/docker-compose.yml` mounts `init-databases.sql` into `/docker-entrypoint-initdb.d/01-init-databases.sql`. When the `postgres` container starts for the first time, all 8 databases and the `pgcrypto` extension are provisioned automatically.

---

## Option B: Neon PostgreSQL (Production & Vercel Preview Branches)

Neon supports multiple databases inside a single Neon branch (for example `main` for production and preview branches per Vercel PR).

### 1. Provision Databases on a Neon Branch

Use your **direct** (non-pooled) Neon connection string with `psql`:

```bash
psql "postgresql://<user>:<password>@<endpoint>.<region>.aws.neon.tech/neondb?sslmode=require" \
  -f Backend/infra/neon/init-databases.sql
```

### 2. Configure Pooled SSL URLs per Service

In production and on Vercel/container hosts, use Neon's **pooled** (`-pooler`) endpoint with `sslmode=require`:

```env
IDENTITY_DATABASE_URL="postgresql://<user>:<password>@<endpoint>-pooler.<region>.aws.neon.tech/identity_db?sslmode=require"
FILE_DATABASE_URL="postgresql://<user>:<password>@<endpoint>-pooler.<region>.aws.neon.tech/file_db?sslmode=require"
JOB_DATABASE_URL="postgresql://<user>:<password>@<endpoint>-pooler.<region>.aws.neon.tech/job_db?sslmode=require"
PDF_DATABASE_URL="postgresql://<user>:<password>@<endpoint>-pooler.<region>.aws.neon.tech/pdf_db?sslmode=require"
IMAGE_DATABASE_URL="postgresql://<user>:<password>@<endpoint>-pooler.<region>.aws.neon.tech/image_db?sslmode=require"
VIDEO_DATABASE_URL="postgresql://<user>:<password>@<endpoint>-pooler.<region>.aws.neon.tech/video_db?sslmode=require"
PRESENTATION_DATABASE_URL="postgresql://<user>:<password>@<endpoint>-pooler.<region>.aws.neon.tech/presentation_db?sslmode=require"
AI_DATABASE_URL="postgresql://<user>:<password>@<endpoint>-pooler.<region>.aws.neon.tech/ai_db?sslmode=require"
```

`@eluntra/shared`'s `createNeonPool()` automatically detects `neon.tech` and `sslmode=require`, enabling TLS (`ssl: { rejectUnauthorized: false }`) while leaving local Docker Postgres connections unencrypted unless `PGSSLMODE=require` is set.

### 3. Single-Database Neon Plan Fallback (Schema Isolation)

If your Neon branch is restricted to a single database (e.g., `neondb`), you can isolate services by schema instead:

```sql
CREATE SCHEMA IF NOT EXISTS identity_db;
CREATE SCHEMA IF NOT EXISTS file_db;
CREATE SCHEMA IF NOT EXISTS job_db;
CREATE SCHEMA IF NOT EXISTS pdf_db;
CREATE SCHEMA IF NOT EXISTS image_db;
CREATE SCHEMA IF NOT EXISTS video_db;
CREATE SCHEMA IF NOT EXISTS presentation_db;
CREATE SCHEMA IF NOT EXISTS ai_db;
```

Then append `&options=-csearch_path%3D<service_schema>,public` to each service's Neon pooled `DATABASE_URL`.
