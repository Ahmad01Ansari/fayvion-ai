---
name: understand-codebase
description: >-
  Investigate and understand the OmniCastAI codebase, service boundaries, and data pipelines.
  Use when exploring system workflows, tracing API Gateway endpoints, video rendering pipelines, or database models.
---

# Skill: Understand Codebase (OmniCastAI)

Use this skill when investigating OmniCastAI architecture, tracing call paths, or preparing an implementation plan.

## Exploration Strategy

1. **Graphify First:**
   Always start by querying the Graphify knowledge graph (`graphify-out/graph.json`) rather than broad recursive greps or reading large files:
   ```bash
   /home/ahmad10raza/.local/bin/graphify query "<feature or concept>"
   /home/ahmad10raza/.local/bin/graphify explain "<component_name>"
   /home/ahmad10raza/.local/bin/graphify path "<source_node>" "<target_node>"
   ```

2. **Consult Architecture References:**
   - [`.agents/rules/architecture.md`](../../rules/architecture.md): Microservices topology and data flow.
   - [`.agents/rules/token-efficient-exploration.md`](../../rules/token-efficient-exploration.md): Token-saving invariants.
   - [`.agents/rules/code-standards-and-anti-slop.md`](../../rules/code-standards-and-anti-slop.md): Anti-AI slop standards.

3. **Targeted Inspection:**
   - Next.js Web: `apps/web/app/` (routes), `apps/web/components/` (cockpits: approval, studio, trends).
   - API Gateway: `services/api_gateway/main.py` (FastAPI routes), `services/api_gateway/models/` (SQLAlchemy).
   - Video Engine: `services/video_engine/` (compositor, TTS, STT, FFmpeg).
   - Orchestration: `services/orchestrator/` (Temporal/Celery workflows).
   - Use `grep_search` with targeted regex to find specific route definitions or schemas.
   - Read only bounded line ranges (`StartLine`/`EndLine`).
