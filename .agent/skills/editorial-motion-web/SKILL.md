---
name: editorial-motion-web
description: Build high-craft editorial technical landing pages with Swiss grid discipline, director's slate live metadata, GSAP ScrollTrigger masked reveals, interactive hover-preview index rows, and Lenis smooth scroll.
---

# Editorial Technical Motion Web Skill

## 1. Non-Negotiable Tech Stack
- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Smooth Scroll:** `lenis` (synced with `gsap.ticker` and `ScrollTrigger.update`)
- **Motion Engine:** `gsap` + `gsap/ScrollTrigger` (all animations scoped inside `gsap.context()` with proper cleanup)
- **Icons:** `lucide-react` (minimalist 1.5px stroke only)

## 2. Visual System & Anti-AI-Slop Rules
- **Aesthetic Direction:** Swiss Editorial Technical / Director's Slate. Crisp `1px` hairline dividers, strict asymmetric 12-column grid, generous negative space, high-contrast typography.
- **Strictly Forbidden:** Neon purple/blue glowing gradients, generic SaaS rounded cards with heavy drop shadows, floating blobs, stock-photo hero banners, or cluttered icon grids.
- **Typography Pairing:**
  - Display & Body: `Inter` / `Plus Jakarta Sans` (tight tracking `-0.03em` to `-0.04em` on hero/display headlines, leading `0.95`–`1.05`).
  - Technical Metadata & Indices: `JetBrains Mono` (`tabular-nums`, uppercase, `11px`–`12px`, tracking `0.06em`).
- **Color Palette (Extract exact contrast from reference, default Editorial Dark/Light Monochrome):**
  - Match the exact background, surface, hairline border, primary ink, muted ink, and single technical accent dot (e.g., live status indicator `#E11D48` / `#10B981`) measured from the live reference page.

## 3. Core Motion Choreography (Mandatory)
1. **Lenis Inertia Scroll:**
   - Initialize Lenis with `lerp: 0.08`, `smoothWheel: true`, synced to `ScrollTrigger`. Respect `prefers-reduced-motion`.
2. **Masked Line-by-Line Text Reveal:**
   - Every major headline (`h1`, `h2`) wraps lines inside `.overflow-hidden` masks; animate `yPercent: 105 -> 0`, `duration: 1.05`, `stagger: 0.08`, `ease: "power4.out"`.
3. **Live Technical Slate Bar (Hero):**
   - Real-time ticking uptime/telemetry counter (`font-variant-numeric: tabular-nums`), blinking status dot (`● DAEMON — ACTIVE`), and horizontal hairline separators that draw in (`scaleX: 0 -> 1`).
4. **Full-Bleed Reel / Media Scale:**
   - Hero demo showcase scales subtly from `0.94 -> 1.0` on scroll (`scrub: true`) with custom minimal Play/Pause/Interactive overlay controls.
5. **Interactive Numbered Index (`01`–`07`):**
   - Full-width rows separated by `1px` borders.
   - Hovering a row smoothly shifts the title right (`x: 12px`), advances the `→` arrow, dims non-hovered rows to `opacity: 0.35`, and reveals a floating/pinned visual preview card that tracks the cursor smoothly via `gsap.quickTo`.
6. **Scroll-Linked Featured Cards (`01/03`–`03/03`):**
   - Large editorial showcase blocks with subtle inner image parallax (`yPercent: -6 -> 6`, `scrub: true`) paired with structured key-value technical spec tables.
7. **Dual-Row Infinite Marquee:**
   - Two seamless CSS/GSAP horizontal loops moving in opposite directions; smoothly slows down on hover.
8. **Slide-Down / Fullscreen Editorial Menu Overlay:**
   - Triggered from top-right `Menu` button; displays numbered navigation (`01`–`04`) with staggered masked reveals and contact/download metadata.

## 4. Section Cadence (1:1 Structural Blueprint)
1. **Fixed Minimal Header:** Brand wordmark (left) • Live status pill (center) • Primary CTA + `Menu` trigger (right).
2. **Hero & Live Slate:** Technical metadata strip → Oversized masked display headline → Short subcopy + `Scroll · Demo below ↓` → Full-width interactive showcase/reel frame.
3. **`(01)` Overview / Architecture:** Left index label + right editorial manifesto paragraph + 3 oversized tabular-nums metric columns.
4. **`(02)` Index (07 Items):** Interactive hover-preview list with hairline dividers.
5. **`(03)` Featured (3 Deep-Dive Cases):** 3 large editorial showcase blocks with `01/03` counter, visual frame, narrative, and structured spec grid.
6. **`(04)` Capabilities (4 Pillars):** 4 numbered columns/rows (`01`–`04`) with concise descriptions and mono tag lists.
7. **`(05)` Stack / Collaborators Marquee:** Dual-row opposite infinite marquee.
8. **`(06)` Journal / Devlog:** 3 dated editorial entries with category tags and hover underline/shift.
9. **`(Fin)` Closing CTA & Editorial Footer:** Giant closing headline → Primary Download/Action CTA → Structured multi-column footer with coordinates/metadata + `Back to top ↑`.

## 5. Mandatory Visual Verification Loop
Before declaring the build complete:
1. Run the dev server and open it in the browser tool at `1440x900` (desktop) and `390x844` (mobile).
2. Capture screenshots of Hero, Index hover state, Featured, Capabilities, and Footer.
3. Compare rhythm, typography scale, border contrast, and alignment against `.references/inspo/`.
4. Fix any overflow, contrast, or animation glitches and re-verify `npx tsc --noEmit` + `npm run build` pass with 0 errors.