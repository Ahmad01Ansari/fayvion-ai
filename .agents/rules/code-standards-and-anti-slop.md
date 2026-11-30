# Code Standards & Anti-AI Slop Policy

> **MANDATORY PRODUCTION CODE HYGIENE DIRECTIVE:**
> All code authored or edited by AI agents in this repository must meet enterprise-grade production standards.
> "AI slop" — conversational filler, performative comments, childish syntax-restating commentary, emojis/icons in
> code or logs, incomplete mock stubs, and sloppy coding habits — is strictly forbidden across OmniCastAI.

---

## 1. Zero-Tolerance Prohibitions (Anti-AI Slop)

### ❌ 1. No Emojis or Icons in Source Code & Logging
- **Forbidden in Code & Comments:** Never use emojis in code, variable names, function names, docstrings, or inline comments (e.g. `# 🚀 initialize engine`, `# ⚠️ handle error`, `# ✅ success`).
- **Forbidden in Logs & Prints:** Never use emojis in log statements or stdout/stderr (e.g. `logger.info("🚀 Launching rendering...")`, `print("✅ Done!")`).
  - *Why:* Emojis break non-UTF-8 terminals, corrupt syslog/ELK/Prometheus parsers, fail headless pipe redirection, and look unprofessional.
  - *Correct Pattern:* Use standard structured logging:
    ```python
    # ❌ FORBIDDEN
    logger.info("🚀 Starting video rendering for %s...", post_id)
    logger.warning("⚠️ Failed to parse frame: %s", frame_idx)

    # ✅ PRODUCTION STANDARD
    logger.info("Starting video rendering [post_id=%s, mode=%s]", post_id, mode)
    logger.warning("Failed to parse frame [frame_idx=%s, error=%s]", frame_idx, err)
    ```
- **UI Icons in React/Next.js:** Always use SVG line icons from `lucide-react` (e.g. `<Video className="w-4 h-4" />`, `<FileText className="w-4 h-4" />`), never raw unicode characters like `🎬` or `📝` in production DOM nodes unless explicitly defined as brand assets.

---

### ❌ 2. No Performative, Chatty, or Childish Comments
- Never write comments that merely restate what the code obviously does:
  ```python
  # ❌ FORBIDDEN (AI Slop)
  # Create a variable to hold post id
  post_id = get_post()
  # Loop through all packages in list
  for pkg in packages:
      # Check if package is valid
      if pkg.is_valid:
          # Call publish function
          publish(pkg)
  # Voila! Everything is done
  ```
- Never write conversational, chatty, or self-narrating comments:
  - ❌ `# Now we need to carefully check if the session is alive...`
  - ❌ `# Let's go ahead and parse the JSON response here`
  - ❌ `# This little helper will make magic happen`
  - ❌ `# Hopefully FFmpeg doesn't crash here!`
- **The Rule for Comments:** Only write comments that explain **WHY** non-obvious code exists — such as FFmpeg audio track synchronization, Temporal replay determinism, or subtitle bounding box calculations.

---

### ❌ 3. No Incomplete Stubs or Placeholder Code
- Never leave lazy placeholders in submitted code:
  - ❌ `# TODO: implement this later`
  - ❌ `# Add logic here`
  - ❌ `pass  # placeholder`
  - ❌ `return None  # mock response`
- Never hallucinate fallback values or introduce fake mock data in production paths. Every code path must be fully implemented, typed, and testable.

---

### ❌ 4. No Trivial Helper Bloat
- Do not create tiny one-line wrapper functions that wrap standard Python or JavaScript calls without adding value (e.g. `def check_if_empty(lst): return len(lst) == 0`).
- Do not invent custom utilities when standard library modules (`pathlib`, `typing`, `functools`, `dataclasses`) or framework utilities (`pydantic`, `sqlalchemy`, `clsx`, `tailwind-merge`) already provide robust solutions.

---

## 2. Enterprise Production Standards

### ✅ 1. Robust Type Annotations
- **Python (FastAPI & Engine)**: Every function, method, and route must have complete type hints and return signatures:
  ```python
  async def generate_post(
      request: PostGenerateRequest,
      db: AsyncSession = Depends(get_db_session)
  ) -> PostGenerateResponse:
      ...
  ```
- **TypeScript (Next.js)**: Strong interfaces and types. Avoid `any` at all costs. Use discriminated unions for status states and package modes.

### ✅ 2. Clean, Professional Docstrings (PEP 257 / Google Style)
Docstrings must be concise, informative, and focused on parameters, return values, exceptions, and side effects.
