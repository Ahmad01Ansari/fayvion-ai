---
name: review-changes
description: >-
  Perform an independent code review and security audit on OmniCastAI changes.
  Use when validating diffs before finalizing, checking against AGENTS.md rules, and verifying anti-slop and Git safety standards.
---

# Skill: Review Changes (OmniCastAI)

Use this skill to conduct an objective, adversarial code review on any proposed diff before it is presented to the user.

## Review Protocol

### 1. Inspect the Working Tree Diff
Generate the clean git diff:
```bash
git diff
```

### 2. Verify Against Safety Invariants
- [ ] **NO GIT COMMIT/PUSH**: Ensure no commits or pushes were executed. Working tree must remain cleanly uncommitted for user inspection.
- [ ] **NO PAID API USAGE**: Ensure no external billable endpoints were introduced.
- [ ] **NO HARDCODED SECRETS**: Check that Groq, Fal.ai, Replicate, Pixabay, Pexels, S3, and DB credentials are not hardcoded.
- [ ] **ANTI-AI SLOP**: Ensure zero emojis/icons in backend code or logs, no `# TODO` stubs, and no chatty syntax-restating comments.
- [ ] **LAYER ISOLATION**: Web components only communicate through API Gateway endpoints. No direct database or FFmpeg calls from Next.js.
- [ ] **TEST VERIFICATION**: `npm run build` succeeds and API gateway tests pass.

### 3. Issue Structured Verdict
Return a clear verdict: `APPROVED`, `CHANGES_REQUESTED`, or `BLOCKED` with specific file and line citations.
