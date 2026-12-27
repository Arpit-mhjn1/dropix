# System Architecture — Dropix

> **Project:** Dropix — Secure Cloud File Sharing Platform  
> **Version:** 1.0.0  
> **Last Updated:** 2026-12-27

![Dropix Architecture Diagram](./assets/architecture-cards.svg)

---

## 1. High-Level Architecture

Dropix follows a **Server-Side Rendered (SSR) Monolithic MVC-style Architecture** powered by Flask and Jinja2, enhanced with reactive client-side state via Alpine.js and an HTML5 `<canvas>` 3D DNA renderer.

```mermaid
flowchart LR
    C["Client Browser<br/>(Tailwind CDN + Alpine.js + dna-bg.js)"]
    FE["Jinja2 SSR Templates<br/>(base, index, login, register, dashboard, admin, shared)"]
    API["Flask Application (app.py)<br/>Gunicorn WSGI Server"]
    AUTH["Flask-Login & Werkzeug<br/>(Session Cookies + pbkdf2:sha256)"]
    DB[("SQLAlchemy ORM<br/>instance/dropix.db (SQLite)")]
    DISK[("Local File Storage<br/>uploads/<uuid>_<filename>")]

    C -->|HTTPS Requests / Forms / Fetch POST| API
    API -->|Renders HTML + Context| FE
    FE -->|HTML Response + Static JS| C
    API --> AUTH
    API --> DB
    API --> DISK
```

---

## 2. Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend Markup** | HTML5 + Jinja2 Templates | Server-rendered page layouts, template inheritance (`base.html`), and role-aware conditional UI |
| **Styling** | Tailwind CSS (`cdn.tailwindcss.com`) | Utility-first styling, Glassmorphism (`backdrop-blur`), custom tokens (`klein`, `graphite`), and class-based Dark Mode |
| **Client Interactivity** | Alpine.js v3 (`cdn.jsdelivr.net`) | Reactive search, category filtering, Bento tabs/toggles, share modal, flash dismissal, and dark mode persistence |
| **Typography & Icons** | Google Fonts (`Manrope`) + FontAwesome `6.4.0` | Geometric UI typography (`300`–`800` weights) and consistent vector iconography |
| **2D/3D Canvas Graphics** | Vanilla JS (`static/js/dna-bg.js`) | Depth-sorted 3D molecular B-DNA sphere-cluster background on Landing and Dashboard pages |
| **Backend Framework** | Python 3.x + Flask (`>=2.3.0`) | HTTP routing, request handling, file streaming (`send_from_directory`), and JSON `/share/<id>` endpoint |
| **ORM & Database** | Flask-SQLAlchemy (`>=3.0.0`) + SQLite | Relational persistence for `User` and `File` models (`instance/dropix.db`) |
| **Authentication & Security** | Flask-Login (`>=0.6.2`) + Werkzeug (`>=3.0.0`) | Session cookie management (`remember` support), `@login_required`, `pbkdf2:sha256` hashing, `secure_filename()` |
| **Production WSGI & Config** | Gunicorn (`>=21.2.0`) + `python-dotenv` | Multi-worker production HTTP serving on Render (`gunicorn app:app`) and `.env` loading |

---

## 3. Folder Structure

Current repository layout incorporating the centralized `docs/` source of truth:

```text
dropix/
├── app.py                        # Flask app initialization, routes, auth, upload/download/share/admin handlers
├── models.py                     # SQLAlchemy models (User, File) and UUID share-link generator
├── requirements.txt              # Python production dependencies
├── README.md                     # Public repository overview & quickstart
├── .gitignore                    # Excludes venv/, __pycache__/, *.pyc, .env, dropix.db, uploads/
│
├── docs/                         # Single source of truth documentation
│   ├── PRD.md                    # Product Requirements Document
│   ├── ARCHITECTURE.md           # System Architecture & Database Schema
│   ├── DESIGN.md                 # Design System & UI Component Specs
│   ├── RULES.md                  # Engineering & AI Collaboration Guardrails
│   ├── TASKS.md                  # Phased Development Plan
│   ├── MEMORY.md                 # Living Session Handoff & Context
│   └── assets/                   # Embedded visual SVG cards
│
├── static/
│   └── js/
│       └── dna-bg.js             # Shared 3D molecular DNA canvas renderer
│
├── templates/
│   ├── base.html                 # Master layout: Tailwind config, Manrope font, Glassmorphism backdrop, Navbar, Footer
│   ├── index.html                # Landing page: Hero, DNA canvas, 3-card Bento Showcase, Features, CTA
│   ├── login.html                # Sign-in form with Remember Me and password visibility toggle
│   ├── register.html             # Account registration form
│   ├── dashboard.html            # Authenticated user workspace (storage gauge, drag-drop upload, filter table, share modal)
│   ├── admin.html                # Admin monitoring dashboard (user/file/storage stats, recent users & uploads)
│   └── shared.html               # Standalone public download view for shared links
│
├── instance/
│   └── dropix.db                 # Auto-created SQLite database (gitignored)
└── uploads/                      # Auto-created local binary storage directory (gitignored)
```

