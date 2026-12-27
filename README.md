<div align="center">

<img src="Frontend/public/favicon.png" alt="Eluntra Logo" width="84" height="84" />

# ELUNTRA

**All-in-One Browser-First PDF, Image, Video, Audio & AI Document Productivity Suite**

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![NestJS](https://img.shields.io/badge/NestJS-Microservices-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)](https://nestjs.com/)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![Neon Postgres](https://img.shields.io/badge/Neon-PostgreSQL-00E599?style=for-the-badge&logo=postgresql&logoColor=050C16)](https://neon.tech/)
[![Gemini API](https://img.shields.io/badge/Gemini_4-Interactions_API-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)

<p>
  <a href="#-features">Features</a> •
  <a href="#-architecture">Architecture</a> •
  <a href="#-quick-start">Quick Start</a> •
  <a href="#-seo--ai-search-geo">SEO & GEO</a> •
  <a href="#-project-structure">Project Structure</a>
</p>

</div>

---

## ✨ What is Eluntra?

**Eluntra** unifies everyday document and media utilities—**PDF, Image, Video, Audio, a Microsoft Word–grade Text Editor, and Gemini 4 AI Studios**—inside one fast, zero-watermark workspace.

- **Privacy-First Hybrid Processing:** Everyday PDF, image, audio-cleaning, and text-editor tools run **directly in your browser** (zero upload wait, zero free-tier server cost), while heavy FFmpeg video encoding, multi-service orchestration, and AI workflows scale on **9 independent NestJS Docker microservices** backed by **Neon PostgreSQL**.
- **Built-In Floating AI Assistant:** A global, stateful **Gemini 4 Interactions API** chat widget that routes natural-language commands across all 14 platform capabilities from any page.
- **Google Drive Ready:** Built-in server-side proxy (`/api/v1/import-drive`) supporting Google Drive files as well as Google Docs, Slides, and Sheets (auto-exported to PDF) with real Page 1 PDF previews.

---

## 🧰 Features & Live Routes

| Studio | Included Tools & Routes | Highlights |
| :--- | :--- | :--- |
| **📄 PDF Tools** | `/compress-pdf` · `/merge-pdf` · `/image-to-pdf` | Real **Page 1 PDF previews** (`pdfjs-dist`), drag-and-drop reordering, 3 compression presets, zero watermarks |
| **🎬 Video Tools** | `/compress-video` · `/mp4-converter` · `/mov-to-mp4` · `/video-converter` · `/video-to-gif` | Resolution/bitrate presets, pure-TS looping **GIF89a encoder**, plus backend **FFmpeg** microservice |
| **🎧 Audio & AI Audio** | `/compress-audio` · `/mp3-converter` · `/mp4-to-mp3` · `/video-to-mp3` · `/audio-converter` · `/enhance-audio` · `/audio-to-text` · `/pdf-to-audio` | Web Audio **hum removal & silence trimmer**, **Transcript & Meeting Notes → PDF/Word/PPT**, and **PDF → 2-Speaker Podcast** (`gemini-3.8-flash-tts`) |
| **🖼️ Image Tools** | `/compress-image` · `/convert-image` | Instant Canvas API compression & WebP / JPG / PNG conversion with before/after size savings |
| **📝 Word-Grade Editor** | `/text-editor` | Selection-aware Word ribbon, headings, tables, images, Find & Replace, A4 paper layout, auto-save, **1-click PDF / `.docx` / `.pptx` export** |
| **🤖 Floating AI Chat** | Global bottom-right widget (`/api/v1/chat`) | Stateful multi-turn **Gemini 4** (`gemini-4-hydrogen` / `gemini-4-neon` / `gemini-4-carbon`) with function-calling tool dispatch |
| **🌍 Live 3D Globe** | Landing page (`TacticalGlobe3D` + `/api/v1/presence`) | Interactive orthographic 3D globe with real country hover tooltips and live per-country usage percentages |

---

## 🏗️ Architecture

```mermaid
flowchart TB
  User["Users (Web / Mobile)"] --> Next["Next.js 16 Frontend (Vercel)<br/>Browser Playgrounds + BFF Routes"]
  Next -->|"Local / Heavy Jobs & AI"| GW["API Gateway (:4000)<br/>JWT Auth · CORS · SSE Proxy"]

  subgraph Microservices["9 Independent NestJS Microservices (Docker Compose)"]
    GW --> ID["Identity Service (:4001)"]
    GW --> FILE["File Service (:4002)"]
    GW --> JOB["Job Orchestrator (:4003)"]
    GW --> PDF["PDF Service (:4004)"]
    GW --> IMG["Image Service (:4005)"]
    GW --> VID["Video Service (:4006 · FFmpeg)"]
    GW --> PRES["Presentation Service (:4007)"]
    GW --> AI["AI Gateway (:4008 · Gemini 4)"]
  end

  Microservices --> NEON[("Neon PostgreSQL<br/>Pooled SSL · DB-per-Service")]
  Microservices --> MQ["RabbitMQ (eluntra.events)"]
  Microservices --> REDIS["Redis Cache"]
  FILE --> S3["MinIO / S3 / Cloudflare R2"]
```

---

## 🚀 Quick Start

### 1. Run the Frontend (Next.js 16)

```bash
cd Frontend
npm install
npm run dev
```

Open **http://localhost:3000** — all browser-side playgrounds (`/compress-pdf`, `/merge-pdf`, `/compress-video`, `/compress-audio`, `/enhance-audio`, `/text-editor`, etc.) work immediately with zero backend setup.

> **Optional Frontend Env Vars (`Frontend/.env.local` or Vercel):**
> - `GEMINI_API_KEY` — enables the floating AI Chat, `/audio-to-text`, and `/pdf-to-audio` studio TTS directly on Vercel.
> - `API_GATEWAY_URL` — forwards `/api/v1/chat` and backend calls to your deployed Eluntra API Gateway.
> - `NEXT_PUBLIC_SITE_URL` — sets your production canonical URL for `/sitemap.xml`, `/robots.txt`, and JSON-LD.

### 2. Run the Full Microservices Backend (Docker + Neon Postgres)

```bash
cp Backend/.env.example Backend/.env
# Add your Neon *_DATABASE_URL connection strings and GEMINI_API_KEY to Backend/.env

docker compose -f Backend/docker-compose.yml up --build
```

| Service | Port | Health Endpoint |
| :--- | :--- | :--- |
| `api-gateway` | `4000` | `GET http://localhost:4000/health` |
| `identity-service` | `4001` | `GET http://localhost:4001/health` |
| `file-service` | `4002` | `GET http://localhost:4002/health` |
| `job-service` | `4003` | `GET http://localhost:4003/health` |
| `pdf-service` | `4004` | `GET http://localhost:4004/health` |
| `image-service` | `4005` | `GET http://localhost:4005/health` |
| `video-service` | `4006` | `GET http://localhost:4006/health` |
| `presentation-service` | `4007` | `GET http://localhost:4007/health` |
| `ai-gateway` | `4008` | `GET http://localhost:4008/health` |

See [Backend/README.md](Backend/README.md) and [Backend/infra/neon/README.md](Backend/infra/neon/README.md) for Neon branch setup and production deployment details.

---

## 🔎 SEO & AI-Search (GEO)

Eluntra is engineered out of the box for both **Google Search** and **AI Answer Engines (ChatGPT, Gemini, Perplexity, Copilot)**:

- **32+ Statically Generated SEO Routes:** All 19 core tools/studios, 10 high-intent long-tail programmatic pages (`/compress-pdf-under-1mb`, `/compress-video-for-whatsapp`, `/compress-video-for-discord`, `/remove-background-noise-from-audio`, etc.), and 3 comparison pages (`/compare/eluntra-vs-ilovepdf`, `/compare/eluntra-vs-freeconvert`, `/compare/best-free-pdf-and-video-tools`).
- **Rich Schema.org JSON-LD `@graph`:** Root `Organization` + `WebSite` + `WebApplication`, plus per-route `SoftwareApplication`, `HowTo`, `FAQPage`, and `BreadcrumbList` markup.
- **AI Crawler Ready:** Dynamic `/sitemap.xml`, `/robots.txt` explicitly welcoming `Googlebot`, `GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot`, and `Google-Extended`, plus a structured `/llms.txt` directory.

---

## 📁 Project Structure

```text
Eluntra/
├── Frontend/                        # Next.js 16 + React 19 + Tailwind CSS 4 (Vercel)
│   ├── public/                      # Transparent favicon, pdf.worker.min.mjs, llms.txt
│   └── src/
│       ├── app/                     # App Router pages ([tool], text-editor, audio-to-text, pdf-to-audio, compare, contact, privacy, terms, api/v1/*)
│       ├── components/              # Landing, Playground, Word Editor, Floating AI Chat, 3D Globe, SEO
│       ├── data/                    # toolRoutes.ts, seoTools.ts, seoPages.ts, comparePages.ts
│       └── lib/processors/          # pdfProcessors, pdfThumbnail, mediaProcessors, audioProcessors, textExportProcessors
│
└── Backend/                         # Distributed NestJS Microservices + Docker + Neon
    ├── docker-compose.yml           # RabbitMQ, Redis, MinIO, Postgres fallback + 9 services
    ├── infra/neon/                  # Neon DB initialization SQL & SSL setup guide
    ├── packages/shared/             # @eluntra/shared event, Neon pool, RabbitMQ & auth contracts
    └── services/                    # api-gateway, identity, file, job, pdf, image, video, presentation, ai-gateway
```

---

<div align="center">
  <sub>Built with ❤️ by the Eluntra team · <a href="Frontend/src/app/privacy/page.tsx">Privacy</a> · <a href="Frontend/src/app/terms/page.tsx">Terms</a></sub>
</div>
