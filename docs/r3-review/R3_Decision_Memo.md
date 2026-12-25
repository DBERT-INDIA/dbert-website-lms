# DBERT R3.0 Homepage (`P000`) — Architecture & 12-Role Decision Memo

- **Date:** 2026-12-18
- **Pilot Worktree:** `C:\Users\user\Desktop\dbert-r3-pilot-worktree` (`pilot/r3-homepage` branched from `qa/phase-8` @ `d603ff1`)
- **Protected Main Checkout:** `C:\Users\user\Desktop\dbert-website-lms` (preserved untouched)
- **Reference Hash (`DBERT_Studio_Motion.html`):** `f900e730e9108d0074b9c6776cd8907c47456e7323b94d7f273ccca36f9bb989`

## 1. Current Architecture vs. R3 Prototype Comparison

| Dimension | Current Website (`qa/phase-8` + Desktop WIP) | R3 Prototype (`DBERT_Studio_Motion.html`) | Reconciled Pilot Decision |
|---|---|---|---|
| **Header & Navigation** | `MegaMenu` + `Breadcrumbs` + `ThemeToggle` (`daylight`/`nightlight`) | Compact 4-link bar + `#chooser` dialog | **Keep `MegaMenu` & `Footer`** from `layout.tsx` to protect site-wide IA and SEO; scope R3 inside `<main>` via `#r3-home`. |
| **Theme & Palette** | Daylight default (`#ffffff`, `#1d4ed8` cobalt) + Nightlight toggle | Dark-only (`#030505`, `#f0f7eb`, `#ff694b` coral) | **Scope R3 dark tokens strictly to `#r3-home`** in `homeR3.module.css` so toggling `ThemeToggle` never washes out `/` text or inputs. |
| **Hero Motion & Fonts** | `StudioProofHero` + `Instrument_Serif`/`Space_Grotesk`/`JetBrains_Mono` (+ Three.js in `package.json`) | Pure 2D `<canvas>` (`#silk`) + `.backup` SVG `D` + inline base64 fonts | **Port R3 2D `<canvas>` + SVG fallback** using `next/font/google` (`Space Grotesk` + `JetBrains Mono`) and `/founder.jpg` (zero inline base64 blobs, no Three.js on `/`). |
| **Founder Brief & DB** | Separate `/startups/register` -> `POST /api/startups/register` -> PostgreSQL `StartupRegistration` | Local-only 3-field `<details>` brief (Copy Brief only) | **Keep R3's 3 prompts + add inline DB fields (`startupName`, `founderName`, `email`, `phone`, `city`, `consent`)** posting to `POST /api/startups/register`, plus Copy Brief. |
| **Learner Selector** | `/learners/launchpad/[slug]`, `/learners/accelerate/[slug]`, `/learners/courses/{slug}` all exist on disk | 36 links (`launchpad`, `accelerate`, `fellowship` × 11 subjects + All) | **Use relative Next.js `<Link>` paths** matching the exact 36 live routes so `check-links.mjs` passes with 0 dead links. |
| **AdSense `<head>` Tag** | Client-only `AdSenseHeadGuard` in `layout.tsx` (absent from SSR `<head>`) | N/A | **Emit `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5714066818023852" crossOrigin="anonymous" />` in `RootLayout` `<head>`** (preserving 968+ SSG routes); keep `AdSenseSlot` blocked on `/enroll`, `/eroll`, `/verify`, `/admin`. |
| **Commercial Terms & SEO** | Enterprise Products grid, Hiring/223-City strip, "What is DBERT?" + `dbert.online -> dbert.in` banner | `noindex,nofollow`, narrower non-guarantee & 7-day refund text | **Omit `noindex`**, keep SEO metadata & `/md` alternate, use R3 non-guarantee text + `/refund`-aligned refund wording, and keep compact R3-styled Enterprise Products, Hiring/223-City, and "What is DBERT?" sections below `#about`. |

## 2. Reconciled Risks & Mitigations
1. **Uncommitted Desktop Drift**: Carried only reviewed `apps/website/` code/assets (1,086 files) into `dbert-r3-pilot-worktree`, excluding `.env`, `.next`, `node_modules`, and private candidate/report files.
2. **React Client-Navigation Memory Leaks**: `HeroMotionStage` and `AudienceSelectorSection` cancel `requestAnimationFrame`, disconnect `ResizeObserver`, and remove window/media listeners on unmount.
3. **Privacy / PII Telemetry Leakage**: `FounderBriefForm` emits zero `trackEvent` payloads with typed text or identifiers; verified via Playwright network interception.
4. **Shared Authorship Notice**: All 12 specialist rows in `04_Specialist_reviews.csv` were reconciled by the AI Coordinator; independent human sign-off and physical device QA remain required before merging `pilot/r3-homepage` or deploying to EC2.
