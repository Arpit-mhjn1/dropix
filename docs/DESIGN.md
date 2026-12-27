# Design System — Dropix

> **Brand Aesthetic:** Minimalist SaaS + Layered Glassmorphism + 3D Molecular Backdrop  
> **Primary Font:** `Manrope` (Google Fonts)  
> **Version:** 1.0.0

![Dropix Design Tokens & Typography](./assets/design-palette-cards.svg)

---

## 1. Design Principles

1. **Clarity Through Restraint (60 / 30 / 10 Discipline):** Clean white/neutral light surfaces (and deep Graphite dark surfaces) let file content and user actions stand out without visual noise, reserving Klein Blue strictly for primary CTAs and focal accents.
2. **Tactile Depth with Glassmorphism:** Translucent `backdrop-blur-2xl` cards, `1px` specular top highlights (`inset 0 1px 0`), and soft ambient Klein Blue orbs establish clear foreground-to-background hierarchy over the 3D DNA strand.
3. **Typography-Led Hierarchy:** `Manrope` across all weights (`300`–`800`) delivers modern geometric precision, using italic Klein Blue emphasis (`Securely`, `digital world.`) in the hero rather than heavy decorative chrome.
4. **Full Visibility Over Truncation Where It Matters:** In the Bento showcase and workspace rows, prioritize readable, untruncated file names and clear metadata (size, sync status, storage %) across desktop and mobile.
5. **Dual-Mode Native Contrast:** Every surface, border, text token, and even the 3D DNA `<canvas>` sprite atlas adapts live when toggling between Light (`#FFFFFF`) and Dark (`#1B1B1A`) themes.

---

## 2. Color Palette

Tokens configured in `templates/base.html` and `templates/shared.html`:

| Role | Token / Class | Hex Value | Usage Rules |
| :--- | :--- | :--- | :--- |
| **Primary Accent** | `klein-600` / `primary-600` | `#1F3BFF` | Primary CTA buttons (`Sign up`, `Upload`, `Open Dashboard`), active tabs, storage progress bar, DNA dominant spheres |
| **Primary Light / Hover** | `klein-400` / `klein-700` | `#5B70FF` / `#172ED9` | Dark-mode accent text (`dark:text-klein-400`), button hover states, soft ambient glows |
| **Secondary / Dark Canvas** | `graphite-900` | `#1B1B1A` | Primary headings & ink in Light Mode; Dark Mode `body` background; Security Vault contrast card; CTA banner & Footer |
| **Surface (Light / Dark)** | `bg-white/45` / `graphite-800/45` | `#FFFFFF` / `#242422` | Translucent `.glass` cards, Bento cards, modals, and form containers |
| **Background (Light / Dark)** | `bg-white` / `graphite-900` | `#FFFFFF` / `#1B1B1A` | Root `body` canvas behind global frosted ambient orbs |
| **Text Primary** | `graphite-900` / `white` | `#1B1B1A` / `#FFFFFF` | Page titles, card headings, active labels, file names |
| **Text Secondary** | `graphite-500` / `graphite-300` | `#5C5B57` / `#A8A49B` | Subtitles, timestamps, file sizes, table headers, footer links |
| **Success** | `emerald-500` / `green-100` | `#10B981` | Live sync pulsing dots, active Edge status, flash success banners |
| **Warning** | `amber-500` | `#F59E0B` | Pending quota alerts, archive badges, non-destructive caution indicators |
| **Error / Destructive** | `red-600` / `red-400` | `#DC2626` / `#F87171` | Delete file action hover, Logout link, flash error banners |
| **Borders** | `white/75` / `neutral-200` / `graphite-700` | `#E5E5E5` / `#2E2E2B` | Subtle `1px` structural card outlines, table dividers, and navbar hairline |

---

## 3. Typography

**Primary Font Family:** `'Manrope', sans-serif` (loaded via Google Fonts: `wght@300;400;500;600;700;800`).

| Element | Tailwind Size | Font Weight | Line Height | Usage Notes |
| :--- | :--- | :--- | :--- | :--- |
| **H1 (Hero Display)** | `3rem` → `4.5rem` (`text-5xl md:text-7xl`) | `700` (`font-bold`) | `1.15` (`leading-[1.15]`) | Tight tracking (`tracking-tight`), italic `#1F3BFF` accent on *Securely* and *digital world.* |
| **H2 (Section / Auth Title)** | `1.875rem` → `2.25rem` (`text-3xl md:text-4xl`) | `800` (`font-extrabold`) | `1.2` | Features heading, CTA banner, Login/Register headings |
| **H3 (Card / Dashboard Title)** | `1.125rem` → `1.5rem` (`text-lg` / `text-2xl`) | `700`–`800` (`font-bold`/`extrabold`) | `1.3` | Bento card headers, Feature card titles, `My Files` header |
| **Body** | `1rem` → `1.25rem` (`text-base` / `text-xl`) | `400`–`500` (`font-normal`/`medium`) | `1.6` (`leading-relaxed`) | Hero subtitle, feature descriptions, modal copy |
| **Small** | `0.875rem` (`text-sm`) | `500`–`600` (`font-medium`/`semibold`) | `1.45` | Navbar links, dashboard table cells, form inputs, buttons |
| **Caption / Micro** | `0.6875rem`–`0.75rem` (`text-[11px]`/`text-xs`) | `500`–`700` | `1.35` | File sizes, timestamps, `AES-256` pills, uppercase sidebar headers |

