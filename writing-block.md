# ELUNTRA
# Complete Microservices System Architecture

**Product:** Eluntra  
**Category:** AI Productivity & Creative Suite  
**Architecture:** Distributed Microservices  
**Document Type:** Technical System Architecture  
**Status:** Proposed Architecture  
**Version:** 1.0

---

# 1. Executive Summary

Eluntra is a unified AI-powered productivity and creative platform designed to help individuals, professionals, businesses, educational institutions and corporate organisations create, convert, compress, manage and transform digital documents and media.

The platform combines traditional file-processing capabilities with AI-assisted document understanding, presentation generation, brand design and intelligent workflows.

Eluntra will be developed using a microservices architecture. Each business service will have its own application runtime, database ownership, API boundaries, deployment pipeline and scaling strategy.

The architecture is designed to support:

- Independent service development and deployment.
- High-volume document and media processing.
- AI-assisted content generation.
- Organisation and team workspaces.
- Subscription and usage-based billing.
- Secure file storage and retrieval.
- Horizontal scaling of resource-intensive workers.
- Future integrations and public APIs.
- Multi-tenant SaaS operations.

The platform will not be implemented as a single NestJS application containing modules labelled as microservices. The services must be independently deployable applications communicating through documented APIs and asynchronous events.

---

# 2. Product Overview

## 2.1 Product Vision

Eluntra aims to become a unified digital workspace where users can complete everyday productivity and creative tasks without moving between multiple disconnected applications.

Users should be able to upload a document, transform it into a presentation, apply company branding, compress the final PDF, organise the output and share it with colleagues from one platform.

## 2.2 Core Product Modules

### Eluntra Present

The flagship presentation-generation module.

Capabilities:

- DOCX to editable PPTX conversion.
- Existing PPTX rebranding.
- AI presentation generation from text instructions.
- Reusable corporate PowerPoint templates.
- Automatic brand colour and typography application.
- Slide outline generation.
- Slide content summarisation.
- Slide layout selection.
- Speaker notes.
- Individual slide regeneration.
- Slide reordering, duplication and deletion.
- Editable PowerPoint export.
- Presentation preview and validation.

A company should be able to upload its official PowerPoint template once and reuse it across future presentations.

The template analysis process should identify:

- Logo and brand assets.
- Primary and secondary colours.
- Fonts and typography.
- Slide dimensions.
- Master slides.
- Layout definitions.
- Backgrounds.
- Headers and footers.
- Chart and table styling.
- Image placement conventions.

The system should preserve the original design language as closely as possible while generating new content.

**Important technical requirement:** Arbitrary PowerPoint template preservation requires working with Office Open XML structures, relationships, themes, slide masters, layouts and media references. PptxGenJS alone should not be assumed to preserve every uploaded template correctly.

### Eluntra PDF

Capabilities:

- PDF compression.
- Merge PDF documents.
- Split PDF documents.
- PDF to Word.
- Word to PDF.
- Images to PDF.
- Extract PDF pages.
- Reorder pages.
- Rotate pages.
- Delete pages.
- Protect PDFs.
- Unlock supported documents where the user is authorised.
- Convert PDF pages to images.
- OCR for scanned documents.

The interface should display original file size, processed file size and percentage reduction.

### Eluntra Image

Capabilities:

- Image compression.
- Image conversion.
- Image resizing.
- Image cropping.
- Background removal.
- Image enhancement.
- Image rotation.
- Image flipping.
- Image to PDF.
- Batch image processing.

Supported formats should include JPG, JPEG, PNG and WebP, with additional formats introduced as required.

### Eluntra Video

Capabilities:

- Video compression.
- Video format conversion.
- Video resizing.
- Video trimming.
- Video merging.
- Audio extraction.
- Video to GIF.
- Video to audio.
- Mute video.
- Frame-rate adjustment.

Video processing will use isolated FFmpeg workers.

### Eluntra Design

An AI-assisted creative design workspace.

Capabilities:

- Brand identity creation.
- Logo and brand asset uploads.
- Brand colour extraction.
- Typography analysis.
- Brand guideline management.
- AI flyer generation.
- Social media graphics.
- Presentation covers.
- Company profile covers.
- Marketing materials.
- Conference and event materials.
- Conversational design editing.

Users should be able to give instructions such as:

"Create a professional corporate presentation cover using our logo, navy blue and gold. Make it modern and suitable for an executive board meeting."

The system should generate a design consistent with the saved brand profile.

The architecture must distinguish between flattened generated images and genuinely editable design documents. Editable exports should only be promised where the underlying format supports them.

### Eluntra AI

The unified AI assistant that interprets user instructions and routes requests to the correct platform capability.

Examples:

- Convert this Word document into 15 slides.
- Compress this PDF below 2 MB.
- Merge these three PDF documents.
- Apply my company's PowerPoint template.
- Create a branded marketing flyer.
- Extract the important information from this document.

The AI assistant must distinguish between deterministic file operations and operations requiring AI.

### Eluntra Workspace

Capabilities:

- User dashboard.
- My Projects.
- My Files.
- My Templates.
- Recent Activity.
- Team Workspaces.
- Organisation Management.
- Subscription Management.
- Usage and Credit History.
- Notifications.
- Account Settings.
- Security Settings.

---

# 3. Architecture Principles

The system will follow these principles.

## 3.1 Independent Deployability

Each microservice must be capable of being built, tested, deployed, restarted and scaled independently.

## 3.2 Database Ownership

Each service owns its data.

A service must not directly access another service's database.

## 3.3 Asynchronous Processing

Long-running operations must not hold open ordinary HTTP requests until processing finishes.

Instead, the platform creates jobs, publishes events and processes work in the background.

## 3.4 API and Event Contracts

Services communicate through documented APIs and versioned events.

## 3.5 Fault Isolation

A failure in video processing should not bring down PDF conversion or user authentication.

## 3.6 Horizontal Scalability

Resource-intensive services must support additional worker instances when demand increases.

## 3.7 Security by Design

Authentication, authorisation, file permissions, tenant isolation and audit logging must be implemented from the beginning.

---

# 4. High-Level System Architecture

