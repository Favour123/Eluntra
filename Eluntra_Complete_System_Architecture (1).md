# Eluntra --- Complete System Architecture

**Document type:** Technical architecture and implementation blueprint\
**Product category:** AI Productivity & Creative Suite\
**Primary differentiator:** AI-powered document-to-presentation
generation and PowerPoint rebranding using an organisation's existing
presentation templates and brand identity.

> **Product promise:** Eluntra brings document, presentation, PDF,
> image, video and AI design workflows into one intelligent workspace.

------------------------------------------------------------------------

## 1. Product vision and scope

Eluntra is a multi-tenant SaaS platform for individuals, professionals,
teams, educational institutions and businesses. Users can upload,
create, convert, edit, organise and export digital content from one
workspace.

The platform combines two kinds of processing:

1.  **Deterministic processing:** PDF merging, compression, splitting,
    image resizing, video conversion and other operations that should
    use dedicated processing libraries rather than an AI model.
2.  **AI-assisted processing:** understanding documents, planning
    presentations, applying brand rules, generating design concepts,
    rewriting content and routing natural-language requests to the
    correct tool.

AI should improve the workflow, not become a dependency for every
operation. Ordinary file-processing features should continue to work
when an AI provider is unavailable.

### 1.1 Core product modules

  -----------------------------------------------------------------------
  Module                              Main responsibilities
  ----------------------------------- -----------------------------------
  Eluntra Present                     DOCX-to-PPTX, AI presentations,
                                      template-aware generation, PPTX
                                      rebranding

  Eluntra PDF                         Compress, merge, split, convert,
                                      reorder, rotate, protect and
                                      extract PDF pages

  Eluntra Image                       Compress, resize, crop, convert,
                                      rotate, optimise and image-to-PDF

  Eluntra Video                       Compress, convert, trim, merge,
                                      resize, extract audio and create
                                      GIFs

  Eluntra Design                      Brand-aware flyers, social
                                      graphics, covers, marketing assets
                                      and visual concepts

  Eluntra AI                          Natural-language assistant that
                                      understands requests and routes
                                      work to the right module

  Workspace                           Projects, files, templates, brand
                                      profiles, team members, billing,
                                      usage and activity
  -----------------------------------------------------------------------

### 1.2 Primary differentiator: presentation intelligence

The presentation module should be treated as a flagship product, not
just another file converter.

It should support:

-   Uploading an organisation's PowerPoint template.
-   Analysing its theme, slide masters, layouts, colours, fonts, logos,
    headers, footers and design patterns.
-   Saving a reusable Brand and Presentation Profile.
-   Uploading a DOCX and extracting headings, paragraphs, tables, images
    and document structure.
-   Using AI to understand the source material, identify key messages
    and propose a slide outline.
-   Mapping each slide to a suitable layout from the selected template.
-   Generating an editable PPTX that follows the organisation's visual
    identity.
-   Rebranding an existing PPTX by reconstructing slides with the
    organisation's template, rather than merely replacing the background
    or logo.
-   Previewing and editing generated slides before export.

**Important technical distinction:** A generated PPTX should preserve
editable text, shapes, tables and charts wherever possible. A slide
rendered as one flat image is not equivalent to an editable PowerPoint
slide. Some complex source elements may need to be rasterised or
reconstructed, and the product should communicate those limitations.

------------------------------------------------------------------------

## 2. Architecture principles

1.  **Modular monolith first:** Start with one deployable NestJS backend
    organised into clear domain modules. Split services only when scale,
    team ownership or operational requirements justify it.
2.  **Asynchronous file processing:** Large documents, images and videos
    must be processed by background workers. Do not keep ordinary HTTP
    requests open while FFmpeg or document conversion runs.
3.  **Object storage for binary files:** Store uploads and outputs in
    private object storage. Keep file metadata and ownership in
    PostgreSQL.
4.  **AI provider abstraction:** Route all model calls through a backend
    AI gateway. Never expose provider API keys in the browser.
5.  **Tenant isolation:** Every organisation-owned resource must be
    scoped to its organisation. Every private resource must also be
    checked against the requesting user's permissions.
6.  **Least privilege:** Use signed, short-lived upload/download URLs
    and role-based access control.
7.  **Observable workflows:** Track job state, progress, errors,
    retries, model usage, processing duration and cost.
8.  **Provider independence:** Support more than one AI provider through
    adapters, but do not assume models are interchangeable.
9.  **Reproducibility:** Record the input file version, processing
    options, template version, prompt version and model used for each
    generated artifact.
10. **Safe file handling:** Validate uploads, isolate parsers and
    converters, enforce resource limits and clean temporary files.

------------------------------------------------------------------------

## 3. Recommended technology stack

  --------------------------------------------------------------------------
  Layer                   Recommended technology     Purpose
  ----------------------- -------------------------- -----------------------
  Web frontend            Next.js + TypeScript       Application UI,
                                                     dashboard and editor

  UI styling              Tailwind CSS + shadcn/ui   Consistent component
                                                     system

  Backend API             NestJS + TypeScript        Authentication,
                                                     business logic and APIs

  Database                PostgreSQL                 Users, organisations,
                                                     projects, files, jobs
                                                     and billing

  ORM                     Prisma                     Database access and
                                                     migrations

  Cache / queue           Redis + BullMQ             Background jobs, rate
                                                     limits and short-lived
                                                     cache

  Object storage          S3-compatible storage or   Uploaded files,
                          Cloudflare R2              generated files and
                                                     previews

  Authentication          Auth.js or Better Auth     Sessions, OAuth and
                                                     account authentication

  AI providers            OpenAI and Google Gemini;  Text understanding,
                          optional OpenRouter        planning and generation
                          gateway                    

  Presentation generation PptxGenJS + OOXML tooling  Generate and manipulate
                                                     PPTX files

  DOCX extraction         Mammoth.js and suitable    Extract document
                          OOXML parsing              content and structure

  PDF processing          PDF-lib, Ghostscript and   PDF manipulation and
                          selected specialised tools compression

  Image processing        Sharp                      Image conversion,
                                                     resizing and
                                                     optimisation

  Video processing        FFmpeg                     Video and audio
                                                     operations

  OCR                     Tesseract or a managed OCR Text extraction from
                          service                    scanned documents

  Validation/rendering    LibreOffice in an isolated Render office files for
                          worker                     quality checks

  Monitoring              OpenTelemetry-compatible   Logs, traces, metrics
                          monitoring and error       and alerts
                          tracking                   

  Deployment              Docker                     Reproducible
                                                     application and worker
                                                     environments
  --------------------------------------------------------------------------

