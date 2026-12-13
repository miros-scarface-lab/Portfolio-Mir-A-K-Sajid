# 📜 Vintage 2D CSE Developer Portfolio & Station Master Console

> **A tactile, vintage 2D mechanical-aesthetic portfolio, personal cloud archive, and acoustic jukebox designed for Computer Science & Engineering students and software engineers.**  
> *Crafted with precision • Made on Scarface Lab*

---

## 🌟 Key Highlights

- **Vintage 2D Aesthetic & Dynamic Atmosphere**:
  - Tactile parchment paper textures, mechanical stamp badges, typewriter click audio FX, and retro ticker-tape marquees.
  - Interactive weather simulation: gentle and blizzard snowfall particle effects.
  - CRT green phosphor, blueprint cyan, amber gas discharge, and vintage parchment color themes with optional CRT scanlines.

- **Acoustic Jukebox (Genshin Impact Style BGM)**:
  - Atmospheric acoustic soundtrack deck with audio visualizer, playlist catalog, interactive track picker, volume controls, and track looping.

- **Passphrase-Protected Personal Directory & Cloud Filesystem**:
  - Passphrase-protected vault modal organizing cloud files and resources hosted on Google Drive, GitHub, and remote storage into an interactive filesystem view.

- **Private Station Master Admin Desk**:
  - Hidden URL-only admin console (`/admin.html` or `/admin`) secured with a configurable strong password.
  - Live CRUD controls: profile details, profile picture & background image uploader, projects, competencies, coursework, soundtrack tracks, personal directory files, and contact dispatch messages.

- **Fast & Lightweight Architecture**:
  - Pure Vanilla JavaScript, HTML5, and CSS with zero heavy UI framework overhead.
  - Node.js & Express REST API backend with public portfolio data and private runtime data stored separately.

---

## 🚀 Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) (v20 or newer)
- [npm](https://www.npmjs.com/)

### Installation & Launch

Set `ADMIN_PASSWORD` to a unique, strong value of at least 12 characters before starting the server. Admin login remains disabled without it.

```bash
# Clone the repository
git clone https://github.com/miros-scarface-lab/Portfolio.git

# Enter the project directory
cd Portfolio

# Install backend dependencies
npm install

# Start the server
npm start
```

Visit the portfolio in your browser at:
```
http://localhost:3000
```

### Deployment persistence

Portfolio data is stored in JSON files for local use. Serverless deployments such as Vercel do not guarantee that filesystem or `/tmp` writes survive between requests or deployments. For reliable hosted admin edits, connect a persistent database or object store; this project does not currently provision one.

---

## 🔐 Administrative Access

The Admin Desk is intentionally concealed from public navigation and can only be accessed via direct URL:

- **URL**: `http://localhost:3000/admin.html` (or `http://localhost:3000/admin`)
- Configure `ADMIN_PASSWORD` to a unique, strong value of at least 12 characters before starting the server or deploying. Admin login is disabled when it is not configured.
- Configure `VAULT_PASSWORD` to unlock the public directory before it has a passphrase set through the admin panel. Use a unique value of at least 12 characters.
- Set `ADMIN_TOKEN_SECRET` to a separate, long random value for stable admin sessions across serverless instances. If unset, `ADMIN_PASSWORD` is used for token signing.
- On Vercel, configure `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` for shared session-revocation checks. Admin login fails closed if this store is missing or unavailable. Local deployments store revoked-token hashes in ignored `data/revoked-tokens.json`.
- For persistent image uploads, create a **public Supabase Storage** bucket named `portfolio-images` (or set `SUPABASE_STORAGE_BUCKET`). Configure `SUPABASE_URL` and a server-only `SUPABASE_SERVICE_ROLE_KEY` or `SUPABASE_SECRET_KEY` environment variable; never expose the secret key to browser code. Uploads are limited to 4 MB.
- Private directory contents, vault hashes, revoked-token hashes, and contact messages are stored in ignored files under `data/` for local deployments. They are intentionally excluded from Git; use a persistent private database or storage service for reliable serverless portfolio-data persistence.

---

## 📁 Project Architecture

```
pORTFILO/
├── assets/
│   ├── audio/          # Acoustic BGM tracks & sound effects
│   ├── images/         # Vintage illustrations, backgrounds, and avatars
│   └── uploads/        # Uploaded custom backgrounds & portraits
├── data/
│   ├── portfolio.json  # Public profile, projects, skills, coursework, and settings
│   ├── private-directory.json # Ignored private vault contents and password hash
│   └── messages.json   # Ignored private dispatch inquiries
├── about.html          # Station Master biography & systems engineering backstory
├── academics.html      # Coursework, academic timeline & publications
├── admin.html          # Authenticated Station Master management console
├── admin.js            # Admin console controller & live synchronization
├── contact.html        # Pneumatic dispatch terminal & contact form
├── experience.html     # Work history, research appointments & internships
├── index.html          # Main hub, hero, floating props, jukebox & directory
├── projects.html       # Systems, compilers, algorithms & web showcases
├── script.js           # Core client-side interactions, audio, themes & snow
├── server.js           # Express API server for CRUD & static serving
├── skills.html         # Technical competencies & skill radar
├── style.css           # Custom vintage design system & typography
└── terminal.html       # Interactive CLI emulator for terminal enthusiasts
```

---

## 🛠️ Built With

- **Frontend**: Vanilla HTML5, CSS3 Variables, ES6+ JavaScript, Web Audio API, Canvas 2D
- **Backend**: Node.js, Express.js
- **Fonts**: Playfair Display, Courier Prime, JetBrains Mono, Space Grotesk
- **Data Store**: Structured JSON with atomic write mechanisms

---

## 📜 License

Created by **Mir A K Sajid** (Scarface Lab). All rights reserved.
