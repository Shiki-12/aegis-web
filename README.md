<p align="center">
  <img src="./public/logo-banner.png" alt="AegisPC Logo" width="100%" />
</p>

<h1 align="center">AegisPC Web</h1>

<p align="center">
  Official landing page for <strong><a href="https://github.com/Shiki-12/aegis-pc">AegisPC</a></strong> — an autonomous Windows self-healing &amp; performance agent built with Rust + Tauri v2.
</p>

<p align="center">
  <a href="https://aegispc.web.id/"><strong>aegispc.web.id →</strong></a>
</p>

---

Designed with Swiss editorial grid discipline, live technical metadata slate, smooth Lenis inertia scrolling, GSAP ScrollTrigger choreography, and interactive Dark Smoked Glass UI previews.

---

## Features

- **Editorial Technical Design System** — Alternating ink (`#0b0b0a`), elevated dark (`#151513`), and paper (`#edeae3`) sections with `1px` hairline dividers and fluid typography (`Inter`, `JetBrains Mono`, `Instrument Serif`).
- **Live GitHub Releases Integration** — Fetches the latest release from `api.github.com/repos/shiki-12/aegis-pc/releases/latest` (cached in `sessionStorage` with graceful fallback to `v0.3.0`) to keep version badges and `.exe` download CTAs automatically up to date.
- **Interactive Dark Smoked Glass Mockups** — Zero-broken-image product previews built in React + SVG + CSS:
  - Hero showcase switcher (`Dashboard` / `Action Plan` / `Floating Pill`) with interactive tour mode and live timecode
  - Simulate safe RAM trim & HITL approval/rollback states directly in the browser
  - `12-PC` LAN Fleet Monitor grid visualization
- **Motion Choreography** — Lenis smooth scrolling synced to `gsap.ticker` and `ScrollTrigger`, masked headline reveals, word-by-word scroll-scrub manifesto, cursor-tracking `(02) Index` hover previews (`gsap.quickTo`), sticky stacking `(03) Featured` cards, and a dual-row infinite marquee.
- **Responsive & Accessible** — Verified at desktop (`1440x900`) and mobile (`390x844`) with zero horizontal overflow and `prefers-reduced-motion` support.

---

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Smooth Scroll:** Lenis
- **Motion:** GSAP 3 + ScrollTrigger
- **Icons:** Lucide React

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

## Project Structure

```text
├── public/
│   └── media/              # Drop-in folder for real screenshots / .mp4 reels
├── src/
│   ├── components/
│   │   ├── AegisMockups.tsx            # Interactive Smoked Glass SVG/HTML mockups
│   │   ├── Header.tsx                  # Fixed header + fullscreen menu overlay
│   │   ├── HeroSection.tsx             # Slate telemetry bar, headline, wordmark
│   │   ├── ShowcaseReel.tsx            # Scroll-scaled interactive switcher & tour
│   │   ├── OverviewSection.tsx         # (01) Architecture + scroll-scrub manifesto
│   │   ├── ModulesIndexSection.tsx     # (02) Index (07) with cursor hover preview
│   │   ├── FeaturedScenariosSection.tsx# (03) Featured sticky stacking cards
│   │   ├── CapabilitiesSection.tsx     # (04) Capabilities 4-layer grid
│   │   ├── MarqueeSection.tsx          # (05) Dual-row opposite infinite marquee
│   │   ├── DevlogSection.tsx           # (06) Devlog cards
│   │   └── FooterSection.tsx           # (Fin) Closing CTA & footer
│   ├── data/aegisContent.ts            # Structured copy, modules, scenarios, devlog
│   ├── hooks/useLatestRelease.ts       # Live GitHub Releases hook w/ session cache
│   ├── App.tsx                         # Lenis + GSAP ScrollTrigger orchestration
│   ├── index.css                       # Semantic design tokens & utilities
│   └── main.tsx
├── index.html
└── vite.config.ts
```

---

## License

MIT — see [LICENSE](LICENSE).
