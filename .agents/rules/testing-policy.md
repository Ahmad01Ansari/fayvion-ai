# Testing Policy & Verification — OmniCastAI

## 1. Zero-Regression Directives
1. **Never Claim Success Without Verification:**
   - Always run verification checks after code modifications.
   - For web changes: run `npm run build` in `apps/web/` to guarantee TypeScript types, linting, and routing pass without errors.
   - For backend changes: run targeted test scripts or `pytest` to guarantee status code contracts and database models function as intended.
2. **Mocking External APIs:**
   - Tests must never invoke live external billable APIs (Fal.ai, Replicate, paid LLMs).
   - Use mock responses or local fallbacks for video generation and external providers.
3. **Keep Services Healthy:**
   - The platform relies on active services:
     - Next.js Web: `http://localhost:3000`
     - FastAPI Gateway: `http://localhost:8000`
     - PostgreSQL: `5433`
     - Redis: `6380`
     - MinIO: `9000/9001`
   - If modifying background workers or gateway endpoints, verify that the active endpoints continue responding with HTTP 200.
