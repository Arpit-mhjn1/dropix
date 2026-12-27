# Task Breakdown & Development Plan — Dropix

> **Project:** Dropix — Secure Cloud File Sharing Platform  
> **Initialized:** 2026-12-27

![Dropix 9-Phase Roadmap](./assets/tasks-roadmap-cards.svg)

---

## Progress Summary

| Metric | Count | Percentage |
| :--- | :---: | :---: |
| **Total Tasks** | `36` | `100%` |
| **Completed** | `0` | `0%` |
| **In Progress** | `0` | `0%` |
| **Not Started** | `36` | `100%` |

---

## Phase 1: Project Setup

| # | Task | Priority | Status | Notes |
| :---: | :--- | :---: | :---: | :--- |
| 1.1 | Initialize Flask repository, Python `venv`, and `requirements.txt` (`Flask`, `SQLAlchemy`, `Flask-Login`, `Gunicorn`) | High | Not Started | Target file: `requirements.txt` |
| 1.2 | Configure `.gitignore` to exclude `venv/`, `__pycache__/`, `.env`, `dropix.db`, and `uploads/` | High | Not Started | Prevent leaking binaries/secrets |
| 1.3 | Configure environment variables (`SECRET_KEY`, `SQLALCHEMY_DATABASE_URI`, `UPLOAD_FOLDER`, `MAX_CONTENT_LENGTH`) | High | Not Started | Load via `python-dotenv` in `app.py` |
| 1.4 | Define `User` and `File` SQLAlchemy models with `db.create_all()` bootstrap and default admin seed | High | Not Started | Target file: `models.py` |

---

## Phase 2: Authentication

| # | Task | Priority | Status | Notes |
| :---: | :--- | :---: | :---: | :--- |
| 2.1 | Implement `GET/POST /register` with duplicate email/username checks and `pbkdf2:sha256` hashing | High | Not Started | Renders `templates/register.html` |
| 2.2 | Implement `GET/POST /login` with `Flask-Login`, role-based redirect, and `Remember me` persistence | High | Not Started | Renders `templates/login.html` |
| 2.3 | Implement `@login_required` `GET /logout` route clearing session and redirecting to `/` | High | Not Started | Target: `app.py` |
| 2.4 | Allow authenticated users to visit `GET /` (`Home`) with session intact and add `Home` buttons post-login | Medium | Not Started | Update `app.py`, `base.html`, `dashboard.html`, `admin.html` |

---

## Phase 3: File Upload & Management

| # | Task | Priority | Status | Notes |
| :---: | :--- | :---: | :---: | :--- |
| 3.1 | Build `GET /dashboard` displaying user files, formatted sizes, and `5 GB` storage usage calculation | High | Not Started | Target: `app.py` & `dashboard.html` |
| 3.2 | Implement `POST /upload` with `secure_filename()`, UUID prefixing, `500 MB` limit, and DB persistence | High | Not Started | Store binary payloads in `uploads/` |
| 3.3 | Build drag-and-drop upload zone, search bar, and category filter (`All`, `Images`, `Documents`, `Videos`) | High | Not Started | Alpine.js client-side filtering |
| 3.4 | Implement owner-guarded `GET /download/<file_id>` and `POST /delete/<file_id>` with disk cleanup | High | Not Started | Enforce `403` on unauthorized user |

---

## Phase 4: Secure File Sharing

| # | Task | Priority | Status | Notes |
| :---: | :--- | :---: | :---: | :--- |
| 4.1 | Add `File.generate_share_link()` UUID4 generator method in `models.py` | High | Not Started | Idempotent unique token creation |
| 4.2 | Implement `POST /share/<file_id>` JSON endpoint returning external share URL | High | Not Started | Owner-only `403` check |
| 4.3 | Build Alpine.js Share Modal with one-click copy-to-clipboard button in `dashboard.html` | Medium | Not Started | Instant `Copied!` state feedback |
| 4.4 | Implement public `GET /s/<share_link>` and `GET /s/<share_link>/download` routes with `shared.html` | High | Not Started | No login required for recipients |

---

## Phase 5: Admin Monitoring Panel

