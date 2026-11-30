# Architecture & Service Boundaries — OmniCastAI

## 1. System Topology

OmniCastAI is an event-driven, microservices-based content operations platform designed for high-throughput video rendering, omnichannel copywriting, and automated publishing.

```
┌─────────────────────────────────────────────────────────────┐
│                      Next.js 14 Frontend                    │
│   (App Router, React Server/Client Components, TailwindCSS) │
│                Port: 3000 (Proxy to /v1 Gateway)            │
└──────────────────────────────┬──────────────────────────────┘
                               │ HTTP / REST
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                   FastAPI API Gateway                       │
│        (Pydantic Validation, Auth, SQLAlchemy ORM)          │
│                         Port: 8000                          │
└──────┬───────────────────────┬──────────────────────────────┘
       │                       │
       ▼                       ▼
┌──────────────┐       ┌────────────────┐
│  PostgreSQL  │       │     Redis      │
│  (Port 5433) │       │  (Port 6380)   │
└──────────────┘       └───────┬────────┘
                               │ Events / Tasks
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                 Video Engine & Orchestrator                 │
│  - FFmpeg Audio/Video Compositor                            │
│  - Edge TTS / Piper Voice Synthesizer                       │
│  - Whisper STT Word-Level Subtitle Aligner                  │
│  - MinIO S3 Object Storage (Port 9000/9001)                 │
└─────────────────────────────────────────────────────────────┘
```

---

## 2. Service Layer Boundaries

### 1. Presentation Layer (`apps/web/`)
- Pure client/server React components.
- Handles UI interactions, trend browsing, post generation requests, studio preview, and approval workflows.
- Strictly calls API Gateway via `/v1/` endpoints or relative proxy paths.

### 2. API Gateway (`services/api_gateway/`)
- Manages business logic, request validation, and database operations.
- Key endpoints:
  - `POST /v1/posts/generate`: Generates combined, video-only, or copy-only packages.
  - `GET /v1/approvals/`: Lists pending packages with category filters (`COMBINED`, `VIDEO_ONLY`, `CONTENT_ONLY`).
  - `POST /v1/approvals/{id}/approve`: Approves and schedules package.
  - `POST /v1/approvals/{id}/reject`: Rejects or flags for revision.
  - `GET /v1/topics/trending`: Fetches ranked trends with engagement velocity.

### 3. Video Engine (`services/video_engine/`)
- Asynchronous video compositor.
- Generates speech audio via Edge TTS / Piper.
- Transcribes and aligns word timestamps using Whisper STT.
- Assembles video frames with FFmpeg, rendering dynamic subtitles (ASS format) with word-by-word highlights.
- Uploads final MP4 assets to MinIO S3 bucket `omnicast-media`.

### 4. Storage & Persistence
- **PostgreSQL**: Source of truth for topics, scripts, packages, and approval queue.
- **Redis**: Caching, pub/sub, rate limiting, and queue management.
- **MinIO**: High-performance S3-compatible object storage for audio, video, frames, and thumbnails.