### 3.1 AI provider strategy

Use a provider-neutral interface in the backend. Integrate direct
provider APIs first, then optionally add OpenRouter for model discovery,
routing or fallback.

Do not select a model based only on its advertised token price. Evaluate
the complete task cost, output quality, latency, retries and context
requirements.

Suggested model routing:

-   Routine classification and short summaries: economical text model.
-   Long-document understanding and slide planning: capable long-context
    model.
-   Complex template interpretation and presentation review: stronger
    reasoning model where justified.
-   Image generation: dedicated image-generation model or service.
-   PDF compression, merging, image resizing and video conversion: no AI
    call.

Store provider, model, token usage, estimated cost, latency and result
status for every AI request. Pricing changes, so keep model pricing in
configuration or an administrative table rather than scattering
hard-coded prices through the codebase.

------------------------------------------------------------------------

## 4. High-level system architecture

``` mermaid
flowchart TB
    U[User / Organisation Member] --> WEB[Next.js Web Application]
    WEB --> API[NestJS API]
    API --> AUTH[Authentication and RBAC]
    API --> DB[(PostgreSQL)]
    API --> REDIS[(Redis / BullMQ)]
    API --> STORE[(Private Object Storage)]
    API --> AIGW[AI Gateway]

    REDIS --> WORKERS[Background Worker Fleet]
    WORKERS --> PRESENT[Presentation Worker]
    WORKERS --> PDF[PDF Worker]
    WORKERS --> IMAGE[Image Worker]
    WORKERS --> VIDEO[Video Worker]
    WORKERS --> OCR[OCR / Document Extraction]

    PRESENT --> OFFICE[LibreOffice / OOXML Tools]
    PDF --> PDFTOOLS[PDF Toolchain]
    IMAGE --> SHARP[Sharp]
    VIDEO --> FFMPEG[FFmpeg]
    OCR --> OCRTOOLS[OCR Engine]

    AIGW --> OPENAI[OpenAI API]
    AIGW --> GEMINI[Gemini API]
    AIGW --> ROUTER[Optional Model Gateway]

    PRESENT --> STORE
    PDF --> STORE
    IMAGE --> STORE
    VIDEO --> STORE
    WORKERS --> DB
    WORKERS --> REDIS
```

### 4.1 Request lifecycle

1.  The user signs in and selects a workspace.
2.  The frontend requests a short-lived upload URL from the API.
3.  The browser uploads the file directly to private object storage.
4.  The frontend confirms the upload with the API.
5.  The API validates ownership, file metadata, size and permitted type.
6.  The API creates a processing job and places it on the relevant
    BullMQ queue.
7.  A worker claims the job, downloads the input into isolated temporary
    storage and processes it.
8.  The worker stores the output and preview assets in object storage.
9.  The worker updates job status and usage records in PostgreSQL.
10. The frontend receives status updates through polling initially, with
    Server-Sent Events or WebSockets added when needed.
11. The user previews and downloads the output through a short-lived
    signed URL.

------------------------------------------------------------------------

## 5. Suggested monorepo structure

Use a monorepo so frontend, backend, shared types and worker packages
can evolve together.

``` text
eluntra/
├── apps/
│   ├── web/                         # Next.js application
│   │   ├── public/
│   │   └── src/
│   │       ├── app/
│   │       │   ├── (marketing)/
│   │       │   ├── (auth)/
│   │       │   └── (workspace)/
│   │       │       ├── dashboard/
│   │       │       ├── present/
│   │       │       ├── pdf/
│   │       │       ├── image/
│   │       │       ├── video/
│   │       │       ├── design/
│   │       │       ├── ai/
│   │       │       ├── projects/
│   │       │       ├── files/
│   │       │       ├── templates/
│   │       │       ├── team/
│   │       │       ├── billing/
│   │       │       └── settings/
│   │       ├── components/
│   │       ├── features/
│   │       ├── hooks/
│   │       ├── lib/
│   │       ├── services/
│   │       └── types/
│   │
│   ├── api/                          # NestJS HTTP API
│   │   └── src/
│   │       ├── main.ts
│   │       ├── app.module.ts
│   │       ├── common/
│   │       ├── config/
│   │       ├── database/
│   │       ├── auth/
│   │       ├── users/
│   │       ├── organisations/
│   │       ├── workspaces/
│   │       ├── memberships/
│   │       ├── projects/
│   │       ├── files/
│   │       ├── storage/
│   │       ├── jobs/
│   │       ├── usage/
│   │       ├── billing/
│   │       ├── notifications/
│   │       ├── audit/
│   │       ├── ai/
│   │       ├── presentations/
│   │       ├── pdf/
│   │       ├── images/
│   │       ├── videos/
│   │       ├── designs/
│   │       └── admin/
│   │
│   └── worker/                       # BullMQ worker process
│       └── src/
│           ├── main.ts
│           ├── worker.module.ts
│           ├── processors/
│           ├── presentation/
│           ├── pdf/
│           ├── image/
│           ├── video/
│           ├── document/
│           ├── ocr/
│           └── cleanup/
│
├── packages/
│   ├── contracts/                    # Shared API DTOs and schemas
│   ├── types/                        # Shared TypeScript types
│   ├── validation/                   # Shared Zod schemas
│   ├── ui/                           # Shared UI components if needed
│   ├── config/                       # Shared lint/TS configuration
│   └── processing-core/              # Shared processing contracts/utilities
│
├── infrastructure/
│   ├── docker/
│   ├── compose/
│   ├── reverse-proxy/
│   ├── monitoring/
│   └── deployment/
│
├── docs/
│   ├── architecture/
│   ├── api/
│   ├── security/
│   └── operations/
│
├── scripts/
├── .env.example
├── package.json
├── pnpm-workspace.yaml
├── turbo.json
└── README.md
```

### 5.1 Backend module convention

Each NestJS domain module should own its controllers, services, DTOs and
persistence logic. Avoid one giant service containing every feature.

Example:

``` text
presentations/
├── presentations.module.ts
├── presentations.controller.ts
├── presentations.service.ts
├── dto/
│   ├── create-presentation.dto.ts
│   ├── generate-presentation.dto.ts
│   └── rebrand-presentation.dto.ts
├── services/
│   ├── presentation-planner.service.ts
│   ├── template-analysis.service.ts
│   ├── pptx-generation.service.ts
│   └── presentation-validation.service.ts
├── repositories/
└── types/
```