```text
                         USERS
                           |
                           v
                 NEXT.JS WEB APPLICATION
                           |
                           v
                  API GATEWAY / BFF
                       NESTJS
                           |
          +----------------+----------------+
          |                |                |
          v                v                v
     IDENTITY          WORKSPACE          PROJECT
     SERVICE           SERVICE            SERVICE
          |                |                |
          v                v                v
      IDENTITY DB       WORKSPACE DB      PROJECT DB


          +----------------+----------------+
          |                |                |
          v                v                v
      FILE SERVICE    JOB ORCHESTRATION   PRESENTATION
          |                |                |
          v                v                v
       FILE DB           JOB DB        PRESENTATION DB


          +----------------+----------------+
          |                |                |
          v                v                v
       PDF SERVICE     IMAGE SERVICE     VIDEO SERVICE
          |                |                |
          v                v                v
        PDF DB           IMAGE DB          VIDEO DB


          +----------------+----------------+
          |                |                |
          v                v                v
      DESIGN SERVICE   AI GATEWAY        BILLING
          |                |                |
          v                v                v
       DESIGN DB          AI DB          BILLING DB


                  NOTIFICATION SERVICE
                           |
                           v
                     NOTIFICATION DB

                      AUDIT SERVICE
                           |
                           v
                        AUDIT DB


              ASYNCHRONOUS EVENT BROKER
                   RABBITMQ / NATS

              PRIVATE OBJECT STORAGE
                  S3 / CLOUDFLARE R2

                    REDIS CACHE

                OBSERVABILITY PLATFORM
```

The diagram represents logical service boundaries. Each service is a separate deployable application.

---

# 5. Recommended Technology Stack

## 5.1 Frontend

| Technology | Responsibility |
|---|---|
| Next.js | Web application |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| shadcn/ui | UI components |
| React Query / TanStack Query | Server-state management |
| Zustand | Client-state management |
| React Hook Form | Forms |
| Zod | Validation |
| Socket.IO or SSE | Job progress updates |

The frontend must not communicate directly with internal microservice databases or expose provider API keys.

## 5.2 Backend

| Technology | Responsibility |
|---|---|
| NestJS | Backend microservices |
| TypeScript | Backend language |
| REST APIs | Synchronous communication |
| RabbitMQ or NATS JetStream | Asynchronous messaging |
| Prisma | Database access |
| PostgreSQL | Relational data |
| Redis | Cache and ephemeral state |
| Docker | Containerisation |

Each service should have its own NestJS application and independently managed dependencies.

## 5.3 AI Infrastructure

Recommended AI providers:

- OpenAI.
- Google Gemini.
- Optional OpenRouter integration.

The AI Gateway should provide a consistent interface to multiple AI providers.

No AI provider secret keys should be exposed to the frontend.

## 5.4 Processing Technologies

| Capability | Technology |
|---|---|
| DOCX extraction | Mammoth.js and OOXML tooling |
| PPTX generation | PptxGenJS and OOXML manipulation |
| PPTX inspection | JSZip and XML processing |
| PPTX rendering | LibreOffice in isolated workers |
| PDF processing | PDF-lib and specialised PDF utilities |
| PDF OCR | Tesseract or managed OCR |
| Image processing | Sharp |
| Video processing | FFmpeg |
| File inspection | MIME detection and file-signature validation |

## 5.5 Infrastructure

- Docker.
- Linux containers.
- Managed PostgreSQL.
- Redis.
- RabbitMQ or NATS JetStream.
- S3-compatible object storage or Cloudflare R2.
- OpenTelemetry.
- Sentry or equivalent error tracking.
- CI/CD pipelines.

---

# 6. Microservices Breakdown

## 6.1 Identity Service

**Responsibility:** User authentication and identity management.

Features:

- Registration.
- Login.
- Logout.
- Password reset.
- Email verification.
- OAuth authentication.
- Session management.
- MFA support.
- Account deactivation.
- User profile identity data.

Suggested endpoints:

```text
POST   /auth/register
POST   /auth/login
POST   /auth/logout
POST   /auth/refresh
POST   /auth/forgot-password
POST   /auth/reset-password
POST   /auth/verify-email
GET    /users/me
PATCH  /users/me
DELETE /users/me
```

Database: `identity_db`

Suggested tables:

```text
users
credentials
sessions
oauth_accounts
verification_tokens
mfa_methods
```

The Identity Service is responsible for authentication, not all organisation permissions.

## 6.2 Workspace and Organisation Service

**Responsibility:** Organisation and team management.

Features:

- Create organisation.
- Create workspace.
- Invite members.
- Accept invitations.
- Remove members.
- Assign roles.
- Manage team permissions.
- Organisation settings.
- Workspace settings.

Roles:

- Owner.
- Administrator.
- Designer.
- Member.
- Viewer.

Suggested endpoints:

```text
POST   /organisations
GET    /organisations
GET    /organisations/:id
PATCH  /organisations/:id
POST   /organisations/:id/invitations
GET    /organisations/:id/members
PATCH  /organisations/:id/members/:memberId
DELETE /organisations/:id/members/:memberId

POST   /workspaces
GET    /workspaces
GET    /workspaces/:id
PATCH  /workspaces/:id
```

Database: `workspace_db`

Tables:

```text
organisations
workspaces
memberships
invitations
role_bindings
workspace_settings
```

## 6.3 Project Service

**Responsibility:** Organising user work.

Features:

- Create projects.
- Rename projects.
- Delete projects.
- Create folders.
- Move files between folders.
- Project sharing.
- Project activity references.

Suggested endpoints:

```text
POST   /projects
GET    /projects
GET    /projects/:id
PATCH  /projects/:id
DELETE /projects/:id

POST   /projects/:id/folders
GET    /projects/:id/folders
POST   /projects/:id/shares
DELETE /projects/:id/shares/:shareId
```

Database: `project_db`

Tables:

```text
projects
folders
project_shares
project_settings
```

## 6.4 File Service

**Responsibility:** File lifecycle and storage management.

Features:

- Request upload URL.
- Confirm upload.
- Validate file type.
- Store file metadata.
- Track versions.
- Generate signed download URLs.
- Delete files.
- Manage retention.
- Manage storage quotas.

Suggested endpoints:

```text
POST   /files/upload-session
POST   /files/:id/complete-upload
GET    /files
GET    /files/:id
GET    /files/:id/download
GET    /files/:id/versions
DELETE /files/:id
```

Database: `file_db`

Tables:

```text
files
file_versions
upload_sessions
storage_objects
retention_records
```

Object storage should hold the actual file bytes.

The database should store file metadata and object-storage references.

Use private buckets by default.

## 6.5 Job Orchestration Service

**Responsibility:** Managing long-running operations.

This is a central infrastructure service.

Features:

- Create jobs.
- Track job status.
- Track workflow steps.
- Update progress.
- Cancel jobs.
- Retry failed operations.
- Track processing history.
- Maintain idempotency.
- Coordinate multi-service workflows.

Suggested statuses:

```text
PENDING
QUEUED
PROCESSING
COMPLETED
FAILED
CANCEL_REQUESTED
CANCELLED
```

Suggested endpoints:

```text
POST   /jobs
GET    /jobs
GET    /jobs/:id
GET    /jobs/:id/progress
POST   /jobs/:id/cancel
POST   /jobs/:id/retry
```

Database: `job_db`

Tables:

```text
jobs
job_steps
job_events
workflow_runs
idempotency_records
```

This service coordinates workflows. It does not perform actual PDF, image, video or presentation processing.

