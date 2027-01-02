<p align="center">
  <img src="./public/logo-banner.png" alt="AegisPC Logo" width="100%" />
</p>

<h1 align="center">AegisPC Web</h1>

<p align="center">
  Official landing page for <strong><a href="https://github.com/Shiki-12/aegis-pc">AegisPC</a></strong> — a Windows Desktop + Android Companion ecosystem with Zero-Knowledge E2EE Cloud Remote, built with Rust + Tauri v2 + Flutter.
</p>

<p align="center">
  <a href="https://aegispc.web.id/"><strong>aegispc.web.id →</strong></a>
</p>

---

Designed with Swiss editorial grid discipline, live technical metadata slate, smooth Lenis inertia scrolling, GSAP ScrollTrigger choreography, and interactive Dark Smoked Glass UI previews.

---

## Features

- **Editorial Technical Design System** — Alternating ink (`#0b0b0a`), elevated dark (`#151513`), and paper (`#edeae3`) sections with `1px` hairline dividers and fluid typography (`Inter`, `JetBrains Mono`, `Instrument Serif`).
- **Live GitHub Releases Integration** — Fetches the latest release from `api.github.com/repos/Shiki-12/Aegis-pc/releases/latest` (cached in `sessionStorage` with graceful fallback to `v1.5.0`) to keep version badges, `/download`, `/changelog`, Windows `.exe` / `.msi`, Android `.apk`, and `SHA256SUMS.txt` automatically up to date.
- **Full EN / ID Switcher** — SSR-safe language context defaults to English for prerender, then hydrates `aegis_web_lang` from `localStorage`.
- **Production Legal, Trust & Docs Pages** — Dedicated editorial routes for `/privacy` (Google OAuth Limited Use, Android, Cloud Remote), `/terms` (HITL & Admin responsibility), `/security` (Trust Center + E2EE relay), `/download` (Windows + Android installers), `/changelog`, and `/support` (searchable FAQ + contact channels).
- **Static SSR Prerendering & SEO** — Build-time prerender via `scripts/prerender.mjs` outputs full semantic HTML, canonical URLs, OpenGraph, Twitter Cards, and JSON-LD (`Organization`, `SoftwareApplication`, `FAQPage`) for every route, paired with `robots.txt`, `sitemap.xml`, `/.well-known/security.txt`, and `vercel.json`.
- **Interactive Dark Smoked Glass Mockups** — Zero-broken-image product previews built in React + SVG + CSS:
  - Hero showcase switcher (`Dashboard` / `Action Plan` / `Floating Pill`) with interactive tour mode and live timecode
  - Simulate safe RAM trim & HITL approval/rollback states directly in the browser
  - `12-PC` LAN Fleet Monitor grid visualization
- **Motion Choreography** — Lenis smooth scrolling synced to `gsap.ticker` and `ScrollTrigger`, masked headline reveals, word-by-word scroll-scrub manifesto, cursor-tracking `(02) Index` hover previews (`gsap.quickTo`), sticky stacking `(03) Featured` cards, and a dual-row infinite marquee.
- **Responsive & Accessible** — Verified at desktop (`1440x900`) and mobile (`390x844`) with zero horizontal overflow and `prefers-reduced-motion` support.

---

## Tech Stack

- **Framework:** React 19 + React Router 7 + TypeScript + Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Smooth Scroll:** Lenis
- **Motion:** GSAP 3 + ScrollTrigger
- **Icons:** Lucide React
- **Hosting & SEO:** Vercel (`cleanUrls`), build-time SSR prerendering (`scripts/prerender.mjs`)

---

## Getting Started

```bash
npm install
npm run dev
```

Build & type-check:

```bash
npx tsc --noEmit
npm run build
npm run preview
```

---

## Replacing Mockups With Real Media

Interactive UI mockups are used out of the box. To swap in real screenshots or recordings of AegisPC, drop your files into `public/media/` following [public/media/README.md](public/media/README.md):

| Asset | Component |
| --- | --- |
| `public/media/hero-showcase.mp4` | `src/components/ShowcaseReel.tsx` |
| `public/media/dashboard-preview.png` | `src/components/AegisMockups.tsx` |
| `public/media/floating-pill.png` | `src/components/AegisMockups.tsx` |
| `public/media/hitl-action-plan.png` | `src/components/AegisMockups.tsx` |
| `public/media/fleet-hub.png` | `src/components/AegisMockups.tsx` |

---

## Routes

| Path | Description |
| --- | --- |
| `/` | Official landing page & interactive Dark Smoked Glass showcase |
| `/download` | Windows NSIS/MSI and Android APK installers, SHA-256, SmartScreen, pairing steps |
| `/security` | Trust Center: HITL, 2-layer PowerShell AST, E2EE Cloud Relay, 4-layer API gate |
| `/changelog` | Bilingual release notes for v1.5.0 and earlier Windows builds |
| `/support` | Searchable FAQ & direct support/security contact channels |
| `/privacy` | Local-first Privacy Policy & Google API Limited Use disclosure |
| `/terms` | Terms of Service (HITL responsibility, AI advisory disclaimer, Fleet Hub) |

Update contact email, domain, and repository URLs in one place: [`src/config/site.ts`](src/config/site.ts).

---

## Project Structure

```text
├── public/
│   ├── .well-known/security.txt  # RFC 9116 vulnerability disclosure file
│   ├── media/                    # Drop-in folder for real screenshots / .mp4 reels
│   ├── robots.txt
│   └── sitemap.xml
├── scripts/
│   ├── prerender.mjs             # Build-time SSR prerender for all routes
│   ├── generate-sitemap.mjs      # sitemap.xml generator
│   └── verify-i18n.mjs           # EN/ID dictionary parity check
├── src/
│   ├── components/               # Header, Footer, DocLayout, SeoHead, Home sections
│   ├── config/site.ts            # Central site & contact email configuration
│   ├── data/                     # Content, SEO schemas, FAQ, fallback changelog
│   ├── hooks/useLatestRelease.ts # SSR-safe live GitHub Releases hook
│   ├── pages/                    # Home, Privacy, Terms, Security, Download, Changelog, Support, 404
│   ├── App.tsx                   # Routes, Lenis scroll reset, global layout
│   ├── entry-server.tsx          # StaticRouter SSR entry
│   ├── index.css                 # Semantic design tokens & print styles
│   └── main.tsx                  # hydrateRoot / createRoot client entry
├── index.html
├── vercel.json
└── vite.config.ts
```

---

## License

MIT — see [LICENSE](LICENSE).