| # | Task | Priority | Status | Notes |
| :---: | :--- | :---: | :---: | :--- |
| 5.1 | Implement `GET /admin` guarded strictly to `current_user.role == 'admin'` (`abort(403)` otherwise) | High | Not Started | Redirect admins from `/dashboard` |
| 5.2 | Aggregate Total Users, Total Files, and Total Storage metrics for KPI cards | Medium | Not Started | Render in `templates/admin.html` |
| 5.3 | Render Recent Users (top 5) and Recent Uploads (top 10) monitoring tables | Medium | Not Started | Include user role pill badges |

---

## Phase 6: UI/UX Polish

| # | Task | Priority | Status | Notes |
| :---: | :--- | :---: | :---: | :--- |
| 6.1 | Configure **White / Graphite (`#1B1B1A`) / Klein Blue (`#1F3BFF`)** palette & **Manrope** font in `base.html` | High | Not Started | Enable `<style type="text/tailwindcss">` |
| 6.2 | Implement layered Glassmorphism ambient orbs, frosted `.glass` cards, and `localStorage` Dark Mode toggle | High | Not Started | Sync across all 7 templates |
| 6.3 | Build shared 3D molecular DNA background renderer (`static/js/dna-bg.js`) for Hero and Dashboard | Medium | Not Started | Depth-sorted spheres & `prefers-reduced-motion` |
| 6.4 | Build responsive 3-card Bento Feature Showcase in `index.html` (*Upload & Sync*, *Security Vault*, *Edge Latency*) | High | Not Started | Replace static wireframe mockup |
| 6.5 | Update site-wide footer branding (`Arpit Website & App Studio`) and mobile navbar accessibility | Low | Not Started | Target: `templates/base.html` |

---

## Phase 7: Testing

| # | Task | Priority | Status | Notes |
| :---: | :--- | :---: | :---: | :--- |
| 7.1 | Verify all 7 Jinja2 templates compile cleanly with zero syntax errors | High | Not Started | `app.jinja_env.get_template(...)` |
| 7.2 | Run Flask `test_client()` route checks on `/`, `/login`, `/register`, `/admin`, and `/s/<share_link>` | High | Not Started | Verify `200`/`302`/`403` responses |
| 7.3 | Run `node --check` syntax validation on `static/js/dna-bg.js` | Medium | Not Started | Ensure zero JS runtime parse issues |
| 7.4 | Manually verify Light/Dark mode contrast, mobile layout (`360px`), upload, share, and delete flows | High | Not Started | Check no horizontal scrollbars |

---

## Phase 8: Deployment

| # | Task | Priority | Status | Notes |
| :---: | :--- | :---: | :---: | :--- |
| 8.1 | Configure `gunicorn app:app` start command and verify production dependency list in `requirements.txt` | High | Not Started | Render Python web service |
| 8.2 | Connect GitHub `main` branch to Render auto-deploy (`https://dropix-6267.onrender.com/`) | High | Not Started | Confirm live HTTP `200` |
| 8.3 | Update `README.md` with live deployment link, screenshots, and `docs/` references | Low | Not Started | Keep repository documentation current |

---

## Phase 9: Future Enhancements

| # | Task | Priority | Status | Notes |
| :---: | :--- | :---: | :---: | :--- |
| 9.1 | Migrate SQLite (`dropix.db`) to managed PostgreSQL via `DATABASE_URL` | High | Not Started | Prevents ephemeral DB resets |
| 9.2 | Replace local `uploads/` storage with AWS S3 / Supabase Storage (`boto3`) | High | Not Started | Ensures permanent file persistence |
| 9.3 | Enforce server-side `5 GB` user storage quota inside `POST /upload` and add CSRF protection (`Flask-WTF`) | Medium | Not Started | Security & quota hardening |
| 9.4 | Add nested `Folder` model, file rename, and soft-delete Recycle Bin | Medium | Not Started | Expands core file manager UX |
| 9.5 | Integrate password-protected / expiring share links, QR codes, OAuth (Google/GitHub), and Stripe plans | Low | Not Started | Post-MVP SaaS scaling |

---

## Task Summary

- **Setup & Core Backend (Phases 1–5):** 19 tasks covering environment setup, authentication, file CRUD, UUID sharing, and admin monitoring.
- **Experience & Verification (Phases 6–8):** 12 tasks covering the Klein Blue/Graphite Glassmorphism UI, 3D DNA canvas, Bento showcase, automated checks, and Render deployment.
- **Scale & Post-MVP (Phase 9):** 5 tasks covering PostgreSQL, S3 object storage, security hardening, folders/recycle bin, and billing/OAuth.