## 6.6 Presentation Service

**Responsibility:** Presentation business logic and presentation metadata.

Features:

- Create presentation records.
- Manage presentation versions.
- Manage slide structures.
- Manage company templates.
- Manage brand profiles associated with presentations.
- Request AI generation.
- Request document conversion.
- Request rebranding.
- Manage presentation status.

Suggested endpoints:

```text
POST   /presentations
GET    /presentations
GET    /presentations/:id
PATCH  /presentations/:id
DELETE /presentations/:id

POST   /presentations/generate
POST   /presentations/convert-docx
POST   /presentations/rebrand
POST   /presentations/:id/regenerate-slide
GET    /presentations/:id/preview

POST   /templates
GET    /templates
GET    /templates/:id
PATCH  /templates/:id
DELETE /templates/:id
```

Database: `presentation_db`

Tables:

```text
presentations
slides
template_profiles
template_versions
speaker_notes
presentation_versions
```

The actual presentation processing is performed by a separate Presentation Worker.

## 6.7 Presentation Worker

**Responsibility:** Heavy presentation processing.

Features:

- Extract DOCX content.
- Extract PPTX content.
- Inspect PPTX structures.
- Analyse templates.
- Map content to layouts.
- Generate editable PPTX files.
- Reconstruct slides.
- Generate slide previews.
- Validate exported presentations.

Recommended tools:

- Mammoth.js.
- PptxGenJS.
- JSZip.
- XML parsers.
- LibreOffice.

Workers should run in isolated containers with memory, CPU and execution-time limits.

## 6.8 PDF Service

**Responsibility:** PDF operations and metadata.

Features:

- Request compression.
- Merge PDF files.
- Split PDF files.
- Convert PDF.
- Reorder pages.
- Rotate pages.
- Extract pages.
- Track operation status.

Suggested endpoints:

```text
POST /pdf/compress
POST /pdf/merge
POST /pdf/split
POST /pdf/to-word
POST /pdf/to-images
POST /pdf/images-to-pdf
POST /pdf/rotate
POST /pdf/extract-pages
GET  /pdf/operations/:id
```

Database: `pdf_db`

Tables:

```text
pdf_operations
pdf_operation_options
```

PDF Worker performs the actual processing.

## 6.9 Image Service

**Responsibility:** Image processing requests and metadata.

Features:

- Compression.
- Conversion.
- Resize.
- Crop.
- Background removal.
- Enhancement.
- Batch processing.

Suggested endpoints:

```text
POST /images/compress
POST /images/convert
POST /images/resize
POST /images/crop
POST /images/remove-background
POST /images/enhance
POST /images/batch
GET  /images/operations/:id
```

Database: `image_db`

Tables:

```text
image_operations
image_operation_options
```

Image Worker performs the actual image processing using Sharp and supported AI services.

## 6.10 Video Service

**Responsibility:** Video processing requests and metadata.

Features:

- Compression.
- Conversion.
- Trimming.
- Merging.
- Audio extraction.
- GIF generation.
- Resolution adjustment.
- Frame-rate adjustment.

Suggested endpoints:

```text
POST /videos/compress
POST /videos/convert
POST /videos/trim
POST /videos/merge
POST /videos/extract-audio
POST /videos/to-gif
GET  /videos/operations/:id
```

Database: `video_db`

Tables:

```text
video_operations
video_operation_options
```

Video Worker uses FFmpeg.

Video processing should have separate resource limits because it can consume significant CPU, memory and storage bandwidth.

## 6.11 Design Service

**Responsibility:** AI-assisted creative design and brand management.

Features:

- Create design projects.
- Manage brand profiles.
- Upload brand assets.
- Analyse visual identity.
- Save brand colours.
- Save fonts.
- Generate design briefs.
- Request design generation.
- Track design versions.
- Manage exported assets.

Suggested endpoints:

```text
POST   /designs
GET    /designs
GET    /designs/:id
PATCH  /designs/:id
DELETE /designs/:id

POST   /designs/generate
POST   /designs/:id/edit
POST   /brand-profiles
GET    /brand-profiles
GET    /brand-profiles/:id
PATCH  /brand-profiles/:id
POST   /brand-profiles/:id/assets
```

Database: `design_db`

Tables:

```text
design_projects
design_briefs
design_documents
brand_profiles
brand_assets
design_versions
```

Design Worker handles generation and export processing.

## 6.12 AI Gateway Service

**Responsibility:** Central AI provider integration.

The AI Gateway prevents individual services from implementing separate, inconsistent integrations with every AI provider.

Features:

- Provider adapters.
- Model routing.
- Prompt version management.
- Structured output validation.
- Token usage tracking.
- Cost tracking.
- Retry policies.
- Provider failover.
- Request logging.
- Safety and content validation.

Suggested endpoints:

```text
POST /ai/generate
POST /ai/analyse-document
POST /ai/create-slide-outline
POST /ai/analyse-brand
POST /ai/create-design-brief
GET  /ai/usage
```

Database: `ai_db`

Tables:

```text
ai_requests
model_routes
prompt_versions
provider_usage
```

AI provider credentials must remain on the backend.

The AI Gateway should not own all presentation or design business logic. It provides AI capabilities to the domain services.

## 6.13 Billing and Usage Service

**Responsibility:** Monetisation and consumption management.

Features:

- Subscription plans.
- Subscription management.
- Payment records.
- Invoices.
- Usage tracking.
- AI credit reservations.
- Credit deductions.
- Storage limits.
- Processing quotas.
- Billing history.

Suggested plans:

- Free.
- Pro.
- Business.
- Enterprise.

Suggested endpoints:

```text
GET  /billing/plans
POST /billing/checkout
GET  /billing/subscription
POST /billing/subscription/cancel
GET  /billing/invoices
GET  /usage
GET  /usage/credits
```

Database: `billing_db`

Tables:

```text
plans
subscriptions
invoices
payment_records
usage_ledger
credit_reservations
```

Billing must use a ledger-based model for credit accounting.

Do not rely on a simple mutable credit balance as the only record of financial activity.

Credit reservation should occur before expensive AI operations. Successful operations capture the reservation; failed operations release or reverse it according to the billing policy.

## 6.14 Notification Service

**Responsibility:** User notifications.

Features:

- Email notifications.
- In-app notifications.
- Processing completion messages.
- Failed job notifications.
- Subscription reminders.
- Security alerts.
- Organisation invitations.

Database: `notification_db`

Tables:

```text
notification_preferences
notification_deliveries
notifications
```

## 6.15 Audit Service

**Responsibility:** Security and administrative activity tracking.

Features:

- Login activity.
- Account changes.
- Organisation changes.
- Permission changes.
- File deletion.
- Template changes.
- Billing administration.
- Security-sensitive actions.

Database: `audit_db`

Tables:

