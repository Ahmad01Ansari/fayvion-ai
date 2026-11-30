# Token-Efficient Codebase Navigation & Exploration Rules

> **MANDATORY CONTEXT & TOKEN PRESERVATION DIRECTIVE:**
> OmniCastAI is a multi-tier microservices platform spanning Next.js 14 frontends, FastAPI services, FFmpeg video pipelines, Temporal workflows, and MinIO storage.
> Agents that read files line-by-line, dump massive terminal outputs, or scan folders blindly
> waste tens of thousands of tokens, bloat context windows, slow down response latency, and risk hallucination.
>
> All AI agents working in this repository **MUST** follow this token-efficient protocol.

---

## 1. The 4-Tier Navigation Hierarchy (Graph-First)

Before reading any file or making code edits, agents must navigate using the most token-efficient tier available:

```
TIER 1: Graph Query (Fewest tokens) ──► graphify explain / path / query
        │
        ▼
TIER 2: Targeted Index / Arch Docs ──► .agents/rules/architecture.md, graphify-out/
        │
        ▼
TIER 3: Focused Line-Numbered Grep ──► grep_search with MatchPerLine=True & line bounds
        │
        ▼
TIER 4: Bounded Range Read          ──► view_file with StartLine / EndLine ONLY
```

---

## 2. Hard Invariants for Codebase Exploration

### ❌ Strictly Prohibited (Token Traps):
1. **NO Blind Full-File Reads:** Never call `view_file` on entire files exceeding 100 lines unless performing a verified complete file overhaul.
2. **NO Unbounded Terminal Dumps:** Never execute commands that dump hundreds or thousands of lines to stdout (e.g. raw `find .`, `grep -r`, `cat`, or unfiltered database/json dumps). Always pipe through `head -n 30`, `tail -n 30`, `grep`, or `jq`.
3. **NO Sequential File Crawling:** Never iterate through multiple source files one by one trying to understand where a function is called or defined.
4. **NO Manual Dependency Tracing:** Never manually hunt through imports across multiple directories when `graphify path` can compute the exact relationship in one call.

### ✅ Mandatory Best Practices:
1. **Use `graphify explain "<concept>"` First:**
   - To inspect any class, service, router, or workflow (e.g. `VideoAssembler`, `PackagingEngine`, `ApprovalQueueModel`), run:
     ```bash
     /home/ahmad10raza/.local/bin/graphify explain "<concept>"
     ```
   - This instantly returns the exact source file, line number, degree, callers, and dependencies using zero LLM tokens.
2. **Use `graphify path "<A>" "<B>"` for Cross-Module Relationships:**
   - When tracing how Frontend components interact with backend routers or workers:
     ```bash
     /home/ahmad10raza/.local/bin/graphify path "<ComponentA>" "<ComponentB>"
     ```
3. **Use Scoped Line Range Reads:**
   - Once the exact line number is known from Tier 1 or Tier 3, read only the target method and immediate context (typically 30–60 lines):
     - Example: `view_file(AbsolutePath="services/api_gateway/main.py", StartLine=280, EndLine=340)`
4. **Use Line-Numbered Grep for Symbols:**
   - When looking up definitions:
     - Use `grep_search(Query="def generate_post", MatchPerLine=True)`
5. **Post-Edit AST Synchronization:**
   - After completing code modifications, run `/home/ahmad10raza/.local/bin/graphify update .` to keep the knowledge graph synchronized at zero LLM cost.

---

## 3. Workflow Comparison: Bad vs. Token-Efficient

| Task | ❌ Token-Wasteful Pattern (15,000+ tokens) | ✅ Token-Efficient Pattern (< 800 tokens) |
| :--- | :--- | :--- |
| **Find where an endpoint is handled** | `view_file` on `main.py` lines 1–600 | `grep_search(Query="@app.post(\"/v1/posts/generate\")")` |
| **Understand connection between Web & Gateway** | Read multiple page.tsx and API client files | `/home/ahmad10raza/.local/bin/graphify path "OmniCastApprovalCockpit" "ApprovalQueueModel"` |
| **Modify a component in a 500-line TSX file** | Read lines 1–500 of cockpit view | Grep for target sub-component, read 30–50 bounded lines |
| **Check architecture overview** | Read multiple READMEs and directories | Check `graphify-out/GRAPH_REPORT.md` God Nodes & Communities |