---

## 4. Data Flow

### A. Authentication & Home Navigation Lifecycle
1. User submits `POST /login` with `email`, `password`, and optional `remember-me`.
2. `app.py` queries `User.query.filter_by(email=email).first()` and validates via `check_password_hash(user.password, password)`.
3. `login_user(user, remember=bool(request.form.get('remember-me')))` sets the session cookie.
4. Role redirect routes `admin` → `/admin` and standard `user` → `/dashboard`.
5. Clicking **Home** (`GET /`) renders `index.html` without logging out or redirecting back, preserving session state (`Open Dashboard` CTA remains available).

### B. File Upload Lifecycle (`POST /upload`)
1. Authenticated user clicks **Upload** or drops a file onto the dropzone in `dashboard.html` (capped at `MAX_CONTENT_LENGTH = 500 MB`).
2. `app.py` checks `'file' in request.files` and non-empty `file.filename`.
3. `secure_filename(file.filename)` sanitizes the name; `uuid.uuid4().hex` is prepended (`<hex>_<original_filename>`) to prevent disk collisions.
4. Binary file saves to `uploads/<unique_filename>`; byte size (`os.path.getsize`) and extension are computed.
5. `File` row is inserted into `instance/dropix.db` linked to `current_user.id`, and user redirects to `/dashboard`.

### C. File Sharing & Public Download Lifecycle
1. Owner clicks **Share** on a file row in `dashboard.html`, triggering `fetch('/share/<file_id>', { method: 'POST' })`.
2. `share_file()` verifies `file.user_id == current_user.id` (`403` otherwise) and calls `file.generate_share_link()`, generating and committing a UUID4 string if not yet set.
3. Server returns JSON `{ "share_url": "https://<host>/s/<uuid>" }`; Alpine.js opens the Share Modal.
4. Anyone visiting `GET /s/<share_link>` sees `shared.html` with filename, formatted size, and owner username, and can download via `GET /s/<share_link>/download`.

### D. File Deletion & Admin Monitoring Lifecycle
1. Authenticated owner or admin submits `POST /delete/<file_id>`. After ownership/admin verification (`403` on unauthorized), `os.remove()` deletes the disk file (if present) and `db.session.delete(file)` removes the DB record.
2. Admin visiting `GET /admin` (`current_user.role == 'admin'`) aggregates `User.query.count()`, `File.query.count()`, total storage bytes, 5 latest users, and 10 latest uploads.

---

## 5. Database Schema Overview

Defined in `models.py` using Flask-SQLAlchemy:

### `user` (`User`)
| Column | Type | Constraints | Notes |
| :--- | :--- | :--- | :--- |
| `id` | `Integer` | `PRIMARY KEY` | Auto-increment user identifier |
| `username` | `String(150)` | `UNIQUE, NOT NULL` | Display handle and avatar initial source |
| `email` | `String(150)` | `UNIQUE, NOT NULL` | Login identifier |
| `password` | `String(150)` | `NOT NULL` | `pbkdf2:sha256` password hash |
| `role` | `String(50)` | `DEFAULT 'user'` | `'user'` or `'admin'` |
| `created_at` | `DateTime` | `DEFAULT utcnow` | Registration timestamp |
| *Relationship* | `files` | `1 : N` → `File` | `backref='owner', lazy=True` |

### `file` (`File`)
| Column | Type | Constraints | Notes |
| :--- | :--- | :--- | :--- |
| `id` | `Integer` | `PRIMARY KEY` | File record ID |
| `filename` | `String(255)` | `NOT NULL` | Disk filename (`<uuid4_hex>_<secure_name>`) |
| `original_filename` | `String(255)` | `NOT NULL` | Sanitized user-facing filename |
| `file_size` | `Integer` | `NOT NULL` | Payload size in bytes |
| `file_type` | `String(50)` | `NOT NULL` | Lowercase extension (`pdf`, `png`, `zip`, etc.) |
| `upload_date` | `DateTime` | `DEFAULT utcnow` | Upload timestamp |
| `is_public` | `Boolean` | `DEFAULT False` | Reserved privacy flag |
| `share_link` | `String(100)` | `UNIQUE, NULLABLE` | UUID4 token for `/s/<share_link>` |
| `user_id` | `Integer` | `FK -> user.id, NOT NULL` | Owning user reference |