```text
audit_events
```

Audit records should be append-only from the application perspective and protected against unauthorised alteration.

---

# 7. Database Architecture

## 7.1 Database-per-Service Model

Eluntra will use PostgreSQL as its primary relational database technology.

Each service owns its database.

```text
PostgreSQL Cluster
|
+-- identity_db
+-- workspace_db
+-- project_db
+-- file_db
+-- job_db
+-- presentation_db
+-- pdf_db
+-- image_db
+-- video_db
+-- design_db
+-- ai_db
+-- billing_db
+-- notification_db
+-- audit_db
```

During early development, these databases may exist on one managed PostgreSQL cluster to reduce infrastructure costs.

However:

- Each service has separate database credentials.
- Each service owns its migrations.
- Each service owns its schema.
- Each service controls its backup and retention requirements.
- No service may query another service's tables.
- No cross-service foreign keys should exist.

A shared PostgreSQL cluster does not mean a shared application database.

## 7.2 Database Ownership

| Service | Database |
|---|---|
| Identity | identity_db |
| Workspace | workspace_db |
| Project | project_db |
| File | file_db |
| Job Orchestration | job_db |
| Presentation | presentation_db |
| PDF | pdf_db |
| Image | image_db |
| Video | video_db |
| Design | design_db |
| AI Gateway | ai_db |
| Billing | billing_db |
| Notification | notification_db |
| Audit | audit_db |

## 7.3 Cross-Service References

Services can store identifiers belonging to other services.

For example, Presentation Service may store:

```text
owner_user_id
workspace_id
source_file_id
output_file_id
```

These are opaque external identifiers.

They are not database foreign keys.

When additional information is required, the service calls the appropriate owning service or consumes a synchronised event.

## 7.4 Cross-Service Data Access

Do not implement this:

```text
Presentation Service
       |
       v
SELECT * FROM file_db.files
```

Instead:

```text
Presentation Service
       |
       v
File Service API
       |
       v
File Service Database
```

For information that changes infrequently, services may maintain local read models using published events.

---

# 8. Event-Driven Communication

## 8.1 Message Broker

Use one primary durable messaging platform:

- RabbitMQ, or
- NATS JetStream.

Select one for the initial production architecture and standardise event handling across services.

RabbitMQ is a suitable choice for routing, queues, acknowledgements and dead-letter handling.

NATS JetStream is an alternative for durable streams and event-oriented messaging.

Do not use Redis as the sole durable inter-service event backbone.

BullMQ may be used for service-local job queues if justified, but it should not replace the primary cross-service messaging architecture.

## 8.2 Event Examples

```text
user.registered
workspace.created
file.uploaded
file.deleted

presentation.generation.requested
presentation.generated
presentation.failed

pdf.processing.requested
pdf.processing.completed

image.processing.requested
image.processing.completed

video.processing.requested
video.processing.completed

design.generation.requested
design.generation.completed

job.progress.updated
job.completed
job.failed

usage.recorded
notification.requested
```

## 8.3 Standard Event Envelope

All events should follow a consistent structure.

```json
{
  "id": "event_uuid",
  "type": "presentation.generation.requested",
  "version": 1,
  "occurredAt": "2026-11-30T10:00:00Z",
  "producer": "presentation-service",
  "correlationId": "correlation_uuid",
  "causationId": "previous_event_uuid",
  "tenantId": "workspace_uuid",
  "payload": {
    "presentationId": "presentation_uuid",
    "sourceFileId": "file_uuid",
    "templateId": "template_uuid"
  }
}
```

Do not include file contents, passwords, API keys or sensitive credentials inside events.

Events should reference stored resources by identifier.

## 8.4 Transactional Outbox

To prevent a database transaction succeeding while its event publication fails, use the transactional outbox pattern.

The service:

1. Saves the business record.
2. Saves the corresponding outbox event in the same database transaction.
3. A background publisher reads unpublished events.
4. The publisher sends the event to the broker.
5. The event is marked as published.

## 8.5 Idempotent Consumers

A consumer must safely handle duplicate event delivery.

Store processed event identifiers and ensure repeated delivery does not create duplicate jobs, duplicate charges or duplicate outputs.

## 8.6 Retry and Dead-Letter Strategy

Use:

- Bounded retries.
- Exponential backoff.
- Dead-letter queues.
- Processing timeouts.
- Circuit breakers.
- Failure alerts.
- Manual retry for supported failed jobs.

---

# 9. API Gateway Architecture

The API Gateway is the public backend entry point.

Technology: NestJS.

Responsibilities:

- Request routing.
- Authentication.
- Session validation.
- Coarse rate limiting.
- Request validation.
- Correlation ID creation.
- API versioning.
- Response normalisation.
- Public API documentation.

The Gateway must not become the place where all business logic lives.

The owning microservice remains responsible for resource-level authorisation.

## 9.1 Public API Routes

```text
/api/v1/auth
/api/v1/users

/api/v1/organisations
/api/v1/workspaces
/api/v1/members

/api/v1/projects

/api/v1/files

/api/v1/jobs

/api/v1/presentations
/api/v1/templates

/api/v1/pdf

/api/v1/images

/api/v1/videos

/api/v1/designs
/api/v1/brand-profiles

/api/v1/ai

/api/v1/billing
/api/v1/usage

/api/v1/notifications

/api/v1/audit
```

## 9.2 Route Ownership

| Public route | Owning service |
|---|---|
| /auth | Identity |
| /users | Identity |
| /organisations | Workspace |
| /workspaces | Workspace |
| /members | Workspace |
| /projects | Project |
| /files | File |
| /jobs | Job Orchestration |
| /presentations | Presentation |
| /templates | Presentation |
| /pdf | PDF |
| /images | Image |
| /videos | Video |
| /designs | Design |
| /brand-profiles | Design |
| /ai | AI Gateway |
| /billing | Billing |
| /usage | Billing |
| /notifications | Notification |
| /audit | Audit |

The Gateway must attach trusted identity and tenant context after validating the user's session or token.

Never trust client-supplied `userId`, `workspaceId` or `role` values without verification.

---

# 10. Authentication and Authorisation

## 10.1 Authentication

Possible implementation:

- Auth.js or Better Auth for the Next.js application.
- Identity Service as the owner of account identity and sessions.
- Secure HTTP-only cookies for browser sessions.
- Short-lived internal service credentials.
- OAuth providers where required.

Choose a single coherent session and token strategy rather than mixing several independent authentication systems.

## 10.2 Authorisation

Use role-based access control with resource-level checks.

Example:

```text
OWNER
ADMIN
DESIGNER
MEMBER
VIEWER
```

Example permissions:

