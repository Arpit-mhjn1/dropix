# Project Memory & Session Context — Dropix

> **Last Updated:** 2026-12-27  
> **Current Phase:** Documentation Baseline Initialized (`docs/` Created — Plan Ready at 0% in `TASKS.md`)  
> **Overall Progress %:** `0%` (per `docs/TASKS.md` initialized task tracker; existing codebase baseline live on Render)  
> **Project Status:** Active Development / Portfolio Ready

![Dropix Memory & Status Telemetry](./assets/memory-status-cards.svg)

---

## 1. Current Status

- [x] Core Flask application (`app.py`), SQLAlchemy schema (`models.py`), and 7 responsive Jinja2 templates live in `dropix/`.
- [x] UI refactored to **White (`#FFFFFF`) / Graphite (`#1B1B1A`) / Klein Blue (`#1F3BFF`)** + **Manrope** font + layered **Glassmorphism** + shared **3D Molecular DNA Canvas** (`static/js/dna-bg.js`).
- [x] Landing page updated with **3-card Bento Feature Showcase** (*Clean File Upload & Sync*, *Security Vault*, *Speed & Global Edge*).
- [x] Authenticated `Home` navigation & `Remember me` session persistence verified.
- [x] Single-source-of-truth `docs/` suite (`PRD.md`, `ARCHITECTURE.md`, `DESIGN.md`, `RULES.md`, `TASKS.md`, `MEMORY.md`) created.
- [ ] Migrate storage & database off ephemeral Render disk (PostgreSQL + S3).

---

## 2. Completed Tasks

| # | Task | Completed On | Notes |
| :---: | :--- | :---: | :--- |
| — | *None recorded in initialized `TASKS.md` tracker yet* | — | `TASKS.md` is initialized at `0%` (`0/36`); mark Phase 1–8 items as checked off or begin Phase 9 enhancements next |

---

## 3. In Progress

| # | Task | Started On | Expected Completion | Notes |
| :---: | :--- | :---: | :---: | :--- |
| — | *No active task currently in flight* | — | — | Awaiting next priority selection from `docs/TASKS.md` |

---

## 4. Upcoming Tasks

1. **9.3 — Security & Quota Hardening:** Enforce the `5 GB` storage quota check inside `POST /upload`, load `SECRET_KEY` and admin credentials strictly from `.env`, and add CSRF tokens (`Flask-WTF`).
2. **9.1 — PostgreSQL Migration:** Configure `SQLALCHEMY_DATABASE_URI` via environment variables for persistent relational data.
3. **9.2 — Cloud Object Storage (S3/R2):** Offload `uploads/` binary storage to S3-compatible buckets with presigned downloads.
4. **9.4 — Folders & File Actions:** Add `Folder` table, file rename endpoint, and soft-delete Recycle Bin.

---

## 5. Important Context

- **Repository Location:** `C:\Users\mahaj\.gemini\antigravity\scratch\dropix` (`https://github.com/Arpit-mhjn1/dropix.git`, branch `main`).
- **Live Render Deployment:** `https://dropix-6267.onrender.com/`.
- **Design System Snapshot:** Active site uses **White (`#FFFFFF`) / Graphite (`#1B1B1A`) / Klein Blue (`#1F3BFF`)** + **Manrope** (`300`–`800`). An exploratory *Minimalist Swiss (Warm Paper `#F7F7F5` & Signal Orange `#FF4F17`)* visual artifact (`swiss_palette_preview.html`) was reviewed on `2026-12-22`, and the user chose to **keep the current Klein Blue + Graphite design**.
- **Design Tool References:**
  - Canva App Preview Presentation Mockup (`DAHecNBMs7Q`): `https://canva.link/wu79mm2f0o8q845`
  - Blank Figma Design File (`Dropix App Preview Redesign`): `https://www.figma.com/design/uyewP5528cpDLl5sZnOBTw` (Figma MCP hit Starter plan limit during component generation).
- **Tailwind Color Guardrail:** `graphite` in `templates/base.html` defines `300`–`950` only (no `graphite-200`); use `neutral-200` / `white` for light dark-mode text (`dark:text-neutral-200`).

---

## 6. Known Issues

- **Ephemeral Render Storage:** Free-tier Render containers discard `instance/dropix.db` and `uploads/` upon sleep, restart, or redeploy until PostgreSQL and S3 are integrated.
- **UI-Only Bento Toggles & Placeholder Controls:** The Security Vault toggles on the landing page Bento grid, `Upgrade Plan` links, `Forgot password?`, and Google/GitHub buttons on `login.html` are currently frontend showcase elements without wired backend routes.
- **Hardcoded App Config Defaults:** `app.py` currently sets fallback `SECRET_KEY = 'super-secret-key-dropix'` and seeds `admin@dropix.com` (`admin123`) when no admin exists; override in production `.env`.

---

## 7. Decisions & Notes

- **2026-12-22 — Extracted Shared DNA Renderer (`static/js/dna-bg.js`):** Consolidated 3D B-DNA canvas logic from `index.html` into a reusable module shared by `index.html` (constrained above `#hero-app-preview`) and `dashboard.html` (full-viewport behind `.glass` panels).
- **2026-12-22 — Bento Showcase Over Full Dashboard Mockup:** Replaced dense wireframe workspace preview on `/` with 3 focused Bento cards so mobile viewports stay readable without truncation.
- **2026-12-22 — Preserved Authenticated Home Route:** Removed redirect-on-authenticated from `GET /` so logged-in users can revisit the landing page via `Home` buttons while maintaining their active session.

---

## 8. Useful Links

- **Live App:** https://dropix-6267.onrender.com/
- **GitHub Repo:** https://github.com/Arpit-mhjn1/dropix
- **Canva Mockup:** https://canva.link/wu79mm2f0o8q845
- **Figma File:** https://www.figma.com/design/uyewP5528cpDLl5sZnOBTw
- **Core Specs:** [PRD.md](./PRD.md) | [ARCHITECTURE.md](./ARCHITECTURE.md) | [DESIGN.md](./DESIGN.md) | [RULES.md](./RULES.md) | [TASKS.md](./TASKS.md)

---

## 9. Next Steps

1. Review `docs/` files and confirm whether to keep `TASKS.md` initialized at `0%` or mark completed MVP phases (`Phases 1–8`) as `Completed`.
2. Tackle **Task 9.3** (env-based `SECRET_KEY`, CSRF protection, server-side `5 GB` quota check) followed by **Tasks 9.1 & 9.2** (PostgreSQL + S3) for persistent production storage.
3. Commit and push the new `docs/` folder to `origin/main` when ready.

---

## 10. Change Log

| Date | Author | Summary |
| :--- | :--- | :--- |
| `2026-12-27` | Arpit Website & App Studio | Created complete `docs/` suite (`PRD.md`, `ARCHITECTURE.md`, `DESIGN.md`, `RULES.md`, `TASKS.md`, `MEMORY.md`) with visual SVG cards in `docs/assets/` |
