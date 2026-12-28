# Dropix - Secure Cloud File Sharing Platform

Dropix is a premium, full-stack cloud file sharing web application. It features a modern user interface, robust authentication, seamless file management, and an administrative dashboard.

## Features

- **User Authentication:** Secure login, registration, and session management.
- **Modern Dashboard:** Upload, download, delete, and view your files in a premium interface with storage usage tracking.
- **Drag & Drop Upload:** Easy file uploading via drag and drop.
- **File Sharing:** Generate secure, unique public links to share files with anyone.
- **Admin Panel:** Separate dashboard for administrators to monitor users, files, and total storage across the platform.
- **Responsive Design:** Beautiful, fast, and mobile-friendly UI built with Tailwind CSS.
- **Dark Mode:** Built-in dark mode support.
- **3D Molecular DNA Hero & Dashboard Background:** Custom HTML5 Canvas 3D space-filling B-DNA double helix powered by a shared `static/js/dna-bg.js` renderer across both the above-the-fold hero section and the user dashboard.
- **Layered Glassmorphism UI:** Global frosted-glass ambient backdrop, translucent `backdrop-blur` cards and navigation bar, and a radial frosted veil behind the hero headline.
- **Refined Design System:** Built with a cohesive White (`#FFFFFF`), Graphite (`#1B1B1A`), and Klein Blue (`#1F3BFF`) palette paired with Google Fonts **Manrope** and bold/italic hero typography.
- **Bento-Style Feature Showcase:** 3-card responsive Bento Grid on the landing page highlighting *Clean File Upload & Sync* (untruncated file rows & segmented storage gauge), *Security Vault* (AES-256 badge, rotating key visual & interactive zero-knowledge/password-link toggles), and *Speed & Global Edge* (`14 ms` live latency sparkline).
- **Seamless Home Navigation & Session Persistence:** Authenticated `Home` navigation buttons in the navbar, user dashboard, and admin dashboard allow switching back to the landing page while keeping credentials and `Remember me` sessions active.

## Tech Stack

- **Backend:** Python, Flask, Flask-SQLAlchemy, Flask-Login, Werkzeug
- **Database:** SQLite (Easily swappable to PostgreSQL/MySQL via SQLAlchemy)
- **Frontend:** HTML5, CSS3, Tailwind CSS (via CDN), Alpine.js (via CDN), FontAwesome, Google Fonts (Manrope)

## Prerequisites

- Python 3.8+ installed on your system.

## Installation & Setup Guide

1. **Clone or Download the Repository**
   Ensure you are in the project root directory (`dropix`).

2. **Create a Virtual Environment**
   ```bash
   python -m venv venv
   ```

3. **Activate the Virtual Environment**
   - **Windows:**
     ```bash
     venv\Scripts\activate
     ```
   - **macOS / Linux:**
     ```bash
     source venv/bin/activate
     ```

4. **Install Dependencies**
   ```bash
   pip install flask flask-sqlalchemy flask-login flask-bcrypt python-dotenv werkzeug
   ```

5. **Run the Application**
   ```bash
   python app.py
   ```
   The database (`dropix.db`) and the `uploads` folder will be created automatically on the first run.
   
6. **Access the Application**
   Open your web browser and navigate to: `http://127.0.0.1:5000`

## Default Admin Credentials

An admin account is automatically created on initialization:
- **Email/Username:** 🔐
- **Password:** 🔐

*Ask The owner for email and password.*

## Project Structure

```
dropix/
│
├── app.py                 # Main application logic and routes
├── models.py              # Database models (User, File)
├── README.md              # Project overview and quickstart
│
├── docs/                  # Single source of truth documentation
│   ├── PRD.md             # Product Requirements Document
│   ├── ARCHITECTURE.md    # System architecture & database schema
│   ├── DESIGN.md          # Design system & component specs
│   ├── RULES.md           # Engineering & AI collaboration rules
│   ├── TASKS.md           # Phased development plan
│   ├── MEMORY.md          # Living session handoff & context
│   └── assets/            # Visual SVG cards embedded in docs
│
├── uploads/               # Directory where user files are securely stored
│
├── static/
│   └── js/
│       └── dna-bg.js      # Shared 3D molecular DNA canvas renderer
│
└── templates/             # HTML Templates
    ├── base.html          # Base layout, Navbar, Footer
    ├── index.html         # Landing Page
    ├── login.html         # User & Admin Login
    ├── register.html      # Account Creation
    ├── dashboard.html     # User File Management Dashboard
    ├── admin.html         # Admin Monitoring Panel
    └── shared.html        # Public File Download Page
```

## Documentation (`docs/`)

| Document | Purpose |
| :--- | :--- |
| [Product Requirements (PRD)](./docs/PRD.md) | Product overview, target users, MVP scope, metrics, and risks |
| [System Architecture](./docs/ARCHITECTURE.md) | Stack, data flows, SQLAlchemy schema, security, and `.env` setup |
| [Design System](./docs/DESIGN.md) | Klein Blue & Graphite color tokens, Manrope typography, Glassmorphism, and Dark Mode |
| [Collaboration Rules](./docs/RULES.md) | Coding standards, RBAC/security guardrails, testing, and AI workflow rules |
| [Development Plan (Tasks)](./docs/TASKS.md) | 9-phase breakdown and progress tracker |
| [Project Memory](./docs/MEMORY.md) | Current status snapshot, key decisions, known issues, and handoff log |

## Deployed Link
Deployed on Render: https://dropix-6267.onrender.com/


## Dropix Architecture
[![Architecture diagram of arpit-mhjn1/dropix](https://gitdiagram.com/arpit-mhjn1/dropix/diagram.png)](https://gitdiagram.com/arpit-mhjn1/dropix?utm_source=readme&utm_medium=picture)

## Future Enhancements
To scale this project for production:
- Swap SQLite with PostgreSQL using `app.config['SQLALCHEMY_DATABASE_URI']`.
- Replace local `uploads` storage with AWS S3 using `boto3`.
- Integrate Stripe for premium storage tiers.

## Landing Page
<img width="947" height="475" alt="Screenshot" src="https://github.com/user-attachments/assets/a51de36f-bdb4-4543-ac56-5b2116efbd1b" />


## Credits
Built by **Arpit Website & App Studio**.