| Action | Owner | Admin | Designer | Member | Viewer |
|---|---|---|---|---|---|
| Manage organisation | Yes | Limited | No | No | No |
| Invite members | Yes | Yes | No | No | No |
| Manage templates | Yes | Yes | Yes | No | No |
| Generate presentations | Yes | Yes | Yes | Yes | No |
| View shared files | Yes | Yes | Yes | Yes | Yes |
| Delete organisation | Yes | No | No | No | No |

The exact permission matrix should be configurable.

Every service must verify that a user can access the requested resource.

---

# 11. File Storage Architecture

Use private S3-compatible object storage or Cloudflare R2.

Suggested logical storage layout:

```text
eluntra-storage/
|
+-- originals/
|   +-- documents/
|   +-- presentations/
|   +-- images/
|   +-- videos/
|
+-- processed/
|   +-- pdf/
|   +-- images/
|   +-- videos/
|   +-- presentations/
|
+-- previews/
|   +-- slides/
|   +-- documents/
|   +-- designs/
|
+-- brand-assets/
|
+-- temporary/
```

This is a logical layout, not a requirement to expose separate public buckets.

## 11.1 Upload Workflow

1. Frontend requests an upload session.
2. File Service checks authentication and storage limits.
3. File Service creates an upload record.
4. File Service returns a short-lived signed upload URL.
5. Browser uploads directly to object storage.
6. File Service confirms the upload.
7. File Service validates the object and file signature.
8. File Service records metadata.
9. File Service publishes `file.uploaded`.

## 11.2 Security

- Private object storage.
- Short-lived signed URLs.
- File size limits.
- MIME and signature validation.
- Malware scanning.
- Safe filename handling.
- Retention policies.
- Encryption at rest.
- Encryption in transit.
- Tenant-level access checks.

Temporary files should be automatically cleaned up according to a retention policy.

---

# 12. Redis Architecture

Redis is used for:

- Frequently accessed cache data.
- Rate limiting.
- Temporary workflow state.
- Distributed locks where necessary.
- Short-lived verification data.
- Session caching where appropriate.
- Temporary coordination.

Redis must not be the only durable record of a job or financial transaction.

Critical workflow state belongs in the owning service's persistent database.

---

# 13. Detailed DOCX-to-PPTX Workflow

This is one of Eluntra's most important workflows.

```text
USER
 |
 v
NEXT.JS FRONTEND
 |
 v
API GATEWAY
 |
 v
FILE SERVICE
 |
 v
PRIVATE OBJECT STORAGE
 |
 v
FILE.UPLOADED EVENT
 |
 v
PRESENTATION SERVICE
 |
 v
JOB ORCHESTRATION
 |
 v
PRESENTATION WORKER
 |
 +---- Extract DOCX
 |
 +---- Retrieve company template profile
 |
 +---- Request AI document analysis
 |          |
 |          v
 |      AI GATEWAY
 |
 +---- Generate slide outline
 |
 +---- Map content to template layouts
 |
 +---- Generate editable PPTX
 |
 +---- Render previews
 |
 +---- Validate output
 |
 v
FILE SERVICE
 |
 v
STORE GENERATED PPTX
 |
 v
PRESENTATION.GENERATED EVENT
 |
 +---- JOB ORCHESTRATION
 |
 +---- BILLING SERVICE
 |
 +---- NOTIFICATION SERVICE
 |
 v
FRONTEND
 |
 v
DOWNLOAD PRESENTATION
```

## 13.1 Processing Details

### Step 1: Upload

The user uploads a DOCX document.

The File Service stores the original file and publishes an upload event.

### Step 2: Request Generation

The user selects:

- Desired slide count.
- Audience.
- Purpose.
- Tone.
- Level of detail.
- Company template.
- Speaker notes preference.

Presentation Service creates the presentation record.

### Step 3: Extraction

Presentation Worker extracts:

- Headings.
- Paragraphs.
- Tables.
- Images.
- Lists.
- Document structure.

### Step 4: AI Understanding

The AI Gateway receives structured document content and returns a validated slide plan.

The plan should include:

- Slide title.
- Key message.
- Supporting content.
- Suggested layout.
- Suggested visual.
- Speaker notes.

### Step 5: Template Mapping

The worker loads the selected company template profile and maps each slide to an appropriate layout.

### Step 6: PPTX Generation

The worker creates the output presentation.

Where template fidelity is required, manipulate the relevant OOXML package components rather than treating the template as a flat background image.

### Step 7: Validation

Render the presentation and inspect:

- Text overflow.
- Missing images.
- Font substitution.
- Broken relationships.
- Layout inconsistencies.
- Slide rendering errors.

### Step 8: Storage

The completed PPTX and preview files are stored using the File Service.

### Step 9: Completion

The Presentation Service publishes a completion event.

Billing records usage and Notification informs the user.

### Step 10: Download

The frontend retrieves the presentation status and requests a signed download URL.

---

# 14. Job Processing Architecture

All long-running operations must use background processing.

Examples:

- PDF compression.
- Video conversion.
- Image enhancement.
- Presentation generation.
- OCR.
- AI design generation.

## 14.1 Job Lifecycle

```text
PENDING
   |
   v
QUEUED
   |
   v
PROCESSING
   |
   +------> COMPLETED
   |
   +------> FAILED
   |
   +------> CANCEL_REQUESTED
                 |
                 v
              CANCELLED
```

## 14.2 Job Progress

The frontend should be able to display:

```text
Job: Presentation Generation

Status: Processing

Progress: 65%

Current Step:
Applying Company Template

Steps:
[Completed] Document Uploaded
[Completed] Document Extracted
[Completed] AI Analysis
[Processing] Applying Template
[Pending] Rendering Slides
[Pending] Final Validation
[Pending] Export
```

Progress should be based on actual workflow milestones rather than invented percentages.

## 14.3 Progress Delivery

Use Server-Sent Events or WebSockets for real-time updates.

The frontend may also poll the Job Service as a fallback.

---

# 15. AI Gateway Architecture

The AI Gateway provides a standard interface to multiple AI providers.

```text
PRESENTATION SERVICE
        |
        v
    AI GATEWAY
        |
        +---- Provider Router
        |
        +---- Prompt Manager
        |
        +---- Model Selection
        |
        +---- Output Validator
        |
        +---- Usage Tracker
        |
        +---- Cost Calculator
        |
        +---- Retry Handler
        |
        v
 AI PROVIDERS
   |       |
   v       v
 OPENAI  GEMINI
```

## 15.1 Model Routing

Different tasks may require different models.

Examples:

| Task | Model Selection |
|---|---|
| Simple document summary | Cost-efficient model |
| Complex document analysis | Higher-capability model |
| Slide outline | Structured-output capable model |
| Brand analysis | Model supporting relevant image inputs |
| Design generation | Suitable image-generation provider |

The routing policy should be configurable.

## 15.2 Prompt Versioning

Store prompt versions rather than hardcoding every prompt throughout the platform.

This allows:

- Prompt improvement.
- Rollbacks.
- A/B testing.
- Evaluation.
- Reproducibility.

## 15.3 Structured Outputs

AI responses should be validated against schemas.

Never assume that an AI response is valid JSON simply because JSON was requested.

## 15.4 Cost Management

Track:

- Provider.
- Model.
- Input tokens.
- Output tokens.
- Request type.
- User or workspace.
- Estimated cost.
- Actual provider-reported cost where available.

---

# 16. Billing and Usage Architecture

Eluntra will support subscription plans and consumption-based billing.

## 16.1 Usage Categories

- AI credits.
- Presentation generation.
- Design generation.
- File storage.
- Video processing.
- PDF processing.
- Image processing.
- Team seats.
- API requests.

## 16.2 Credit Reservation Workflow

```text
USER REQUEST
    |
    v
BILLING SERVICE
    |
    v
CHECK PLAN AND BALANCE
    |
    v
RESERVE CREDITS
    |
    v
START PROCESSING
    |
    +---- SUCCESS
    |       |
    |       v
    |   CAPTURE USAGE
    |
    +---- FAILURE
            |
            v
      RELEASE RESERVATION
```

Use idempotency keys to prevent duplicate charges.

For asynchronous processing, define exactly when credits are reserved, captured and released.

Traditional deterministic operations may use quota accounting rather than AI credits.

---

# 17. Service-to-Service Security

Internal services must not assume that a request is trusted merely because it originates inside the network.

Requirements:

- Private service networking.
- TLS for service communication.
- Service identity.
- Short-lived credentials.
- Secret management.
- Request authentication.
- Least-privilege access.
- Network policies.
- Audit logs.

For sensitive operations, use explicit service-to-service authentication.

Never pass user passwords or provider secrets in internal events.

---

# 18. Repository Structure

A monorepo is recommended initially for shared development and contract management.

However, every service must still build and deploy independently.

Suggested structure:

```text
eluntra/
|
+-- apps/
|   |
|   +-- web/
|   |
|   +-- api-gateway/
|   |
|   +-- services/
|       |
|       +-- identity-service/
|       +-- workspace-service/
|       +-- project-service/
|       +-- file-service/
|       +-- job-service/
|       +-- presentation-service/
|       +-- pdf-service/
|       +-- image-service/
|       +-- video-service/
|       +-- design-service/
|       +-- ai-gateway-service/
|       +-- billing-service/
|       +-- notification-service/
|       +-- audit-service/
|
+-- workers/
|   |
|   +-- presentation-worker/
|   +-- pdf-worker/
|   +-- image-worker/
|   +-- video-worker/
|   +-- design-worker/
|
+-- packages/
|   |
|   +-- contracts/
|   +-- event-schemas/
|   +-- api-client/
|   +-- logger/
|   +-- observability/
|   +-- configuration/
|   +-- validation/
|   +-- testing/
|
+-- infrastructure/
|   |
|   +-- docker/
|   +-- kubernetes/
|   +-- terraform/
|   +-- monitoring/
|   +-- messaging/
|   +-- database/
|
+-- docs/
|   |
|   +-- architecture/
|   +-- api/
|   +-- events/
|   +-- security/
|   +-- deployment/
|
+-- .github/
|   |
|   +-- workflows/
|
+-- package.json
+-- pnpm-workspace.yaml
+-- turbo.json
+-- README.md
```

The repository may use pnpm workspaces and Turborepo.

Shared packages should contain reusable infrastructure and contracts, not shared business databases or tightly coupled domain logic.

A shared package release must not force every service to deploy simultaneously.

---

# 19. Standard Microservice Structure

Each NestJS service should follow a consistent structure.

Example:

```text
presentation-service/
|
+-- src/
|   |
|   +-- main.ts
|   |
|   +-- config/
|   |
|   +-- modules/
|   |   |
|   |   +-- presentations/
|   |   |   +-- presentations.module.ts
|   |   |   +-- presentations.controller.ts
|   |   |   +-- presentations.service.ts
|   |   |   +-- dto/
|   |   |   +-- entities/
|   |   |
|   |   +-- templates/
|   |   |
|   +-- messaging/
|   |
|   +-- database/
|   |
|   +-- common/
|   |
|   +-- health/
|   |
|   +-- observability/
|
+-- prisma/
|   +-- schema.prisma
|   +-- migrations/
|
+-- test/
|
+-- Dockerfile
+-- package.json
+-- tsconfig.json
+-- .env.example
```

This is a service-internal structure. It does not replace independent service boundaries.

---

# 20. Deployment Architecture

## 20.1 Development Environment

Use Docker Compose to run the development environment.

Example infrastructure:

```text
Docker Compose
|
+-- API Gateway
+-- Identity Service
+-- Workspace Service
+-- Project Service
+-- File Service
+-- Job Service
+-- Presentation Service
+-- PDF Service
+-- Image Service
+-- Video Service
+-- Design Service
+-- AI Gateway
+-- Billing Service
+-- Notification Service
+-- Audit Service
|
+-- PostgreSQL
+-- Redis
+-- RabbitMQ
+-- Object Storage Emulator
```

Workers may run as separate containers.

## 20.2 Production Environment

Production should use independently deployable containers.

A possible topology:

```text
                  INTERNET
                     |
                     v
               CDN / WAF
                     |
                     v
              LOAD BALANCER
                     |
                     v
                API GATEWAY
                     |
          +----------+----------+
          |                     |
          v                     v
     CORE SERVICES        DOMAIN SERVICES
          |                     |
          +----------+----------+
                     |
                     v
               EVENT BROKER
                     |
          +----------+----------+
          |          |          |
          v          v          v
     PDF WORKERS IMAGE WORKERS VIDEO WORKERS
          |
          v
     PRESENTATION / DESIGN WORKERS

          DATABASES
          OBJECT STORAGE
          REDIS
          OBSERVABILITY
```

## 20.3 Deployment Options

Possible infrastructure providers include:

- AWS.
- Google Cloud.
- Azure.
- DigitalOcean.
- Hetzner.
- Other suitable cloud infrastructure providers.

Start with managed databases and object storage where practical.

Kubernetes is an option when service count, traffic and operational maturity justify it. It is not a requirement for the first production release.

A simpler container platform may be more economical initially.

## 20.4 Operating System

Linux containers are recommended for production processing workers, especially FFmpeg and LibreOffice.

A single Windows Server can be useful for development or a small proof of concept, but it is not the preferred long-term environment for running the entire distributed production platform.

---

# 21. Environment Configuration

Each service must have its own environment configuration.

Example:

```env
NODE_ENV=production
PORT=3000

DATABASE_URL=

REDIS_URL=

MESSAGE_BROKER_URL=

INTERNAL_SERVICE_SECRET=

OBJECT_STORAGE_ENDPOINT=
OBJECT_STORAGE_BUCKET=
OBJECT_STORAGE_ACCESS_KEY=
OBJECT_STORAGE_SECRET_KEY=

OTEL_EXPORTER_OTLP_ENDPOINT=

SENTRY_DSN=
```