------------------------------------------------------------------------

## 6. Main application domains

### 6.1 Identity and access management

Responsibilities:

-   Email/password and OAuth sign-in.
-   Email verification and password reset.
-   Session lifecycle and device/session revocation.
-   User profile and account settings.
-   Organisation membership and invitations.
-   Role-based permissions.
-   Optional MFA for business and enterprise accounts.

Suggested roles:

  -----------------------------------------------------------------------
  Role                                Permissions
  ----------------------------------- -----------------------------------
  Owner                               Full workspace control, billing,
                                      members and deletion

  Administrator                       Manage members, workspace settings,
                                      files and templates

  Designer                            Create and manage presentations and
                                      design assets

  Member                              Use permitted tools and manage own
                                      projects

  Viewer                              View and download resources
                                      explicitly shared with them
  -----------------------------------------------------------------------

A user's role should be evaluated in the context of a specific
organisation. Do not rely on a global `role` field alone for
multi-tenant authorisation.

### 6.2 Workspace and project management

A workspace is the user's personal area or an organisation's shared
environment. Projects group related files and generated outputs.

Features:

-   Personal and organisation workspaces.
-   Project creation, rename, archive and deletion.
-   Shared project access.
-   Recent activity and favourites.
-   Project-level file organisation.
-   Search and filters.
-   Storage and usage summaries.

### 6.3 File management

The file service is a shared platform capability used by every module.

Responsibilities:

-   Request and confirm uploads.
-   Validate file size, extension and actual file signature.
-   Store metadata and object-storage keys.
-   Maintain file versions.
-   Track parent/derived relationships.
-   Generate previews and thumbnails.
-   Issue short-lived download URLs after permission checks.
-   Retention and deletion.
-   Quota enforcement.

Do not use the original filename as the storage key. Generate random
object keys and store the user-facing filename as metadata.

### 6.4 Job orchestration

Every expensive file operation should be represented by a job.

Suggested job states:

``` text
QUEUED -> PROCESSING -> SUCCEEDED
                     -> FAILED
                     -> CANCELLED

QUEUED -> CANCELLED
```

A job record should include:

-   Job ID and job type.
-   Workspace, user and project IDs.
-   Input file IDs and output file IDs.
-   Processing options.
-   Queue name and priority.
-   Progress percentage and current stage.
-   Retry count and maximum retries.
-   Error code and safe error message.
-   Created, started and completed timestamps.
-   Worker version and processing metadata.

Use idempotency keys for operations where duplicate submissions could
create duplicate charges or outputs. Configure retry policies by error
type; do not endlessly retry invalid files or unsupported formats.

------------------------------------------------------------------------

## 7. Eluntra Present --- detailed architecture

This is the flagship module and should receive the strongest design,
testing and product attention.

### 7.1 Main workflows

**A. DOCX to branded PPTX**

1.  User selects a DOCX and an organisation template or brand profile.
2.  Upload service stores the file and creates a presentation job.
3.  Document extraction worker reads text, headings, tables, images and
    document structure.
4.  Extraction output is normalised into a structured document
    representation.
5.  AI analysis identifies the topic, audience, purpose, key arguments,
    evidence and important details.
6.  Presentation planner proposes a slide-by-slide outline.
7.  User can review and adjust slide count, tone, audience, detail level
    and outline.
8.  Layout planner maps each slide to a compatible template layout.
9.  Generation worker creates editable slide elements and places
    content.
10. Rendering worker creates slide previews using LibreOffice or another
    validated renderer.
11. Quality checks identify overflow, empty slides, missing assets, font
    substitution and layout problems.
12. User previews, edits and exports the PPTX.

**B. Company template onboarding**

1.  User uploads a PPTX template.
2.  System validates and safely extracts the OOXML package.
3.  Analyse theme XML, slide masters, slide layouts, relationships,
    fonts, colours, media, placeholders and recurring elements.
4.  Render template slides and layouts for visual inspection.
5.  Build a structured Template Profile.
6.  Let the user confirm or correct the detected brand information.
7.  Save a versioned template profile linked to the original template
    file.
8.  Reuse that profile for future presentations.

**C. Existing PPTX rebranding**

1.  User uploads an existing PPTX and chooses a destination template.
2.  Extract slide text, shapes, tables, charts, images, notes and layout
    metadata.
3.  Render the original deck to capture its visual structure.
4.  Classify each slide's purpose and content hierarchy.
5.  Map content to suitable destination-template layouts.
6.  Rebuild slides using the new brand system.
7.  Preserve source images and editable elements where practical.
8.  Validate output and create a comparison preview.
9.  User reviews and downloads the new deck.

### 7.2 Presentation pipeline

``` mermaid
flowchart TD
    A[DOCX or PPTX Upload] --> B[File Validation]
    B --> C[OOXML / Document Extraction]
    C --> D[Normalised Content Model]
    D --> E[AI Understanding and Classification]
    E --> F[Slide Outline]
    F --> G[User Review]
    G --> H[Template and Brand Profile]
    H --> I[Layout Mapping]
    I --> J[Editable PPTX Generation]
    J --> K[Render Slides]
    K --> L[Quality Checks]
    L --> M{Issues found?}
    M -- Yes --> N[Repair or Request User Review]
    N --> J
    M -- No --> O[Preview and Export]
```

### 7.3 Template Profile data

A profile may contain:

-   Template file ID and version.
-   Presentation dimensions and orientation.
-   Theme colour palette.
-   Theme fonts and font sizes.
-   Slide master identifiers.
-   Layout identifiers and layout names.
-   Placeholder types and positions.
-   Logo and brand asset references.
-   Header and footer rules.
-   Background styles.
-   Common title/body/content arrangements.
-   Chart and table styling.
-   Design observations and confidence scores.
-   User-confirmed overrides.

Do not assume a template's first slide is representative of every
layout. Analyse masters and layouts as well as rendered examples.

### 7.4 Normalised content model

Convert source documents into a format independent of DOCX or PPTX.
Example conceptual structure:

``` ts
type DocumentBlock =
  | { type: "heading"; level: number; text: string }
  | { type: "paragraph"; text: string }
  | { type: "bullet-list"; items: string[] }
  | { type: "table"; rows: string[][] }
  | { type: "image"; assetId: string; altText?: string }
  | { type: "chart"; title?: string; data: unknown }
  | { type: "quote"; text: string };

interface PresentationPlan {
  title: string;
  audience: string;
  purpose: string;
  slides: Array<{
    title: string;
    keyMessage: string;
    layoutHint: string;
    content: DocumentBlock[];
    speakerNotes?: string;
  }>;
}
```