---

## 4. UI Components

- **Buttons:**
  - *Primary:* Pill (`rounded-full`) or `rounded-xl`, `bg-klein-600 hover:bg-klein-700 text-white font-semibold`, shadow `shadow-lg shadow-klein-600/25`, subtle `-translate-y-0.5` hover lift.
  - *Secondary (Glass):* `bg-white/55 dark:bg-graphite-800/55 backdrop-blur-xl border border-white/80 dark:border-white/15`, smooth hover opacity increase.
- **Input Fields:** `rounded-lg` or `rounded-xl`, `pl-10` when prefixed with a leading icon, `border-neutral-300 dark:border-graphite-700`, focus ring `focus:ring-2 focus:ring-klein-600`.
- **Glass Cards (`.glass`):** `bg-white/45 dark:bg-graphite-800/45 backdrop-blur-2xl backdrop-saturate-150 border border-white/75 dark:border-white/10 rounded-2xl`, inner top highlight `inset 0 1px 0 rgba(255,255,255,0.8)`.
- **Contrast Cards (Security Vault):** `bg-graphite-900 dark:bg-graphite-950 border border-white/15 text-white rounded-2xl` with subtle `bg-klein-600/30 blur-3xl` radial corner glow.
- **Badges & Status Pills:** `rounded-full` `text-[11px] font-bold` (`AES-256 ENCRYPTED`, `Live Sync Active` with pulsing dot, Admin role pills).
- **Alerts (Flash Messages):** Fixed `top-20 right-4 z-50`, auto-dismiss after `5000ms` via Alpine.js (`x-init="setTimeout(() => show = false, 5000)"`), color-coded for `success`, `error`, and `info`.
- **Navigation Bar:** Fixed `h-16` glass header (`z-50`), containing `Dropix` brand mark, authenticated `Home` button (`fa-house`), `Dashboard`/`Admin` link, user avatar badge, `Logout`, and Dark Mode toggle.
- **Avatars:** Circular `w-8 h-8 rounded-full bg-klein-600 text-white font-bold` displaying the uppercase first character of `username`.

---

## 5. Icons

- **Primary Library:** FontAwesome Free `6.4.0` (`cdnjs.cloudflare.com`) used via `<i class="fa-solid ...">`, `<i class="fa-regular ...">`, and `<i class="fa-brands ...">`.
- **Custom Inline SVGs:** Used for precision UI visuals such as the Bento **Security Vault** rotating cryptographic ring and the **Speed & Global Edge** `14 ms` sparkline chart (`<svg viewBox="0 0 280 64">`).
- **Usage Rule:** Pair icon-only controls (`Download`, `Share`, `Delete`) with clear `title` tooltips; keep category and file-type icons aligned to Klein Blue (`#1F3BFF`) and Graphite (`#1B1B1A` / `#5C5B57`).

---

## 6. Layout & Spacing

- **Container Max Widths:**
  - Standard page wrapper: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` (`1280px`).
  - Hero & Bento Showcase: `max-w-4xl` (`896px`) for centered typography, `max-w-5xl` (`1024px`) for the 3-card Bento grid.
  - Auth & Shared Download Modals: `max-w-md` (`448px`) / `max-w-lg` (`512px`).
- **Spacing Scale:** Standard Tailwind `4px` base unit — card internal padding `p-6` to `p-8` (`24px`–`32px`), grid gaps `gap-5` to `gap-8` (`20px`–`32px`), section vertical padding `py-24` (`96px`).
- **Bento Grid System:** `grid-cols-1 lg:grid-cols-12 gap-5` (`7` columns for *Clean File Upload & Sync*, `5` stacked columns for *Security Vault* and *Speed & Global Edge*).

---

## 7. Responsive Design

| Breakpoint | Min Width | Behavioral Rules |
| :--- | :--- | :--- |
| **Base (Mobile)** | `0px` (`360px+`) | Single-column Bento & feature stacks; `Home` and Dark Mode toggle remain accessible in top navbar; file names wrap cleanly without clipping |
| **`sm:`** | `640px` | Hero CTAs align horizontally (`sm:flex-row`); inline file action buttons snap to row end |
| **`md:`** | `768px` | Full desktop navbar links (`Features`, `Pricing`, `Dashboard`, `Logout`) reveal; 3-column feature grid; `text-7xl` hero headline |
| **`lg:`** | `1024px` | 12-column Bento showcase layout; 4-column Dashboard (`1` sidebar + `3` workspace area); 2-column Admin activity tables |

---

## 8. Page Templates

- **Auth Pages (`login.html`, `register.html`):** Centered full-viewport layout (`min-h-[calc(100vh-4rem)]`) featuring a single `.glass` card, icon header tile, validated inputs, and social login placeholders over the ambient Glassmorphism backdrop.
- **Landing Page (`index.html`):**
  1. Above-the-fold Hero with 3D DNA canvas (`#dna-bg-wrapper`), radial frosted veil, bold/italic `Manrope` headline, and dual CTAs.
  2. 3-Card Bento Feature Showcase (`#hero-app-preview`).
  3. 3-Card Features Grid (`#features`).
  4. High-contrast Graphite CTA Banner.