AI Gateway:

```env
OPENAI_API_KEY=
GEMINI_API_KEY=
OPENROUTER_API_KEY=
```

Billing:

```env
PAYMENT_PROVIDER_SECRET=
PAYMENT_WEBHOOK_SECRET=
```

Never commit real secrets to Git.

Use a secure secret manager in production.

---

# 22. Observability and Monitoring

A distributed system requires centralised observability.

## 22.1 Logging

Every service should produce structured logs.

Include:

- Timestamp.
- Service name.
- Environment.
- Log level.
- Request ID.
- Correlation ID.
- Trace ID.
- User or tenant reference where appropriate.
- Error details.

Avoid logging passwords, authentication tokens, document contents or sensitive personal information.

## 22.2 Metrics

Monitor:

- API response times.
- Request volume.
- Error rate.
- Worker queue depth.
- Job processing duration.
- Failed jobs.
- Database connections.
- CPU usage.
- Memory usage.
- Storage consumption.
- AI provider cost.
- Credit consumption.

## 22.3 Distributed Tracing

Use OpenTelemetry-compatible tracing.

A single request should be traceable across:

```text
API Gateway
    |
Presentation Service
    |
Job Orchestration
    |
Message Broker
    |
Presentation Worker
    |
AI Gateway
    |
File Service
```

Recommended tooling:

- OpenTelemetry.
- Prometheus.
- Grafana.
- Sentry.
- Centralised log aggregation.

---

# 23. Reliability and Fault Tolerance

The architecture must account for partial failures.

Examples:

- AI provider unavailable.
- Worker crashes.
- Database temporarily unavailable.
- Object storage timeout.
- Duplicate events.
- Message broker outage.
- User cancels a job.
- Payment provider webhook arrives twice.

Recommended protections:

1. Retries with exponential backoff.
2. Circuit breakers.
3. Idempotent operations.
4. Transactional outbox.
5. Dead-letter queues.
6. Health checks.
7. Graceful shutdown.
8. Request timeouts.
9. Workflow compensation.
10. Database backups.
11. Object-storage recovery procedures.

## 23.1 Saga Workflows

A multi-service business operation should be coordinated through a workflow or saga.

Example:

Presentation generation:

1. Reserve credits.
2. Create presentation job.
3. Process document.
4. Generate PPTX.
5. Store output.
6. Capture usage.
7. Notify user.

If generation fails after reservation, release the reserved credits.

If a later step fails after a file has been generated, define whether the file is retained, deleted or marked as an incomplete artifact.

Do not use distributed database transactions across services.

---

# 24. Multi-Tenancy Architecture

Eluntra must support individual users and organisation workspaces.

Every tenant-owned resource should have a verified tenant context.

Examples:

- Workspace.
- Project.
- File.
- Presentation.
- Design.
- Template.
- Usage record.

The system must prevent one organisation from accessing another organisation's data.

Implement:

- Workspace membership checks.
- Resource-level authorisation.
- Tenant-aware queries.
- Storage access restrictions.
- Tenant-aware job ownership.
- Audit events.
- Tenant-specific quotas.

Do not rely solely on hiding resources in the frontend.

---

# 25. Security Architecture

Security controls include:

## Application Security

- Input validation.
- Output encoding.
- CSRF protection where applicable.
- Secure session cookies.
- Rate limiting.
- API authentication.
- Authorisation checks.
- Secure password hashing.
- Dependency scanning.
- Security headers.

## File Security

- File-signature validation.
- Malware scanning.
- File-size limits.
- Private storage.
- Signed URLs.
- Temporary-file cleanup.
- Archive extraction limits.
- Protection against path traversal.
- Protection against malicious document content.

## Worker Security

Workers must run with restricted permissions.

Do not execute uploaded files as trusted programs.

Run document renderers and media processors in isolated containers with resource and execution limits.

## Data Security

- TLS in transit.
- Encryption at rest.
- Secret management.
- Database access controls.
- Backup encryption.
- Retention policies.
- Account deletion workflows.

---

# 26. API Versioning and Documentation

Public APIs should use versioned paths.

Example:

```text
/api/v1/files
/api/v1/presentations
/api/v1/pdf
```

Use OpenAPI/Swagger for REST API documentation.

Each service should publish its own API specification.

The API Gateway may expose a consolidated developer-facing API reference.

Event schemas should also be versioned and documented.

Avoid breaking event changes without a migration strategy.

---

# 27. Testing Strategy

## 27.1 Unit Tests

Test individual functions, services and domain rules.

## 27.2 Integration Tests

Test:

- Database operations.
- Broker publication.
- Event consumption.
- Object-storage interactions.
- AI provider adapters.

## 27.3 Contract Tests

Verify that service APIs and event contracts remain compatible.

## 27.4 End-to-End Tests

Test complete workflows.

Examples:

- User registration.
- Organisation invitation.
- File upload.
- PDF compression.
- DOCX to PPTX conversion.
- AI presentation generation.
- Subscription upgrade.
- Credit reservation and release.

## 27.5 Processing Quality Tests

For presentation and media processing, test the actual output.

For presentations, inspect rendered slides rather than relying only on successful file generation.

For media, validate the output format, dimensions, duration and expected properties.

---

# 28. CI/CD Architecture

Every microservice must have an independent build and deployment pipeline.

Example:

```text
GIT PUSH
   |
   v
CODE QUALITY CHECKS
   |
   v
UNIT TESTS
   |
   v
INTEGRATION TESTS
   |
   v
BUILD SERVICE IMAGE
   |
   v
SECURITY SCAN
   |
   v
PUBLISH CONTAINER IMAGE
   |
   v
DEPLOY SERVICE
   |
   v
HEALTH CHECK
   |
   v
DEPLOYMENT COMPLETE
```

The monorepo may share workflow definitions, but changes should trigger only the affected service pipelines and required dependencies.

Database migrations should be backward-compatible where possible.

---

# 29. Scaling Strategy

Different services require different scaling policies.

| Service | Scaling Strategy |
|---|---|
| API Gateway | Horizontal |
| Identity | Horizontal |
| Workspace | Horizontal |
| Project | Horizontal |
| File | Horizontal |
| Job Orchestration | Horizontal |
| Presentation API | Horizontal |
| Presentation Worker | CPU and queue based |
| PDF Worker | CPU and queue based |
| Image Worker | CPU and queue based |
| Video Worker | CPU, memory and queue based |
| Design Worker | Queue and provider capacity based |
| AI Gateway | Provider quota and request based |
| Billing | Horizontal with strong consistency controls |
| Notification | Queue based |
| Audit | Queue and storage based |