The actual schema should be validated and versioned. AI output must be
parsed and validated before it reaches the generation engine.

### 7.5 Editing experience

The editor should support:

-   Slide thumbnails and slide navigation.
-   Text editing.
-   Reordering, duplication and deletion.
-   Image replacement and repositioning.
-   Layout changes.
-   Regeneration of an individual slide.
-   Speaker notes.
-   Undo/redo where supported.
-   Autosave and version history.
-   Download as editable PPTX.

A browser preview is not automatically a PowerPoint editor. Decide early
whether the first release offers lightweight editing of generated
content or a full slide canvas. A full editor is a substantial separate
engineering project.

### 7.6 Quality assurance

For each generated deck, validate:

-   PPTX package opens successfully.
-   All expected slides exist.
-   No missing relationships or media.
-   Text boxes do not overflow.
-   Images are present and correctly linked.
-   Fonts and colours match the profile as closely as possible.
-   Slides render successfully.
-   Content is not accidentally omitted or duplicated.
-   Charts and tables remain editable when feasible.

Keep the source deck unchanged. Rebranding should create a new derived
file and preserve a link to the original.

------------------------------------------------------------------------

## 8. Eluntra PDF

### 8.1 Features

-   Compress PDF.
-   Merge multiple PDFs.
-   Split by page ranges.
-   Extract selected pages.
-   Reorder, rotate and delete pages.
-   Convert supported office documents to PDF.
-   Convert PDF pages to images.
-   Convert images to PDF.
-   Add password protection where supported.
-   Unlock files only where the user is authorised and has the required
    password.
-   OCR for scanned PDFs.

### 8.2 Processing design

Use a PDF job queue. A worker downloads the source, validates it,
performs the operation with the appropriate tool, verifies the output
and uploads the result.

Compression should expose sensible quality or compression presets and
report actual output size. Do not promise a specific reduction
percentage because the result depends on the source file.

### 8.3 PDF safeguards

-   Enforce page-count and file-size limits.
-   Detect malformed or encrypted PDFs.
-   Avoid logging document contents.
-   Use isolated conversion processes.
-   Apply CPU, memory and execution-time limits.
-   Delete temporary files after job completion or failure.

------------------------------------------------------------------------

## 9. Eluntra Image

### 9.1 Features

-   JPG, PNG, WebP and other supported format conversion.
-   Compression and quality adjustment.
-   Resize by dimensions or percentage.
-   Crop and rotate.
-   Flip horizontally or vertically.
-   Batch conversion.
-   Image-to-PDF.
-   Background removal through an AI or specialised image service.
-   Enhancement where a supported model is available.

### 9.2 Processing design

Use Sharp for deterministic image processing. Use a separate AI image
adapter for background removal or generative editing. Keep original
images and derived versions separate.

For image-to-PDF, allow users to set page size, orientation, margins,
fit mode, image order and whether each image uses its own page.

------------------------------------------------------------------------

## 10. Eluntra Video

### 10.1 Features

-   Compress video.
-   Convert supported video formats.
-   Trim and merge clips.
-   Resize and change aspect ratio.
-   Adjust frame rate and bitrate.
-   Extract audio.
-   Mute audio.
-   Create GIFs.
-   Generate thumbnails.

### 10.2 Processing design

Use FFmpeg in isolated worker containers. Video jobs are
resource-intensive and should have separate concurrency limits from PDF
and image jobs.

Store job settings such as codec, resolution, bitrate, frame rate, audio
settings and output container. Provide progress updates from FFmpeg
where possible.

### 10.3 Resource controls

-   Set maximum upload size and duration by plan.
-   Set per-job CPU, memory and execution limits.
-   Limit concurrent video jobs per user or organisation.
-   Use temporary storage with cleanup.
-   Reject unsupported or suspicious media.
-   Consider separate worker pools for high-resolution or long-duration
    video.

------------------------------------------------------------------------

## 11. Eluntra Design

### 11.1 Purpose

Eluntra Design helps users create branded visual assets such as:

-   Flyers and posters.
-   Social media graphics.
-   Presentation covers.
-   Proposal and company-profile covers.
-   Event and conference graphics.
-   Marketing campaign assets.
-   Simple brand kits and visual concepts.

### 11.2 Brand profile

A reusable brand profile can include:

-   Company name and description.
-   Logo files and variants.
-   Primary, secondary and accent colours.
-   Font choices and typography rules.
-   Brand guidelines.
-   Uploaded reference designs.
-   Preferred visual styles.
-   Usage restrictions and approved assets.

### 11.3 Design workflow

1.  User selects a brand profile or starts without one.
2.  User describes the required design and its audience.
3.  AI converts the request into a structured design brief.
4.  Image generation or a layout engine creates a visual draft.
5.  User reviews and requests changes.
6.  System exports the result in supported formats.

Be explicit about output editability. A generated PNG is a flattened
image. If users need independently editable text, shapes and layers,
build a separate structured layout editor and store design elements as
data.

------------------------------------------------------------------------

## 12. Eluntra AI --- unified assistant

The assistant is the natural-language entry point to the platform.

Example requests:

-   "Turn this report into a 12-slide presentation using our company
    template."
-   "Compress this PDF."
-   "Merge these three files."
-   "Convert these images into one PDF."
-   "Rebrand this presentation using our new company template."
-   "Create a conference flyer using our brand colours."

### 12.1 Assistant architecture

1.  Receive the user's request and workspace context.
2.  Classify intent and identify the required module.
3.  Identify required files, settings and permissions.
4.  Ask for missing essential information.
5.  Present a confirmation step for destructive or costly actions.
6.  Create the relevant job through an internal service.
7.  Report progress and return the result.

The assistant should call typed internal application services, not
generate arbitrary shell commands or execute untrusted code.

### 12.2 Tool registry

Define an allowlisted registry of actions such as:

-   `presentation.createFromDocument`
-   `presentation.rebrand`
-   `pdf.compress`
-   `pdf.merge`
-   `image.convert`
-   `image.resize`
-   `video.convert`
-   `design.generate`

Each action needs a validated input schema, permission check, usage
estimate and clear result format.

------------------------------------------------------------------------

## 13. Database architecture

Use PostgreSQL as the source of truth for application data. Store binary
files in object storage, not as large database blobs.

