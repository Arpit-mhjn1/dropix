# Product Requirements Document (PRD) — Dropix

> **Version:** 1.0.0  
> **Date:** 2026-12-27  
> **Author:** Arpit Mahajan (Arpit Website & App Studio)  
> **Status:** Active  
> **Target Launch:** Production Demo Live (`https://dropix-6267.onrender.com/`)

![Dropix Core Product Pillars](./assets/prd-overview-cards.svg)

---

## 1. Product Overview

**Dropix** is a full-stack, responsive cloud file-sharing and storage web application built with Python Flask, SQLAlchemy, Tailwind CSS, and Alpine.js. It provides individual users with a streamlined workspace to upload, search, filter, download, delete, and share files via unique public links, alongside a dedicated Admin Panel for system-wide monitoring of users, uploaded files, and storage utilization.

Dropix pairs practical file management with a high-craft **White (`#FFFFFF`), Graphite (`#1B1B1A`), and Klein Blue (`#1F3BFF`)** Glassmorphism interface, **Manrope** typography, an interactive 3-card **Bento Feature Showcase**, and a shared **3D Molecular DNA** canvas background (`static/js/dna-bg.js`).

---

## 2. Problem Statement

Individuals, freelancers, students, and small teams frequently need a lightweight, self-hosted or custom-branded cloud storage portal to store assets and distribute download links quickly without bloated enterprise complexity or cluttered ad-heavy file hosts. Dropix solves this by providing:
- A clean, frictionless interface for uploading and organizing personal files up to a 5 GB free quota.
- One-click unique public share URLs (`/s/<share_link>`) that work for recipients without requiring recipient accounts.
- Role-based administrative visibility into total registered users, uploaded files, and aggregate storage consumption.

---

## 3. Goals

- Deliver an intuitive, responsive SaaS-grade UI supporting both Light and Dark modes.
- Enable secure user registration, login, `Remember me` session persistence, and role-based access (`user` vs. `admin`).
- Support collision-safe file uploads (up to `500 MB` per upload within a `5 GB` per-user storage limit), instant downloads, and file deletion.
- Provide instant one-click shareable link generation and a clean public download page.
- Give administrators a dedicated dashboard (`/admin`) displaying platform counts, total storage usage, recent users, and recent uploads.
- Maintain a clean, modular Flask + Jinja2 codebase ready for deployment via Gunicorn on Render.

---

## 4. Target Users

| Persona | Demographics & Context | Tech Familiarity | Core Needs |
| :--- | :--- | :--- | :--- |
| **Everyday Cloud User** | Students, creators, freelancers sharing documents, images, and archives | Low to Moderate | Simple drag-and-drop uploads, fast search/category filtering, clear storage bar, and one-click share links |
| **Platform Administrator** | Site owner / operator managing the Dropix instance | Moderate to High | Real-time counts of users, total files, and storage usage, plus visibility into recent sign-ups and uploads |
| **External Link Recipient** | Clients, peers, or collaborators receiving a shared URL | Any | Fast, account-free file preview metadata (name, size, owner) and direct download via `/s/<share_link>` |
| **UI/UX & Recruiter Reviewer** | Design/engineering reviewers evaluating portfolio quality | High | Cohesive typography (`Manrope`), responsive layout, dark mode, Glassmorphism polish, and interactive showcase elements |

---

## 5. Core Features (MVP)

1. **Landing Page & Bento Feature Showcase (`/`):**
   - Responsive marketing hero featuring `Manrope` typography, 3D molecular DNA background constrained above the fold, and a 3-card Bento Grid (*Clean File Upload & Sync*, *Security Vault*, *Speed & Global Edge*).
   - Feature overview cards, CTA banner, and Glassmorphism navigation bar with Light/Dark mode persistence.
2. **User Authentication & Session Persistence (`/login`, `/register`, `/logout`):**
   - Registration with unique username/email validation and `pbkdf2:sha256` password hashing (`Werkzeug`).
   - Session management via `Flask-Login` with `Remember me` support and seamless `Home` ↔ `Dashboard` navigation while staying logged in.
3. **User File Management Dashboard (`/dashboard`):**
   - Drag-and-drop and click-to-upload form (`POST /upload`, max `500 MB` per file) with UUID-prefixed filenames.
   - Real-time client-side search and category filters (`All Files`, `Images`, `Documents`, `Videos`) powered by Alpine.js.
   - `5 GB` per-user storage usage tracker, authenticated file downloads (`/download/<file_id>`), and deletion (`/delete/<file_id>`).
4. **Unique Public Share Links (`/share/<file_id>`, `/s/<share_link>`, `/s/<share_link>/download`):**
   - Generates a unique UUID4 `share_link` on `File` records via `POST /share/<file_id>` and displays a copy-to-clipboard modal.
   - Dedicated public download page (`templates/shared.html`) showing filename, size, and owner username.