Do not scale every service identically.

Video processing may require different machine resources from authentication.

Workers should use separate concurrency limits for each job type.

---

# 30. Backup and Disaster Recovery

Define backup and recovery policies for:

- PostgreSQL databases.
- Object storage.
- Message broker configuration and durable data.
- Service configuration.
- Encryption keys and secrets.
- Event schemas and deployment artifacts.

Requirements:

- Automated database backups.
- Point-in-time recovery where supported.
- Object versioning where appropriate.
- Recovery testing.
- Documented restoration procedures.
- Defined recovery time objective (RTO).
- Defined recovery point objective (RPO).

The exact RTO and RPO targets should be selected according to business criticality and infrastructure budget.

---

# 31. Suggested Implementation Roadmap

The architecture should be implemented incrementally.

Do not attempt to build every service and feature simultaneously.

## Phase 1: Foundation

Build:

- Next.js frontend.
- API Gateway.
- Identity Service.
- Workspace Service.
- Project Service.
- File Service.
- Job Orchestration Service.
- PostgreSQL.
- Redis.
- RabbitMQ or NATS.
- Object storage.
- Shared observability.

Deliverable: Secure user accounts, organisation workspaces, file uploads and background job tracking.

## Phase 2: Document Productivity

Build:

- PDF Service.
- PDF Worker.
- Image Service.
- Image Worker.
- Word-to-PDF and PDF-to-Word workflows.
- Merge and compression.
- Image conversion.

Deliverable: Working document and image utilities.

## Phase 3: Eluntra Present

Build:

- Presentation Service.
- Presentation Worker.
- Template upload.
- Template analysis.
- DOCX extraction.
- AI Gateway.
- Slide outline generation.
- PPTX generation.
- Preview and export.
- Presentation validation.

Deliverable: Flagship document-to-presentation workflow.

## Phase 4: AI Design

Build:

- Design Service.
- Design Worker.
- Brand profiles.
- Brand asset management.
- Conversational design.
- AI design generation.
- Export management.

Deliverable: AI-powered branded creative workspace.

## Phase 5: Video Processing

Build:

- Video Service.
- FFmpeg Worker.
- Video compression.
- Conversion.
- Trimming.
- Audio extraction.
- GIF generation.

Deliverable: Video utility suite.

## Phase 6: Monetisation

Build:

- Billing Service.
- Subscription plans.
- Payment integration.
- Usage ledger.
- Credit reservations.
- Quota enforcement.
- Invoices.
- Subscription management.

Deliverable: Production-ready subscription and usage billing.

## Phase 7: Enterprise Readiness

Build:

- Organisation administration.
- Advanced RBAC.
- Audit Service.
- Enterprise retention policies.
- Team collaboration.
- API access.
- Advanced monitoring.
- Disaster recovery.
- Security hardening.

Deliverable: Enterprise-ready SaaS platform.

---

# 32. Production Readiness Checklist

## Architecture

- [ ] Each microservice has a separate deployable application.
- [ ] Each service owns its database.
- [ ] Internal communication uses documented APIs and events.
- [ ] Event schemas are versioned.
- [ ] No cross-service database access exists.
- [ ] Long-running processing is asynchronous.

## Security

- [ ] Authentication is implemented.
- [ ] Resource-level authorisation is implemented.
- [ ] Tenant isolation is tested.
- [ ] Secrets are managed securely.
- [ ] Object storage is private.
- [ ] Upload validation is implemented.
- [ ] Worker isolation is implemented.
- [ ] Audit events are recorded.

## Processing

- [ ] Job status is persisted.
- [ ] Progress updates are available.
- [ ] Jobs support safe retries.
- [ ] Idempotency is implemented.
- [ ] Failed jobs can be investigated.
- [ ] Temporary files are cleaned up.
- [ ] Worker resource limits are configured.

## Billing

- [ ] Plans are defined.
- [ ] Usage is tracked.
- [ ] Credit reservations are implemented.
- [ ] Duplicate payment events are handled.
- [ ] Failed operations have defined billing compensation.
- [ ] Quotas are enforced.

## Operations

- [ ] CI/CD is configured.
- [ ] Health checks are available.
- [ ] Logs are centralised.
- [ ] Metrics are collected.
- [ ] Distributed tracing is configured.
- [ ] Database backups are automated.
- [ ] Recovery procedures are tested.
- [ ] Service alerts are configured.

---

# 33. Final Architecture Decisions

The following decisions define the target architecture.

| Area | Decision |
|---|---|
| Product | Eluntra AI Productivity & Creative Suite |
| Frontend | Next.js + TypeScript |
| Backend | NestJS microservices |
| API entry point | NestJS API Gateway / BFF |
| Database | PostgreSQL |
| Database model | Database per service |
| ORM | Prisma |
| Messaging | RabbitMQ or NATS JetStream |
| Cache | Redis |
| Storage | S3-compatible object storage / Cloudflare R2 |
| AI | OpenAI and Gemini through AI Gateway |
| PDF processing | PDF utilities and isolated workers |
| Image processing | Sharp |
| Video processing | FFmpeg |
| Presentation generation | PptxGenJS and OOXML manipulation |
| Rendering | Isolated LibreOffice workers |
| Containers | Docker |
| Orchestration | Container platform; Kubernetes when justified |
| Monitoring | OpenTelemetry, Prometheus, Grafana |
| Error tracking | Sentry or equivalent |
| API documentation | OpenAPI / Swagger |
| Repository | pnpm monorepo with independent service pipelines |

---

# 34. Important Architectural Rules

These rules should be followed throughout development.

1. Do not turn the entire backend into one NestJS application and call its modules microservices.
2. Do not allow one service to query another service's database.
3. Do not store uploaded document binaries directly in PostgreSQL.
4. Do not use Redis as the only persistent job store.
5. Do not expose AI provider credentials to the browser.
6. Do not process large videos or presentations inside ordinary HTTP request handlers.
7. Do not allow one failed worker to crash unrelated services.
8. Do not charge users twice when an event is delivered more than once.
9. Do not trust tenant IDs or roles supplied by the browser.
10. Do not promise complete PowerPoint template fidelity without validating the generated output.
11. Do not deploy every service as one inseparable release.
12. Do not introduce additional microservices without a clear business or operational reason.

---

# 35. Final System Vision

Eluntra is intended to operate as a unified platform built from independently deployable business capabilities.

A user should experience one application, one account, one workspace and one consistent interface.

Behind that experience, separate services will manage identity, organisations, files, projects, presentations, documents, images, video, AI, design, billing and notifications.

The architecture provides the foundation for expanding Eluntra without requiring the entire platform to be rewritten whenever a new capability is introduced.

The most important architectural objective is to preserve clear service boundaries while delivering a seamless user experience.

**Eluntra — One universe. Endless possibilities.**