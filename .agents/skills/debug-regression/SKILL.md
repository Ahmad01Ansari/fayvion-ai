---
name: debug-regression
description: >-
  Investigate, isolate, and fix regressions in OmniCastAI.
  Use when diagnosing API Gateway errors, Next.js build or hydration failures, FFmpeg assembly stalls, or approval workflow issues.
---

# Skill: Debug Regression (OmniCastAI)

Use this skill to diagnose and fix regressions, pipeline crashes, or unexpected behavior in OmniCastAI.

## Diagnostic Procedure

### 1. Identify Service & Isolate Evidence
- **Web App (Next.js)**:
  - Run `npm run build` in `apps/web/` to check for TypeScript type mismatches, missing exports, or SSR/CSR hydration conflicts.
  - Check browser console / server logs for client component failures.
- **API Gateway (FastAPI)**:
  - Check runtime logs at `http://localhost:8000/docs` or terminal output.
  - Test endpoint with `curl` or targeted Python verification script.
- **Video Engine (FFmpeg & TTS)**:
  - Check FFmpeg stderr logs for filter graph syntax errors, missing font files, or timestamp mismatches.
  - Verify MinIO S3 bucket access (`9000/9001`) and presigned URL validity.

### 2. Common OmniCastAI Regression Patterns
- **Next.js Suspense Missing for `useSearchParams()`**:
  - `useSearchParams()` requires a `<Suspense>` boundary in Next.js 14 App Router, or `npm run build` fails during static page generation.
- **SQLAlchemy Async/Sync Session Deadlock**:
  - Uncommitted transactions blocking database connections on PostgreSQL (port 5433). Ensure `await db.commit()` and `await db.refresh()` are used properly.
- **FFmpeg Subprocess Hang**:
  - Running FFmpeg without bounding buffers or failing to consume stderr pipes leading to deadlock.
- **API Gateway CORS / Model Mismatches**:
  - Pydantic schema validation failing when new fields are added to requests without default values.

### 3. Verification
- Re-run verification script and confirm clean exit code 0.
- Ensure running services remain healthy.