- **Dashboard Layouts (`dashboard.html`, `admin.html`):** Navbar + `max-w-7xl` responsive workspace. `dashboard.html` layers the full-viewport `#dashboard-dna-canvas` behind frosted storage, category, dropzone, and table cards, plus an Alpine-powered Share Modal.
- **Standalone Share Page (`shared.html`):** Self-contained page with matching `Manrope`, Klein Blue orbs, and `.glass` download card for unauthenticated external recipients.

---

## 9. Imagery & Graphics

- **3D Molecular B-DNA Canvas (`static/js/dna-bg.js`):** Procedural sphere-cluster double helix rendered via pre-cached `96×96` offscreen radial-gradient sprites in **Klein Blue (`#1F3BFF`)**, **Cobalt (`#3D55FF`)**, **Graphite (`#1B1B1A`)**, and **Pearl White (`#FFFFFF`)**, painter-sorted back-to-front per frame. Respects `prefers-reduced-motion`.
- **Global Ambient Background (`base.html`):** Layered Klein Blue gradient orbs (`blur-[85px]`–`blur-[105px]`) behind a full-viewport `backdrop-blur-3xl` frosted veil.
- **Empty State Illustration (`dashboard.html`):** Clean minimalist SVG placeholder (`dark:invert` adapted) displayed when a user has zero uploaded files.

---

## 10. Interactions & States

- **Hover & Lift States:** Cards highlight borders toward `hover:border-klein-600/40`; primary CTAs lift `-translate-y-0.5` or `-translate-y-1`; feature icon tiles scale (`group-hover:scale-110`).
- **Interactive Controls (Zero Backend Overhead on Landing):** Bento *Share link* buttons toggle `Copied!` feedback (`1800ms` reset); *Security Vault* toggles flip client-side Alpine state (`zeroKnowledge`, `passwordLink`) with sliding knobs.
- **Drag-and-Drop Feedback (`dashboard.html`):** Dropzone highlights (`border-klein-600 bg-klein-50 dark:bg-klein-950/30`) on `@dragover` and submits automatically on `@drop`.
- **Empty & Alert States:** Dedicated empty-state panel in `dashboard.html`; auto-dismissing toast banners in `base.html`.

---

## 11. Dark Mode

- **Mechanism:** Tailwind `darkMode: 'class'` controlled by Alpine.js on `<body>`:
  ```html
  x-data="{ darkMode: localStorage.getItem('darkMode') === 'true' }"
  x-init="$watch('darkMode', val => localStorage.setItem('darkMode', val))"
  :class="{ 'dark': darkMode }"
  ```
- **Theme Mappings:**
  - `body`: `#FFFFFF` → `body.dark` `#1B1B1A` (Graphite)
  - `.glass`: `bg-white/45 border-white/75` → `dark:bg-graphite-800/45 dark:border-white/10`
  - Text: `text-graphite-900` → `dark:text-white`; secondary `text-graphite-500` → `dark:text-graphite-300` (and `dark:text-neutral-200` for high-legibility hero subtitle over DNA)
  - **Live Canvas Sync:** `MutationObserver` on `document.body` (`attributeFilter: ['class']`) triggers `buildSprites()` in `static/js/dna-bg.js` so DNA sphere shading adapts instantaneously on theme toggle.

---

## 12. References

- Master Config & Theme Tokens: [templates/base.html](../templates/base.html)
- Landing Page & Bento Showcase: [templates/index.html](../templates/index.html)
- Shared 3D DNA Renderer: [static/js/dna-bg.js](../static/js/dna-bg.js)
- Tailwind CSS Play CDN Docs: https://tailwindcss.com/docs
- Manrope Typeface: https://fonts.google.com/specimen/Manrope