### 13.1 Core entities

  Entity              Purpose
  ------------------- ------------------------------------------------
  User                Account identity and profile
  Session / Account   Authentication sessions and OAuth accounts
  Organisation        Business or institution account
  Workspace           Personal or shared working environment
  Membership          User-to-organisation relationship and role
  Invitation          Pending workspace invitations
  Project             Container for related work
  File                Metadata for uploaded and generated assets
  FileVersion         Version history and derived file references
  Folder              User and project file organisation
  Job                 Asynchronous processing lifecycle
  JobEvent            Progress and status history
  Template            Uploaded PowerPoint template
  TemplateVersion     Versioned source template
  BrandProfile        Reusable brand identity
  BrandAsset          Logos, fonts, references and other assets
  Presentation        Presentation project and configuration
  PresentationSlide   Slide-level structured content and metadata
  DesignProject       Design brief, output and edit state
  AIRequest           AI task metadata and model usage
  UsageLedger         Credits, processing usage and adjustments
  Subscription        Plan and subscription state
  Invoice / Payment   Billing records
  AuditLog            Security-sensitive and administrative activity
  Notification        In-app and email notifications
  ShareLink           Controlled resource sharing

### 13.2 Relationship overview

``` mermaid
erDiagram
    USER ||--o{ MEMBERSHIP : joins
    ORGANISATION ||--o{ MEMBERSHIP : contains
    ORGANISATION ||--o{ WORKSPACE : owns
    USER ||--o{ WORKSPACE : owns_personal
    WORKSPACE ||--o{ PROJECT : contains
    PROJECT ||--o{ FILE : contains
    WORKSPACE ||--o{ FILE : stores
    FILE ||--o{ FILE_VERSION : versions
    WORKSPACE ||--o{ JOB : runs
    USER ||--o{ JOB : submits
    TEMPLATE ||--o{ TEMPLATE_VERSION : versions
    WORKSPACE ||--o{ TEMPLATE : owns
    WORKSPACE ||--o{ BRAND_PROFILE : owns
    BRAND_PROFILE ||--o{ BRAND_ASSET : contains
    PROJECT ||--o{ PRESENTATION : contains
    PRESENTATION ||--o{ PRESENTATION_SLIDE : contains
    JOB ||--o{ JOB_EVENT : records
    USER ||--o{ AI_REQUEST : makes
    WORKSPACE ||--o{ USAGE_LEDGER : records
    WORKSPACE ||--o{ SUBSCRIPTION : subscribes
```

### 13.3 Important data rules

-   Use UUIDs or another non-guessable identifier for public-facing
    resource IDs.
-   Add `createdAt` and `updatedAt` to mutable entities.
-   Add `workspaceId` to workspace-scoped records.
-   Index frequently queried fields such as workspace ID, owner ID,
    status and creation date.
-   Use soft deletion only where it supports a defined recovery or
    retention policy.
-   Use database transactions for operations that must update several
    related records.
-   Enforce tenant ownership in service queries, not only in the
    frontend.
-   Keep audit records for important security and administrative
    actions.
-   Store AI usage separately from file-processing usage.

------------------------------------------------------------------------

## 14. API design

Use versioned REST endpoints initially. Keep the API consistent and
publish an OpenAPI/Swagger specification.

Base path:

``` text
/api/v1
```

### 14.1 Example endpoints

**Authentication and profile**

``` text
POST   /auth/register
POST   /auth/login
POST   /auth/logout
POST   /auth/forgot-password
POST   /auth/reset-password
GET    /users/me
PATCH  /users/me
```

**Workspaces and teams**

``` text
GET    /workspaces
POST   /workspaces
GET    /workspaces/:workspaceId
PATCH  /workspaces/:workspaceId
GET    /workspaces/:workspaceId/members
POST   /workspaces/:workspaceId/invitations
PATCH  /workspaces/:workspaceId/members/:memberId
DELETE /workspaces/:workspaceId/members/:memberId
```

**Files and projects**

``` text
POST   /files/upload-url
POST   /files/confirm-upload
GET    /files
GET    /files/:fileId
GET    /files/:fileId/download-url
DELETE /files/:fileId

GET    /projects
POST   /projects
GET    /projects/:projectId
PATCH  /projects/:projectId
DELETE /projects/:projectId
```

**Jobs**

``` text
GET    /jobs
GET    /jobs/:jobId
POST   /jobs/:jobId/cancel
GET    /jobs/:jobId/events
```

**Presentations**

``` text
POST   /presentations/from-document
POST   /presentations/from-prompt
POST   /presentations/rebrand
POST   /presentations/templates/analyse
GET    /presentations/:presentationId
PATCH  /presentations/:presentationId
GET    /presentations/:presentationId/slides
PATCH  /presentations/:presentationId/slides/:slideId
POST   /presentations/:presentationId/slides/:slideId/regenerate
POST   /presentations/:presentationId/export
```

**PDF, image and video**

``` text
POST   /pdf/compress
POST   /pdf/merge
POST   /pdf/split
POST   /pdf/convert
POST   /images/convert
POST   /images/resize
POST   /images/remove-background
POST   /videos/convert
POST   /videos/compress
POST   /videos/trim
POST   /videos/merge
```

**Design and AI**

``` text
POST   /designs/generate
GET    /designs/:designId
PATCH  /designs/:designId
POST   /ai/assistant/messages
GET    /usage/summary
GET    /usage/ledger
```

These are proposed resource routes, not a requirement to implement every
endpoint at once. For long-running operations, return `202 Accepted`
with a job ID rather than waiting for processing to finish.

### 14.2 API conventions

-   Validate all request bodies and query parameters.
-   Use consistent error response structures.
-   Add pagination to list endpoints.
-   Use idempotency keys for sensitive job creation.
-   Use rate limits per user, IP and workspace where appropriate.
-   Return job IDs for asynchronous operations.
-   Avoid returning raw object-storage keys.
-   Use signed URLs for uploads and downloads.
-   Document permission requirements in OpenAPI.

------------------------------------------------------------------------

## 15. AI gateway and prompt architecture

### 15.1 AI gateway responsibilities

-   Provider selection and model routing.
-   API key management through environment secrets.
-   Request validation.
-   Prompt/template versioning.
-   Token and cost tracking.
-   Timeouts, retries and provider fallback.
-   Structured output validation.
-   Redaction of sensitive information where appropriate.
-   Organisation-level model and privacy policies.

### 15.2 Suggested internal interface