---

## 6. Key Architectural Decisions

- **Flask + Jinja2 + Alpine.js over Separate SPA + REST API:** Reduces deployment complexity, avoids CORS overhead, and enables instant SSR page loads on a single Render web service while keeping dashboard interactions smooth.
- **CDN Tailwind CSS + `<style type="text/tailwindcss">`:** Eliminates a Node build pipeline during rapid iteration while enabling custom theme tokens (`klein`, `graphite`, `primary`) and `@apply` utility classes.
- **Shared Static 3D DNA Module (`static/js/dna-bg.js`):** Keeps ~400 lines of offscreen-sprite 3D canvas code DRY across `index.html` and `dashboard.html`, supporting parameterized anchor bounds (`anchorId: 'hero-app-preview'`) and live Dark Mode `MutationObserver` updates.
- **UUID-Prefixed Storage Filenames:** Eliminates file collisions across users and avoids exposing raw internal filenames on public `/s/<share_link>` URLs.

---

## 7. Security Considerations

- **Password Hashing:** `werkzeug.security.generate_password_hash(..., method='pbkdf2:sha256')` and `check_password_hash()`.
- **Route & Ownership Protection:** `@login_required` on `/dashboard`, `/admin`, `/upload`, `/download/<id>`, `/delete/<id>`, `/share/<id>`; explicit `file.user_id != current_user.id` and `current_user.role != 'admin'` checks returning HTTP `403`.
- **Upload Safety:** `werkzeug.utils.secure_filename()` prevents directory traversal (`../`) attacks, and `MAX_CONTENT_LENGTH` caps single uploads at `500 MB`.
- **Production Hardening Required:** Replace hardcoded fallback `SECRET_KEY` and seeded admin password in `app.py` with environment variables loaded via `python-dotenv` before sensitive production use, and add CSRF protection (`Flask-WTF`) on POST forms.

---

## 8. Scalability & Future Plans

1. **Database Upgrade:** Migrate SQLite → managed **PostgreSQL** (`DATABASE_URL`) so concurrent Gunicorn workers do not encounter SQLite write locks.
2. **External Object Storage:** Replace local `uploads/` writes with **AWS S3 / Cloudflare R2 / Supabase Storage** presigned URLs to eliminate Render ephemeral disk resets and offload bandwidth from Flask workers.
3. **Static Asset Bundling:** Compile Tailwind CSS locally for zero-CDN runtime latency and sub-second FCP.

---

## 9. External Services & Integrations

| Service | Usage | Status |
| :--- | :--- | :--- |
| **Render** | Cloud web hosting (`gunicorn app:app`) connected to GitHub `main` | Active (`https://dropix-6267.onrender.com/`) |
| **GitHub** | Source control (`Arpit-mhjn1/dropix`) & CI trigger for Render | Active |
| **CDN Providers** | Tailwind CDN, Alpine.js CDN, FontAwesome 6.4.0, Google Fonts (`Manrope`) | Active |
| **Canva** | Design showcase asset (`Dropix App Preview`) | Reference Asset Created |

---

## 10. Environment Setup

### Recommended `.env` Variables
```ini
FLASK_APP=app.py
FLASK_ENV=development
SECRET_KEY=replace-with-cryptographically-random-hex
DATABASE_URL=sqlite:///dropix.db
ADMIN_EMAIL=admin@dropix.com
ADMIN_PASSWORD=change-me-in-production
```

### Local Run Steps (Windows PowerShell)
```powershell
cd C:\Users\mahaj\.gemini\antigravity\scratch\dropix
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python app.py
```
Access the app locally at `http://127.0.0.1:5000`. Production start command: `gunicorn app:app`.

---

## 11. Summary

Dropix is architected as a clean, low-overhead Flask monolith with relational metadata in SQLAlchemy, binary payload storage in `uploads/`, and a reactive Glassmorphism + 3D Canvas frontend. Its clear separation between `app.py` (routes/auth), `models.py` (schema), `templates/` (views), and `static/js/dna-bg.js` (shared visual engine) allows rapid local iteration while preserving a straightforward migration path to PostgreSQL and S3-compatible storage.