5. **Admin Monitoring Panel (`/admin`):**
   - Role-restricted dashboard (`current_user.role == 'admin'`, `403` otherwise).
   - Displays Total Users, Total Files, Total Storage Used, the 5 most recent users, and the 10 most recent uploads.
6. **Theme & Visual Experience (`base.html`, `static/js/dna-bg.js`):**
   - Persistent Light/Dark mode stored in `localStorage`.
   - Shared 3D molecular DNA canvas renderer across the landing page and user dashboard.

---

## 6. Out of Scope (for MVP)

- Custom nested folders and folder tree CRUD in the database.
- File renaming, Recycle Bin / soft delete, and file expiration timestamps.
- Multi-user payments / subscription billing (Stripe or Razorpay checkout).
- OAuth social sign-in flows (Google / GitHub login buttons in `login.html` are UI placeholders in MVP).
- Email verification, OTP password reset, and automated virus scanning.
- External object storage (AWS S3 / Supabase Storage) and managed PostgreSQL (deferred to post-MVP production scaling).

---

## 7. Success Metrics

| Metric | Target | Measurement Method |
| :--- | :--- | :--- |
| **Core Page Availability** | `HTTP 200` on `/`, `/login`, `/register`, `/s/<share_link>` | Flask test client & Render health checks |
| **Upload Success Rate** | 100% of valid files ≤ `500 MB` persist to disk + `File` table | Route verification & `uploads/` integrity |
| **Auth Enforcement** | `401/302` for unauthenticated private routes; `403` on unauthorized downloads/admin | Automated route checks |
| **Responsive Usability** | Zero horizontal overflow from `360px` mobile to `1440px+` desktop | Cross-viewport inspection |
| **Theme Consistency** | 100% contrast & readability in both Light (`#FFFFFF`) and Dark (`#1B1B1A`) modes | Visual QA across all 7 templates |

---

## 8. Future Enhancements

- **Managed PostgreSQL Migration:** Swap local SQLite (`instance/dropix.db`) for PostgreSQL via `SQLALCHEMY_DATABASE_URI` env configuration.
- **Cloud Object Storage (S3 / R2):** Stream uploads/downloads via `boto3` instead of local `uploads/` disk to eliminate ephemeral storage resets on Render.
- **Folder Hierarchy & File Operations:** Add `Folder` table, file renaming, move-to-folder, and soft-delete Recycle Bin.
- **Advanced Sharing Controls:** Link expiration dates, optional password-protected public links, and QR share codes.
- **Subscription Billing & OAuth:** Integrate Stripe/Razorpay storage tiers and Google/GitHub OAuth login.

---

## 9. Assumptions

- Single-instance Flask/Gunicorn deployment is sufficient for MVP portfolio/demo traffic.
- Modern browsers with HTML5 `<canvas>`, CSS `backdrop-filter`, and JavaScript enabled are used (with `prefers-reduced-motion` fallback for DNA animation).
- Free-tier Render hosting may restart containers and wipe local ephemeral disk files (`dropix.db` and `uploads/`) until external storage and Postgres are enabled.

---

## 10. Risks & Mitigations

| Risk | Impact | Likelihood | Mitigation |
| :--- | :--- | :--- | :--- |
| **Render Ephemeral Storage Loss** | Uploaded files and SQLite records reset on redeploy/sleep | High | Document clear warning; prioritize Phase 9 migration to PostgreSQL + AWS S3 |
| **Hardcoded Fallback Secret Key / Admin Seed** | Weak session or default admin exposure if left unchanged in production | Medium | Move `SECRET_KEY` and admin seed credentials to `.env` environment variables (documented in `ARCHITECTURE.md` & `RULES.md`) |
| **CDN Dependency Outage** | Tailwind CSS, Alpine.js, FontAwesome, or Manrope font fail to load offline | Low | Pin CDN versions and plan future local/bundled Tailwind build if offline resilience is needed |
| **Missing Server-Side Quota Enforcement** | `5 GB` quota is currently computed for UI display in `dashboard()`, not blocked in `upload_file()` | Medium | Enforce aggregate user quota check inside `POST /upload` in upcoming hardening task |

---

## 11. Stakeholders

- **Product Owner & Lead Designer:** Arpit Mahajan (Arpit Website & App Studio)
- **Engineering & Architecture:** Dropix Development Team / AI Coding Assistants
- **End Users:** Cloud storage users, shared-link recipients, and portfolio reviewers

---

## 12. Revision History

| Version | Date | Author | Summary of Changes |
| :--- | :--- | :--- | :--- |
| `1.0.0` | `2026-12-27` | Arpit Website & App Studio | Initial comprehensive PRD aligning with the live Dropix codebase and visual system |