``` ts
interface AIRequest {
  task:
    | "document-understanding"
    | "slide-planning"
    | "template-analysis"
    | "slide-review"
    | "design-brief"
    | "assistant-routing";
  workspaceId: string;
  userId: string;
  input: unknown;
  preferredQuality?: "economy" | "balanced" | "high";
}

interface AIResult<T> {
  data: T;
  provider: string;
  model: string;
  usage?: {
    inputTokens?: number;
    outputTokens?: number;
  };
  durationMs: number;
}
```

Keep provider-specific request and response types inside adapters.
Business modules should depend on the internal AI interface rather than
directly importing an OpenAI or Gemini SDK.

### 15.3 AI usage and credits

Separate AI credits from normal processing usage.

Potentially charge AI credits for:

-   Long-document analysis.
-   Presentation planning and generation.
-   Slide regeneration.
-   AI design generation.
-   Background removal or enhancement if it incurs model cost.
-   Other premium AI tasks.

Do not charge AI credits for basic PDF merge, image resize or video trim
unless the plan explicitly defines a separate processing allowance.

Before an expensive action, estimate the likely usage where possible and
show the user the relevant plan or credit impact.

------------------------------------------------------------------------

## 16. Storage architecture

Use private object storage with separate logical prefixes or buckets
for:

``` text
uploads/
    workspace-id/
        original-file-id

outputs/
    workspace-id/
        job-id/
            output-file-id

previews/
    workspace-id/
        file-id/
            preview-assets

brand-assets/
    workspace-id/
        brand-profile-id/

temporary/
    worker-job-id/
```

The exact key layout should avoid exposing personal information. Use
opaque IDs.

### 16.1 File lifecycle

1.  Upload to a quarantine or untrusted area.
2.  Validate signature, size and permitted format.
3.  Run malware scanning where available.
4.  Move or mark the file as approved for processing.
5.  Process in an isolated worker.
6.  Store output and metadata.
7.  Apply retention rules to source, output and temporary files.
8.  Delete objects and associated metadata according to the user's
    deletion request and legal retention requirements.

Use signed URLs with short expiry. Never make private uploads publicly
readable by default.

------------------------------------------------------------------------

## 17. Background processing and queues

Use BullMQ with Redis. Separate queues by workload so large video jobs
do not block small PDF operations.

Suggested queues:

``` text
document-extraction
presentation-generation
presentation-rendering
pdf-processing
image-processing
video-processing
ocr-processing
ai-tasks
file-cleanup
notifications
```

Suggested job options:

-   Bounded retries with exponential backoff.
-   Job timeouts.
-   Per-queue concurrency.
-   Priority classes for paid plans if required.
-   Dead-letter or failed-job review.
-   Idempotent processing.
-   Progress events.
-   Graceful worker shutdown.

Do not use Redis as the permanent record of completed work. PostgreSQL
should retain durable job and usage records.

------------------------------------------------------------------------

## 18. Security, privacy and compliance

Security must be part of the initial architecture because users may
upload confidential business presentations and documents.

### 18.1 Authentication and authorisation

-   Secure password hashing using a modern password-hashing algorithm.
-   Secure, HttpOnly and appropriately configured cookies where cookie
    sessions are used.
-   CSRF protection where applicable.
-   Email verification and secure password reset.
-   Optional MFA.
-   Organisation-scoped RBAC.
-   Resource-level permission checks on every read, update, export and
    delete operation.
-   Session revocation and audit logging.

### 18.2 File security

-   Validate extension, MIME type and file signature.
-   Enforce upload size, page count, video duration and image dimension
    limits.
-   Scan files for malware where possible.
-   Process untrusted files in isolated containers.
-   Keep conversion tools patched.
-   Apply CPU, memory, disk and time limits.
-   Prevent path traversal and unsafe archive extraction.
-   Never execute macros or embedded scripts from uploaded Office files.
-   Avoid passing untrusted file content directly into shell commands.
-   Clean temporary directories after each job.

### 18.3 AI security

-   Treat uploaded document text and extracted content as untrusted
    input.
-   Defend against prompt injection embedded in documents.
-   Do not allow document content to change system instructions or tool
    permissions.
-   Use allowlisted tool calls with strict schemas.
-   Require user confirmation for destructive actions.
-   Do not send files to an external model provider without clear
    disclosure and appropriate privacy controls.
-   Offer organisation-level controls for permitted providers and data
    handling where needed.
-   Avoid logging full document text or confidential prompts by default.

### 18.4 Privacy and retention

Publish clear policies describing:

-   What files are stored.
-   How long original and generated files are retained.
-   Whether and when content is sent to AI providers.
-   How users delete files and accounts.
-   How backups and audit logs are retained.
-   Whether customer data is used for model training (do not make
    unsupported promises; document actual provider and product
    settings).

------------------------------------------------------------------------

## 19. Billing, plans and usage

Potential plan structure:

  -----------------------------------------------------------------------
  Plan                    Intended audience       Possible limits
  ----------------------- ----------------------- -----------------------
  Free                    Individuals trying the  Small storage
                          platform                allowance, limited jobs
                                                  and AI credits

  Pro                     Professionals and       More storage, larger
                          creators                files, more AI credits
                                                  and priority processing

  Business                Small and medium teams  Shared workspace, brand
                                                  profiles, team seats
                                                  and admin controls

  Enterprise              Large organisations     Custom limits, central
                                                  administration,
                                                  security controls,
                                                  support and contractual
                                                  terms
  -----------------------------------------------------------------------

Final pricing and limits should be based on measured infrastructure and
provider costs.

Track at least:

-   Storage consumed.
-   Upload and download bandwidth.
-   Number and size of processing jobs.
-   Video processing duration and resolution.
-   AI model, tokens and estimated cost.
-   Active seats.
-   Subscription state and payment history.

Use an append-only usage ledger for credit deductions, refunds and
administrative adjustments. Do not rely only on a mutable balance field.

------------------------------------------------------------------------

## 20. Frontend architecture and user experience

### 20.1 Main navigation

-   Dashboard
-   Present
-   PDF
-   Image
-   Video
-   Design
-   AI Assistant
-   My Projects
-   My Files
-   Templates and Brand Profiles
-   Team
-   Billing
-   Settings

### 20.2 Dashboard

Show:

-   Recent projects.
-   Recent files.
-   Active jobs and progress.
-   Storage usage.
-   AI credit balance.
-   Quick actions.
-   Recent activity.
-   Workspace selector.

### 20.3 Shared UI patterns

Build reusable components for:

