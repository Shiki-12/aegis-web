# AegisPC Media Drop-In Folder

The website ships with **interactive Dark Smoked Glass SVG + HTML/CSS mockups** so every section renders crisp, alive, and zero-broken-image out of the box.

When you are ready to swap in real screen recordings or screenshots of AegisPC, place files here and reference them in the components listed below:

| File name (recommended) | Where it is used | Component to swap |
| --- | --- | --- |
| `public/media/hero-showcase.mp4` | Hero full-width showcase frame | `src/components/ShowcaseReel.tsx` |
| `public/media/dashboard-preview.png` | Dashboard tab in Hero Showcase & `(02) 01–02` preview | `src/components/AegisMockups.tsx` |
| `public/media/floating-pill.png` | Floating Pill HUD tab & `(02) 03` hover preview | `src/components/AegisMockups.tsx` |
| `public/media/hitl-action-plan.png` | Action Plan tab & `(02) 04` / `(03) 01` visual | `src/components/AegisMockups.tsx` |
| `public/media/fleet-hub.png` | Fleet Multi-PC Hub `(02) 06` / `(03) 03` visual | `src/components/AegisMockups.tsx` |

Keep images 16:9 or 4:3 at >= 1200px wide (WebP/PNG), and H.264 `.mp4` muted loops under 6 MB for fast load times.
