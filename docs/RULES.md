# Development Rules & Collaboration Guidelines — Dropix

> **Audience:** Human Developers & AI Coding Assistants  
> **Version:** 1.0.0  
> **Last Updated:** 2026-12-27

![Engineering & AI Guardrails](./assets/rules-guardrails-cards.svg)

---

## 1. General Principles

- [ ] **Read Core Docs First:** Before writing or refactoring code, read `docs/PRD.md`, `docs/ARCHITECTURE.md`, and `docs/DESIGN.md` to confirm scope, data schema, and color/typography tokens.
- [ ] **Prioritize Simplicity:** Implement the simplest architecture that cleanly solves the requirement. Do not introduce heavy JS build steps or external services unless approved in `PRD.md`.
- [ ] **DRY (Don't Repeat Yourself):** Shared frontend logic belongs in `static/js/` (e.g., `static/js/dna-bg.js`); shared layout chrome and Tailwind tokens belong in `templates/base.html`.
- [ ] **Small, Focused Diffs:** Keep edits tightly scoped to the requested change. Do not reformat or modify unrelated templates, routes, or existing comments/docstrings.
- [ ] **Preserve Documentation Integrity:** Keep `docs/` and `README.md` accurate whenever routes, models, or design tokens change.

---

## 2. Technology & Coding Standards

| Area | Standard | Rule / Convention |
| :--- | :--- | :--- |
| **Backend Language** | Python `3.8+` | PEP 8 naming (`snake_case` functions/variables, `PascalCase` SQLAlchemy classes), clean early returns for auth/403 guards |
| **Web Framework** | Flask `>=2.3.0` | Route handlers in `app.py`; models and DB helpers in `models.py`; Jinja2 templates in `templates/` |
| **Frontend Styling** | Tailwind CSS CDN + `<style type="text/tailwindcss">` | Always use `klein-*`, `graphite-*`, and defined neutral shades (`base.html` does **not** define `graphite-200`, use `neutral-200`) |
| **Client Scripting** | Alpine.js v3 + Vanilla ES6+ | Keep Alpine component state declarative (`x-data`); extract shared canvas/utility JS to `static/js/` |
| **Linting & Syntax Checks** | `node --check` & Python syntax/Jinja checks | Run `node --check static/js/*.js` and compile all templates via `app.jinja_env.get_template(...)` before committing |
| **Formatting** | UTF-8, 4-space indentation | 4 spaces in Python, HTML/Jinja, and JS; quote attribute strings consistently |
| **Dependencies** | `requirements.txt` | Pin minimum compatible versions cleanly; never commit `venv/` or local packages |
| **File Naming** | `snake_case.py`, `kebab-case.js`, `lowercase.html` | Keep template names matching route views (`dashboard.html`, `admin.html`, `shared.html`) |

---

## 3. Project Structure Rules

| Asset Type | Directory | Notes |
| :--- | :--- | :--- |
| **Flask Entry & Routes** | `app.py` | Keep route guards, upload handling, and WSGI entry point (`app`) cleanly organized |
| **Database Models** | `models.py` | Define all SQLAlchemy `db.Model` classes (`User`, `File`) and model methods |
| **HTML Templates** | `templates/` | Extend `base.html` for every authenticated/marketing page; `shared.html` stays standalone |
| **Static Assets & JS** | `static/js/` | Store reusable scripts (e.g., `dna-bg.js`) served via `url_for('static', ...)` |
| **Uploaded Payloads** | `uploads/` | Runtime user files only; strictly gitignored |
| **SQLite Database** | `instance/` | Runtime `dropix.db` only; strictly gitignored |
| **Project Documentation** | `docs/` & `docs/assets/` | Single source of truth (`PRD.md`, `ARCHITECTURE.md`, `DESIGN.md`, `RULES.md`, `TASKS.md`, `MEMORY.md`) |

---

## 4. UI/UX Guidelines

- **Design System Adherence:** Match `docs/DESIGN.md` — **White (`#FFFFFF`)** / **Graphite (`#1B1B1A`)** / **Klein Blue (`#1F3BFF`)** + **Manrope** font + `.glass` frosted cards.
- **No Unapproved Color Drift:** Verify every custom color token exists in `base.html` `tailwind.config` (`graphite` defines `300`–`950` only; `klein` defines `50`–`950`).
- **Dual-Mode Parity:** Test both Light Mode and Dark Mode (`body.dark`) for every UI addition, especially text contrast over the 3D DNA canvas.
- **Mobile-First & No Truncation Traps:** Keep mobile nav actions (`Home`, Dark Mode toggle) accessible below `md:` and keep critical Bento/file labels untruncated.
- **Reduced Motion Support:** Honor `prefers-reduced-motion` on any canvas or CSS animation.

---

## 5. Database & Backend Rules

- Never store plaintext passwords — hash with `generate_password_hash(..., method='pbkdf2:sha256')`.
- Always check file ownership (`file.user_id != current_user.id`) or admin privilege before serving downloads, generating share links, or deleting files.
- Keep `db.session.commit()` atomic per mutation and clean up orphaned files in `uploads/` whenever deleting a `File` record.
- Ensure `app.config['MAX_CONTENT_LENGTH']` (`500 MB`) and `secure_filename()` stay intact on all upload endpoints.

---

## 6. Authentication & Authorization

- Protect every private route with `@login_required` (`Flask-Login`).
- Enforce role-based access control on `/admin` (`if current_user.role != 'admin': abort(403)`).
- Pass `remember=bool(request.form.get('remember-me'))` on `login_user()` so user session preferences work reliably.
- Authenticated users visiting `/` (`index`) MUST retain their active session and stay on the landing page rather than being forcefully redirected away from Home.

---

## 7. API & External Services

- `POST /share/<int:file_id>` returns JSON `{ "share_url": "..." }` and enforces owner verification.
- Keep external CDN links (`Tailwind`, `Alpine.js`, `FontAwesome`, `Google Fonts Manrope`) pinned and minimal; avoid introducing blocking third-party trackers.
- Any future S3/PostgreSQL/Stripe credentials MUST be loaded via `os.environ` (`python-dotenv`), never hardcoded.

---

## 8. Security Guidelines

- **Zero Secrets in Git:** Never commit `.env`, API tokens, `dropix.db`, or real production `SECRET_KEY` values.
- **Path Traversal Prevention:** Always sanitize uploaded names with `secure_filename()` and prefix with `uuid.uuid4().hex`.
- **Safe Public Sharing:** Expose public files strictly via non-guessable UUID4 `share_link` tokens (`/s/<share_link>`), never sequential integer IDs (`/download/<id>` stays `@login_required`).
- **Destructive Actions:** Require explicit user confirmation on delete actions (`onsubmit="return confirm(...)"`).

---

## 9. Testing Requirements

Before claiming any task or PR complete:
1. Compile all Jinja2 templates in `templates/` (`app.jinja_env.get_template(...)`) to confirm zero syntax errors.
2. Run Flask `test_client()` smoke checks against `/`, `/login`, `/register` (`HTTP 200`), plus authenticated session flows (`/login` → `/` → `/dashboard` or `/admin`).
3. Validate any modified JavaScript files (`static/js/*.js` or inline `<script>`) with `node --check`.
4. Confirm `.gitignore` continues to exclude `uploads/`, `instance/`, `dropix.db`, and `.env`.

---

## 10. Git & Version Control

- **Default Branch:** `main` (auto-deploys to Render). Use short-lived feature branches (`feat/<slug>`, `fix/<slug>`) for large multi-file work, or clean atomic commits on `main`.
- **Commit Message Format (Conventional Commits):**
  - `feat: ...` — new user-facing capability
  - `fix: ...` — bug fix or dark-mode/auth regression fix
  - `docs(...): ...` — documentation updates (`docs(readme): ...`, `docs: ...`)
  - `refactor: ...` — code cleanup without behavior change (e.g., extracting `static/js/dna-bg.js`)
- **Pre-Push Sync:** Always `git fetch origin` / `git rebase origin/main` if remote has newer commits before pushing.

---

## 11. Documentation Rules

- `docs/` is the single source of truth; update `TASKS.md` and `MEMORY.md` at the end of every milestone.
- Keep `README.md` feature bullets and Project Structure diagram synchronized with actual files in the repo.
- Never document unbuilt placeholder features as completed MVP functionality.

---

## 12. AI Collaboration Guidelines

- **Inspect Before Editing:** Always read target files (`app.py`, `models.py`, `templates/*.html`) before proposing or writing edits.
- **No Hallucinations or Silent Workarounds:** Only report file paths, symbols, hex codes, and test outputs directly observed in tool output. If a tool/API hits a plan or permission limit, report it transparently instead of faking success.
- **Verify After Final Edit:** Never claim tests or renders pass unless executed *after* the last file edit.
- **Respect User Gates:** When the user asks for a design preview or plan before coding, deliver the visual/plan first and wait for confirmation.

---

## 13. Workflow

1. Review `docs/PRD.md`, `docs/ARCHITECTURE.md`, `docs/DESIGN.md`, and `docs/MEMORY.md`.
2. Pick the next prioritized item from `docs/TASKS.md` and mark it `In Progress`.
3. Implement minimal, clean, DRY changes following `RULES.md`.
4. Run Flask test-client, Jinja template compilation, and `node --check` validations.
5. Update `docs/TASKS.md` and `docs/MEMORY.md`, then commit and push cleanly.

---

## 14. Definition of Done

A task is **Done** only when:
- [ ] All acceptance criteria in `PRD.md` / `TASKS.md` are met.
- [ ] Light Mode (`#FFFFFF`) and Dark Mode (`#1B1B1A`) contrast and mobile responsiveness are verified.
- [ ] Flask test client, Jinja compilation, and JS syntax checks pass after the final edit.
- [ ] No secrets, temp artifacts, or database binaries are staged in Git.
- [ ] `docs/TASKS.md` and `docs/MEMORY.md` reflect the current state.

---

## 15. Revision History

| Version | Date | Author | Summary |
| :--- | :--- | :--- | :--- |
| `1.0.0` | `2026-12-27` | Arpit Website & App Studio | Initialized Dropix development and AI collaboration rules |