-   File uploader and drag-and-drop.
-   File picker.
-   Processing settings panel.
-   Job progress and status.
-   Preview and download.
-   Empty states and error states.
-   Confirmation dialogs.
-   Usage/credit estimate.
-   Workspace and project selector.
-   Template and brand-profile selector.

Each tool should explain accepted formats, size limits and what happens
to the uploaded file.

### 20.4 State management

Use server state for API data and local state for temporary editor
interactions. Avoid duplicating the same source of truth across several
stores. Use optimistic updates only when rollback behaviour is clear.

------------------------------------------------------------------------

## 21. Notifications and real-time updates

Initial implementation can use polling for job status. Add Server-Sent
Events or WebSockets when the experience needs more responsive updates.

Notify users when:

-   A job starts or finishes.
-   A job fails.
-   A presentation is ready for review.
-   A team invitation is received.
-   Storage or AI credits approach a limit.
-   A subscription or payment requires attention.

Notifications should link to the relevant project or job and must not
expose private file URLs.

------------------------------------------------------------------------

## 22. Deployment architecture

### 22.1 Environments

Maintain separate environments:

-   Local development.
-   Staging/testing.
-   Production.

Use separate databases, storage buckets, Redis instances and AI
credentials where practical.

### 22.2 Production components

``` mermaid
flowchart TB
    B[Browser] --> CDN[CDN / WAF]
    CDN --> WEB[Next.js Web]
    WEB --> LB[API Load Balancer]
    LB --> API1[NestJS API Instance]
    LB --> API2[NestJS API Instance]
    API1 --> PG[(Managed PostgreSQL)]
    API2 --> PG
    API1 --> R[(Redis)]
    API2 --> R
    API1 --> OBJ[(Object Storage)]
    API2 --> OBJ
    R --> Q[Worker Queues]
    Q --> W1[Document / Presentation Workers]
    Q --> W2[PDF / Image Workers]
    Q --> W3[Video Workers]
    W1 --> OBJ
    W2 --> OBJ
    W3 --> OBJ
    W1 --> PG
    W2 --> PG
    W3 --> PG
```

### 22.3 Deployment recommendations

-   Containerise the API and each worker type.
-   Scale API instances separately from worker instances.
-   Scale video workers independently.
-   Use managed PostgreSQL and Redis where feasible.
-   Use object storage rather than a single server disk for user files.
-   Put a reverse proxy, TLS and WAF in front of public services.
-   Keep secrets in a secrets manager or secure environment
    configuration.
-   Run database migrations as a controlled deployment step.
-   Back up PostgreSQL and test restoration.
-   Configure object-storage lifecycle rules.
-   Use health checks and graceful shutdown.
-   Monitor queue depth and worker failures.

A single Windows server can be useful for development or a constrained
early deployment, but it should not be assumed to be the ideal long-term
host for a multi-worker SaaS involving FFmpeg, LibreOffice and untrusted
file conversion. Validate Linux container support and operational needs
before selecting production infrastructure.

------------------------------------------------------------------------

## 23. Observability and operations

Measure the complete lifecycle, not only API response time.

### 23.1 Metrics

-   API request count, latency and error rate.
-   Queue depth and queue wait time.
-   Job success/failure rate by module.
-   Processing duration by file size and operation.
-   Worker CPU, memory and disk usage.
-   Storage consumption and bandwidth.
-   AI requests, tokens, model cost and latency.
-   User-visible conversion and generation failures.

### 23.2 Logging

Use structured logs with:

-   Request ID.
-   Job ID.
-   User and workspace identifiers where appropriate.
-   Module and operation.
-   Worker name and version.
-   Error code and safe diagnostic context.

Do not log passwords, access tokens, signed URLs, full uploaded document
content or API secrets.

### 23.3 Alerts

Create alerts for:

-   Repeated job failures.
-   Queue backlog growth.
-   Redis or database unavailability.
-   Storage capacity or bandwidth concerns.
-   Unexpected AI cost spikes.
-   Worker crashes.
-   Elevated API error rates.

------------------------------------------------------------------------

## 24. Testing strategy

### 24.1 Unit tests

Test:

-   Permission and tenant checks.
-   File validation.
-   Job creation and state transitions.
-   Usage and credit calculations.
-   AI response validation.
-   Presentation outline validation.
-   Template profile parsing.
-   Processing option validation.

### 24.2 Integration tests

Test:

-   API and PostgreSQL interactions.
-   BullMQ job submission and processing.
-   Object-storage upload and download.
-   AI provider adapters using mocked responses.
-   PDF and image processing.
-   FFmpeg conversions.
-   DOCX extraction and PPTX generation.

### 24.3 End-to-end tests

Important user journeys:

1.  Register, create a workspace and upload a file.
2.  Convert a DOCX to a branded PPTX.
3.  Upload a company template and reuse it.
4.  Rebrand an existing presentation.
5.  Compress and merge PDFs.
6.  Convert and resize images.
7.  Convert a video and monitor progress.
8.  Invite a team member and enforce permissions.
9.  Reach a plan limit and receive a clear explanation.
10. Delete a project and verify its retention/deletion behaviour.

### 24.4 Presentation regression suite

Build a controlled set of sample DOCX and PPTX files covering:

-   Simple text documents.
-   Long reports.
-   Tables and charts.
-   Images and captions.
-   Different slide masters.
-   Custom fonts and themes.
-   Unusual slide dimensions.
-   Complex layouts.
-   Large presentations.

Render outputs and compare visual results over time. Keep human review
in the loop for quality-sensitive enterprise decks.

------------------------------------------------------------------------

## 25. Implementation roadmap

Do not attempt to build every module at once. Build the shared platform
foundation first, then deliver modules in stages.

### Phase 1 --- Foundation

-   Monorepo and development tooling.
-   Authentication and user profiles.
-   Personal workspaces and organisations.
-   RBAC and invitations.
-   PostgreSQL schema and migrations.
-   Private object storage.
-   File upload and download.
-   Job orchestration and worker process.
-   Basic dashboard and file manager.
-   Logging and error handling.

**Milestone:** Users can register, create a workspace, upload files and
see their files securely.

### Phase 2 --- PDF and image MVP

-   PDF compression, merge and split.
-   Page extraction, rotation and reorder.
-   Image conversion, resize and compression.
-   Image-to-PDF.
-   Job progress, previews and downloads.
-   File limits and usage tracking.

**Milestone:** The first useful non-AI tools are production-ready.

### Phase 3 --- Presentation foundation

