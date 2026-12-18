# Mathesh M — Personal Portfolio

Personal developer portfolio for **Mathesh M**, a Full Stack Developer based in Tenkasi, Tamil Nadu, India. Built with React 19, Vite, Tailwind CSS, GSAP ScrollTrigger, Lenis smooth scrolling, and an interactive portfolio terminal backed by an optional serverless Cerebras proxy.

## 1. Project Overview

This portfolio presents Mathesh M's background, interactive engineering perspectives (`Frontend`, `Backend`, `AI`), verified work highlights, featured project case studies (**Herbix – AI-Based Ayurvedic Plant Identification System** and **Integrated Secretarial Audit and Reporting Portal**), additional builds delivered at DNAsset, engineering approach, categorized technical stack, dated education & experience timeline, and direct contact channels (email, LinkedIn, and GitHub).

## 2. About the Portfolio

- **Owner:** Mathesh M — Full Stack Developer
- **Location:** Tenkasi, Tamil Nadu, India
- **Languages:** English (Professional Working Proficiency), Tamil (Native)
- **Contact:** [mathesh4242@gmail.com](mailto:mathesh4242@gmail.com) · [LinkedIn](https://www.linkedin.com/in/mathesh-m) · [GitHub](https://github.com/mathesh-user)

## 3. Technology Stack

- **Frontend:** React 19, Vite 8, React Router 7, Tailwind CSS 3 (`@tailwindcss/typography`)
- **Motion & Scrolling:** GSAP 3 + ScrollTrigger, Lenis
- **Icons & Rendering:** `lucide-react`, `react-icons`, `react-markdown`
- **Serverless API Proxy:** Vercel Node.js Serverless Function (`api/chat.js` → `backend/api/chat.js`) forwarding requests to the Cerebras Chat Completions API
- **Fonts:** Instrument Serif (display & italic emphasis), Inter (body), JetBrains Mono (eyebrow labels, metadata & terminal)

## 4. Main Features

- **Editorial Dark Theme:** Near-black `#030303` canvas, `#f5f4f0` primary ink, `1px` architectural hairlines, and a single terracotta accent (`#e07a47`).
- **Numbered Editorial Structure:** Hero + verified stats strip followed by `01 / About`, `02 / Selected Work` (with `"More ways I build"`), `03 / How I Build`, `04 / Stack`, `05 / Journey`, and `06 / Contact`.
- **"Choose a Perspective" Tabs:** Interactive `Frontend` / `Backend` / `AI` switcher (click + keyboard arrow support) that dynamically highlights matching featured projects, additional builds, engineering pillars, and technical stack categories.
- **Featured Case Studies:** Modal overlays from the homepage plus standalone direct-load routes at `/projects/herbix` and `/projects/secretarial-audit-portal`.
- **Visible Motion Toggle & Reduced Motion:** Navbar `Motion: On/Off` toggle defaulting to the visitor's `prefers-reduced-motion` OS preference and persisted in `localStorage`. When Motion is off, Lenis smooth scrolling, scroll-triggered heading reveals (`RevealHeading`), cursor/magnetic effects, and preloader animations are disabled immediately.
- **Interactive AI Terminal (`Ctrl/Cmd + K`):** Works completely offline via built-in commands (`help`, `ls`, `cat <slug>`, `about`, `skills`, `experience`, `projects`, `education`, `contact`, `resume`, `history`, `clear`) and optionally answers free-form portfolio questions via `/api/chat`. Silently falls back to local responses if no API key is configured or if the endpoint is unreachable, replying `"I don't have that information."` outside supplied facts.
- **Server-Side Secret Handling:** API keys never enter the Vite client bundle.

## 5. Project Structure

```text
.
├── frontend/
│   ├── public/
│   │   ├── favicon.svg                      # Dark "#030303" + "#e07a47" monogram icon
│   │   ├── manifest.json                    # Web app manifest
│   │   └── robots.txt
│   ├── src/
│   │   ├── components/                      # Hero, StatsStrip, About, ProjectGallery, HowIBuild, TechStack, Journey, Footer, Navbar, ChatWidget
│   │   │   ├── playground/                  # GameCard, GameHeader, GameLayout
│   │   │   └── projects/                    # ProjectCaseLayout, ProjectDetailModal, ProjectDetailRouter
│   │   ├── context/                         # MotionContext (prefers-reduced-motion + localStorage toggle)
│   │   ├── data/                            # portfolioData, playgroundData, projectMeta, projectDetailsData, sectionRegistry
│   │   ├── hooks/                           # useLenis, useScrollToGallery
│   │   ├── pages/                           # Home.jsx, Playground.jsx, games/* (3 standalone games)
│   │   ├── projectDetails/                  # HerbixDetail, SecretarialAuditDetail, projectRegistry
│   │   ├── services/                        # aiContext, cerebras (/api/chat client), intentRouter, responseSanitizer, games/*
│   │   └── utils/                           # easing, gsapAnimate (Gsap, GsapPresence, RevealHeading)
│   ├── index.html
│   ├── package.json
│   ├── playwright.config.mjs
│   ├── tests/e2e/                           # Playwright browser E2E suite (360px / 768px / 1280px)
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── vercel.json                          # Standalone frontend Vercel config (outputDirectory: "build")
│   └── vite.config.js                       # Builds to build/ & proxies /api -> :3001
├── backend/
│   ├── api/
│   │   └── chat.js                          # Cerebras SSE proxy handler (server-side secret)
│   ├── tests/                               # Backend HTTP & handler tests
│   ├── .env.example
│   ├── package.json
│   └── server.js                            # Standalone Node 22 HTTP server (/api/health, /api/chat)
├── api/
│   └── chat.js                              # Root Vercel entrypoint forwarding to backend/api/chat.js
├── tests/
│   └── unit/                                # Node unit & API proxy tests
├── .env.example
├── .gitignore
├── LICENSE
├── package.json                             # Root npm workspaces coordinator
└── vercel.json                              # Full-repo Vercel config (outputDirectory: "frontend/build" + SPA rewrite)
```

## 6. Requirements

- **Node.js:** `22.x` or newer
- **npm:** `10.x` or newer

Verify your installed versions:

```bash
node -v
npm -v
```

## 7. Installation Instructions

```bash
git clone https://github.com/mathesh-user/portfolio.git
cd portfolio
npm install
```

## 8. Running Locally

Start the frontend dev server (proxies `/api` requests to `http://127.0.0.1:3001`):

```bash
npm run dev:frontend   # or: npm run dev
```

*(Optional)* Start the backend API server in a second terminal:

```bash
npm run dev:backend    # listens on http://localhost:3001 (/api/health, /api/chat)
```

Build the production frontend bundle (output goes to `frontend/build/`):

```bash
npm run build
```

Preview the compiled build locally:

```bash
npm run preview
```

Run the build and production dependency security audit:

```bash
npm run check
```

Run automated tests (Node unit/API tests + Playwright E2E):

```bash
npm test            # run unit/API and Playwright E2E suites
npm run test:unit   # API proxy validation, slug integrity, hygiene, intent router
npm run test:e2e    # headless Chromium E2E across 360px / 768px / 1280px
```

## 9. AI Terminal Configuration

Press `Ctrl+K` (`Cmd+K` on macOS) or click the terminal button in the bottom-right corner to open the terminal.

Built-in commands always work without an API key:

| Command | Description |
| --- | --- |
| `help` | List all available commands |
| `about` | Name, role, location, languages, and summary |
| `skills` | Categorized technical skills |
| `experience` | Work and internship experience |
| `projects` | Featured and additional projects |
| `education` | Academic background |
| `ls` | List featured project case-study slugs |
| `cat <slug>` | Show full summary for `herbix` or `secretarial-audit-portal` |
| `contact` | Email, LinkedIn, and GitHub links |
| `resume` | Resume PDF download link (once uploaded) |
| `history` | View previous terminal inputs |
| `clear` | Clear terminal history output |

To edit command output or grounded prompt facts, update `frontend/src/data/portfolioData.js`, `frontend/src/data/projectDetailsData.js`, `frontend/src/services/aiContext.js`, `backend/api/chat.js`, and `COMMANDS` in `frontend/src/components/ChatWidget.jsx`.

## 10. Cerebras API Configuration

The Cerebras integration is **optional**. When enabled:

- Browser requests go only to `POST /api/chat` (`frontend/src/services/cerebras.js`).
- `api/chat.js` (delegating to `backend/api/chat.js`) runs server-side on Vercel, validates incoming payloads, caps messages (`8` recent messages, `500` characters max per message), enforces a grounded system prompt on the server, reads `process.env.CEREBRAS_API_KEY`, and streams SSE responses from `https://api.cerebras.ai/v1/chat/completions` (`model: "gpt-oss-120b"`).
- Never prefix this secret with `VITE_` or commit `.env` to Git.

## 11. Testing with Vercel CLI

Plain `npm run dev` serves only the Vite frontend (so free-form questions silently use the local terminal fallback). To test the `/api/chat` serverless function locally:

1. Install the Vercel CLI globally (once):

   ```bash
   npm install -g vercel
   ```

2. Create a local `.env` file from the template and paste your Cerebras API key:

   ```bash
   cp .env.example .env
   ```

   ```env
   CEREBRAS_API_KEY=your_cerebras_api_key_here
   ```

3. Run the local Vercel runtime:

   ```bash
   vercel dev
   ```

## 12. Deployment to Vercel

1. Push this repository to GitHub.
2. Import the repository in the [Vercel Dashboard](https://vercel.com/).
3. Vercel automatically reads `vercel.json`:
   - **Build Command:** `npm run build`
   - **Output Directory:** `frontend/build` (or `build` when deploying `frontend/` standalone)
   - **SPA Rewrite:** `/((?!api/).*)` → `/index.html` (ensures `/projects/herbix` and `/projects/secretarial-audit-portal` load cleanly on direct load and refresh without intercepting `/api/chat`).
4. *(Optional — for LLM answers in the terminal)* Open **Project Settings → Environment Variables**, add `CEREBRAS_API_KEY` with your secret key (Production / Preview), and redeploy.
5. *(Optional)* Connect your custom domain under **Project Settings → Domains**, then update the `TODO:` canonical and Open Graph URLs in `frontend/index.html`.

## 13. Environment Variables

| Variable | Scope | Required | Description |
| --- | --- | --- | --- |
| `CEREBRAS_API_KEY` | Server-side only (`api/chat.js`) | No | Cerebras API key enabling streamed AI answers in the terminal. Leave unset to operate strictly with offline local commands. |

All `.env` and `.env.*` files (except `.env.example`) are excluded via `.gitignore`.

## Interactive Playground

In addition to Mathesh M's portfolio sections and professional case studies, the site includes a dedicated client-side **Interactive Playground** with three standalone browser mini-games. These games live separately from professional experience and featured engineering projects and require no backend or API key to play.

### How to Access

- Click **Playground** in the top navigation bar or footer, or visit `/playground` directly.
- Each game has its own route, independent React state, instructions, restart controls, and **Back to Playground** navigation.

### Available Games & Routes

| Game | Route | Category | Controls |
| --- | --- | --- | --- |
| **Playground Landing** | `/playground` | Mini-Games Hub | Browse all 3 games and launch via **Play Now** |
| **Guess the Number** | `/playground/guess-the-number` | Logic & Deduction | Select Easy (`1–50`), Medium (`1–100`), or Hard (`1–500`), type a guess, and press `Enter` or **Submit Guess** |
| **Rock Paper Scissors** | `/playground/rock-paper-scissors` | Quick Reflexes | Select **Rock**, **Paper**, or **Scissors** by click or keyboard; use **Play Again** or **Reset Score** |
| **Tic Tac Toe** | `/playground/tic-tac-toe` | Board Strategy | Switch between **Player vs Player** and **Vs Computer** (`X` or `O`); click/focus grid cells; use **Restart Game** or **New Game** |

### Playground Technologies

- **UI & Routing:** React 19 functional components and hooks, React Router 7 lazy-loaded routes, Tailwind CSS (`#030303` / `#e07a47` dark editorial theme), `lucide-react` icons, and custom geometric SVG illustrations (no additional third-party UI or game libraries).
- **Decoupled Game Logic:** Pure JavaScript modules under `frontend/src/services/games/` (`guessNumberLogic.js`, `rockPaperScissorsLogic.js`, `ticTacToeLogic.js`) covered by Node unit tests and Playwright E2E tests.

## 14. Asset & Personalization Instructions

1. **Hero tagline choice:** Pick your preferred 3-word tagline from `profile.heroTaglineOptions` in `frontend/src/data/portfolioData.js` and assign it to `profile.heroTagline`.
2. **Profile photograph:** Add your photo to `frontend/public/profile.webp` (or `.jpg`/`.png`) and set `assets.profilePhoto` in `frontend/src/data/portfolioData.js` to `"/profile.webp"`.
3. **Resume PDF:** Place your resume at `frontend/public/cv.pdf` and set `assets.resumePdf` in `frontend/src/data/portfolioData.js` to `"/cv.pdf"`. This automatically displays the **Download Resume** button in the hero section and enables the download link in the terminal `resume` command.
4. **Featured project screenshots:** Place images inside `frontend/public/projects/` (e.g. `herbix.webp`, `secretarial-audit-portal.webp`) and update `img` in `frontend/src/data/projectMeta.js` and `heroImg` in `frontend/src/data/projectDetailsData.js`.
5. **Live & repository URLs:** Fill in `links.live` and `links.repo` inside `frontend/src/data/projectDetailsData.js` (and optional `liveUrl` entries in `otherProjects` inside `frontend/src/data/portfolioData.js`).
6. **Social sharing image (Open Graph):** Add a `1200×630` PNG at `frontend/public/og-image.png` and update `og:image`, `twitter:image`, `og:url`, and the canonical link in `frontend/index.html`.

---

## License & Attribution

Licensed under the [MIT License](LICENSE).

Based on MotionFolio by Firdaus Zickrian (MIT).