-   DOCX extraction.
-   PPTX package inspection.
-   Template upload and analysis.
-   Brand and template profile.
-   AI document understanding.
-   Slide outline generation and review.
-   Basic editable PPTX generation.
-   Rendering and quality checks.

**Milestone:** A user can convert a structured DOCX into an editable
presentation using a supported template.

### Phase 4 --- Advanced presentation intelligence

-   Existing PPTX extraction and rebranding.
-   More advanced layout mapping.
-   Tables, charts and image preservation.
-   Slide-level regeneration.
-   Speaker notes.
-   Presentation editor improvements.
-   Version history and comparison previews.

**Milestone:** Eluntra can produce and rebrand high-quality branded
decks with clear editability expectations.

### Phase 5 --- Video Studio

-   FFmpeg worker infrastructure.
-   Conversion and compression.
-   Trim and merge.
-   Audio extraction.
-   GIF generation.
-   Resource and plan limits.

**Milestone:** Reliable asynchronous video processing.

### Phase 6 --- Design Studio

-   Brand profiles and asset library.
-   AI design briefs.
-   Image generation integration.
-   Iterative design workflow.
-   Export formats.
-   Editable layout model if required.

**Milestone:** Users can create brand-aware visual assets.

### Phase 7 --- Unified AI assistant

-   Intent classification.
-   Tool registry.
-   Permission-aware routing.
-   Multi-step task orchestration.
-   Confirmation for destructive or expensive actions.
-   AI usage and cost controls.

**Milestone:** Users can request platform operations in natural
language.

### Phase 8 --- SaaS and enterprise

-   Subscriptions and payment integration.
-   AI credits and processing quotas.
-   Team collaboration.
-   Organisation-level brand governance.
-   Admin dashboard.
-   Audit logs and retention controls.
-   Enterprise security and support features.

**Milestone:** The product is ready for broader commercial use.

------------------------------------------------------------------------

## 26. MVP recommendation

The most sensible first public release is:

1.  Authentication and workspace.
2.  Secure file management.
3.  PDF tools.
4.  Image tools.
5.  DOCX-to-PPTX with a limited set of supported company templates.
6.  AI slide planning and editable PPTX export.
7.  Job progress and usage tracking.

Keep video, advanced design generation, full slide editing and the
general AI agent for later releases unless user research shows they are
essential to the first target market.

The flagship workflow should be excellent before the product expands
horizontally.

------------------------------------------------------------------------

## 27. Key engineering risks and mitigations

  -----------------------------------------------------------------------
  Risk                    Why it matters          Mitigation
  ----------------------- ----------------------- -----------------------
  Arbitrary PowerPoint    PPTX contains complex   Start with a
  template fidelity       masters, layouts,       supported-template
                          themes and              strategy, inspect
                          relationships           OOXML, render and
                                                  validate

  Non-editable generated  Flattened images fail   Generate native
  slides                  the editable-PPTX       elements where possible
                          promise                 and disclose exceptions

  AI hallucinations or    Business presentations  Structured extraction,
  omitted content         must be reliable        source references,
                                                  reviewable outline and
                                                  content checks

  Large video resource    Can overwhelm shared    Dedicated queues,
  usage                   workers                 concurrency limits and
                                                  resource quotas

  Malicious uploaded      Office/PDF/media        Isolated workers,
  files                   parsers process         validation, scanning
                          untrusted input         and strict limits

  Cross-tenant data       Business documents may  Workspace-scoped
  exposure                be confidential         queries, RBAC tests and
                                                  private storage

  AI cost spikes          Long documents and      Usage ledger, budgets,
                          repeated generations    quotas, model routing
                          can be expensive        and cost monitoring

  Provider outage         AI features may become  Provider adapters,
                          unavailable             controlled fallback and
                                                  graceful failure

  Poor conversion quality Different file formats  Regression corpus,
                          behave differently      output rendering and
                                                  user review

  Scope expansion         Too many modules delay  Phased roadmap and
                          launch                  measurable MVP
                                                  acceptance criteria
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 28. Initial environment configuration

Example variable names only. Use a secret manager or secure environment
variables in production.

``` env
# Application
NODE_ENV=development
WEB_URL=http://localhost:3000
API_URL=http://localhost:4000
API_PORT=4000

# Database
DATABASE_URL=

# Redis
REDIS_URL=

# Authentication
AUTH_SECRET=
AUTH_URL=http://localhost:3000

# Object storage
STORAGE_ENDPOINT=
STORAGE_REGION=
STORAGE_BUCKET=
STORAGE_ACCESS_KEY=
STORAGE_SECRET_KEY=

# AI providers
OPENAI_API_KEY=
GEMINI_API_KEY=
OPENROUTER_API_KEY=

# AI defaults - configure using currently supported model IDs
AI_DEFAULT_PROVIDER=
AI_DEFAULT_MODEL=

# Processing
MAX_UPLOAD_SIZE_MB=
TEMP_DIRECTORY=
FFMPEG_PATH=
LIBREOFFICE_PATH=

# Observability
OTEL_EXPORTER_OTLP_ENDPOINT=
ERROR_TRACKING_DSN=
```

Never commit `.env` files. Commit only `.env.example` with empty values
or safe placeholders.

------------------------------------------------------------------------

## 29. Definition of done for a feature

A feature is not complete merely because its happy path works locally.
Before release, confirm:

-   The user interface explains supported inputs and limitations.
-   Authentication and workspace permissions are enforced.
-   Uploads and outputs are stored securely.
-   Long-running work uses a background job.
-   Progress, success and failure states are visible.
-   Errors are actionable without leaking internal details.
-   Temporary files are cleaned up.
-   Usage is recorded correctly.
-   Automated tests cover expected and invalid inputs.
-   Logs and metrics are available.
-   Documentation and API contracts are updated.

------------------------------------------------------------------------

## 30. Final architectural recommendation

Build Eluntra as a **modular, multi-tenant SaaS platform with a shared
file and job infrastructure, a NestJS API, PostgreSQL, Redis/BullMQ
workers, private object storage and a provider-neutral AI gateway**.

Treat Eluntra Present as the flagship differentiator. Its strongest
value is not simply converting a Word file into slides; it is
understanding the document, learning an organisation's presentation
identity, selecting appropriate layouts and generating a genuinely
editable PowerPoint.

Build the shared foundation once, keep each processing engine isolated,
measure AI and infrastructure costs independently, and release the
product in phases. This approach gives Eluntra room to grow into a broad
creative and productivity suite without making the first version
unnecessarily difficult to ship.
