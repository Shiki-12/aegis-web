<div align="center">

<img src="./public/logo.png" alt="AegisPC logo" width="110" />

# AegisPC Web Portal

**Windows Desktop + Android Companion + Zero-Knowledge E2EE Cloud Remote**

Official public site for the AegisPC v1.5.1 ecosystem, served at [aegispc.web.id](https://aegispc.web.id).

[![Live: aegispc.web.id](https://img.shields.io/badge/Live-aegispc.web.id-0b0b0a?style=flat-square)](https://aegispc.web.id)
[![Ecosystem v1.5.1](https://img.shields.io/badge/Ecosystem-v1.5.1-0b0b0a?style=flat-square)](https://github.com/Shiki-12/Aegis-pc/releases/tag/v1.5.1)
[![React + Vite + TypeScript](https://img.shields.io/badge/React%20%2B%20Vite%20%2B%20TypeScript-0b0b0a?style=flat-square)](https://react.dev)
[![Bilingual EN / ID](https://img.shields.io/badge/Bilingual-EN%20%2F%20ID-0b0b0a?style=flat-square)](#ssr-safe-bilingual-en--id-switcher)
[![Vercel Prerendered](https://img.shields.io/badge/Vercel-Prerendered-0b0b0a?style=flat-square)](#static-prerendering--seo-pipeline)

</div>

---

## What This Repository Hosts

This repository is the production source for the AegisPC marketing, download, trust, legal, and account portal. The live deployment is [https://aegispc.web.id](https://aegispc.web.id). Canonical URLs in prerendered HTML use `https://aegispc.web.id`.

The UI is a dark editorial / Swiss technical grid: `--bg: #0b0b0a` surfaces, large display type, italic serif accents, monospace `tabular-nums`, and 1px hairline rules. Contact email, domain, API base, and repository URLs live in [`src/config/site.ts`](src/config/site.ts).

### Routes

Routes are declared in [`src/App.tsx`](src/App.tsx). Unknown paths render the 404 page.

| Path | Page | What it does |
| --- | --- | --- |
| `/` | Home | Dual-platform ecosystem showcase for Windows Desktop and Android Companion, with live release badges, Dark Smoked Glass mockups, and download CTAs. |
| `/download` | Download | Windows NSIS `.exe` and MSI `.msi`, Android `arm64-v8a` and `universal` `.apk`, `SHA256SUMS.txt`, SmartScreen notes, system requirements, and QR pairing steps. Anchor: `/download#android`. |
| `/security` | Trust Center | HITL, 2-layer PowerShell AST, Zero-Knowledge E2EE Cloud Relay, local encryption, and the 4-layer API gate. |
| `/changelog` | Changelog | Bilingual release notes. The curated snapshot starts at **v1.5.1**, then v1.5.0 and earlier Windows builds. |
| `/support` | Support | Searchable bilingual FAQ plus support and security contact channels. |
| `/privacy` | Privacy | Local-first privacy policy covering Android companion permissions, Cloud Remote, and unified chat. |
| `/terms` | Terms | Terms of service for Windows diagnostics, Android companion, Cloud Remote defaults, and HITL responsibility. |
| `/account` | Account | Optional cloud account portal. Prerendered with `noindex, follow` and omitted from `sitemap.xml`. |
| `*` | 404 | Not-found page, prerendered as `dist/404.html` with `noindex, follow`. |

Primary header navigation is Overview, Download, Security, Changelog, and Support. Account is a header button on `sm+` viewports and a numbered item in the mobile drawer. Privacy and Terms are linked from the footer and the mobile drawer.

### Dual-Platform Ecosystem Showcase

The home and download surfaces treat AegisPC as one ecosystem:

- **Windows Desktop:** NSIS setup (`.exe`) and MSI package (`.msi`) for Windows 10/11 x64.
- **Android Companion:** recommended `arm64-v8a` APK and universal APK fallback.

[`src/hooks/useLatestRelease.ts`](src/hooks/useLatestRelease.ts) reads `https://api.github.com/repos/Shiki-12/Aegis-pc/releases/latest` in a client `useEffect`. Results are cached in `sessionStorage` under `aegispc_latest_release_v4` for 30 minutes. If the GitHub API is unavailable, the hook stays on the static **v1.5.1** fallback:

| Artifact | Fallback URL | Fallback size |
| --- | --- | --- |
| NSIS setup | [AegisPC_1.5.1_x64-setup.exe](https://github.com/Shiki-12/Aegis-pc/releases/download/v1.5.1/AegisPC_1.5.1_x64-setup.exe) | 5.75 MB |
| MSI package | [AegisPC_1.5.1_x64_en-US.msi](https://github.com/Shiki-12/Aegis-pc/releases/download/v1.5.1/AegisPC_1.5.1_x64_en-US.msi) | 7.27 MB |
| Android arm64-v8a | [AegisPC_Mobile_1.5.1_arm64-v8a.apk](https://github.com/Shiki-12/Aegis-pc/releases/download/v1.5.1/AegisPC_Mobile_1.5.1_arm64-v8a.apk) | 35.3 MB |
| Android universal | [AegisPC_Mobile_1.5.1_universal.apk](https://github.com/Shiki-12/Aegis-pc/releases/download/v1.5.1/AegisPC_Mobile_1.5.1_universal.apk) | 79.1 MB |
| Checksums | [SHA256SUMS.txt](https://github.com/Shiki-12/Aegis-pc/releases/download/v1.5.1/SHA256SUMS.txt) | — |

The home showcase reel cycles six HTML/CSS/SVG mockups: Dashboard, AI Chat, Action Plan, Floating Pill, Android Companion, and Cloud Remote. [`public/media/`](public/media/README.md) is a reserved drop-in folder; the current components render the built-in mockups.

### SSR-Safe Bilingual `EN | ID` Switcher

The header’s top-right control is a segmented `EN | ID` switcher beside Account. It replaces the former static header download button. Download remains in the numbered nav, hero CTAs, footer, and the mobile drawer.

[`src/contexts/LanguageContext.tsx`](src/contexts/LanguageContext.tsx) always initializes to `'en'` so prerender HTML and the first hydration pass match. After mount, it reads `localStorage` key `aegis_web_lang`, then sets `document.documentElement.lang`. Dictionaries live in [`src/i18n/en.ts`](src/i18n/en.ts) and [`src/i18n/id.ts`](src/i18n/id.ts).

Parity is enforced by [`scripts/verify-i18n.mjs`](scripts/verify-i18n.mjs):

```text
EN keys: 1137
ID keys: 1137
missing: 0
extra: 0
empty: 0
placeholders: 0
```

### Web Account Portal (`/account`)

`/account` talks to `https://api.aegispc.web.id` by default. The browser stores the session JWT in `localStorage` key `aegis_web_jwt` after mount.

Signed-out visitors can:

- Continue with Google Sign-In when the API reports Google auth ready
- Register or sign in with email, password, and a 6-digit OTP
- Reset a password through the email OTP flow

Signed-in visitors can:

- Read the Managed AI quota meter from `GET /v1/account/me`
- Inspect Connected Devices as `X / 3`, distinguishing Windows Desktop and Android Mobile, with Online / Standby / Offline plus Cloud Remote and Allow Control flags
- Remove a device through `GET /v1/devices` with fallback to `GET /v1/account/devices` on 404 / 405 / 501
- Download a Cloud Sync JSON backup (`aegis-sync-backup.json`) from the `/v1/account/me` snapshot
- Permanently delete the cloud account with `DELETE /v1/account/me`

### Static Prerendering & SEO Pipeline

`npm run build` runs `tsc -b`, then [`scripts/generate-sitemap.mjs`](scripts/generate-sitemap.mjs), then `vite build`, then [`scripts/prerender.mjs`](scripts/prerender.mjs).

1. **Sitemap.** `generate-sitemap.mjs` writes `public/sitemap.xml` with seven indexable URLs: `/`, `/download`, `/security`, `/changelog`, `/support`, `/privacy`, `/terms`. `/account` and 404 stay out of the sitemap.
2. **Client build.** Vite emits hashed assets into `dist/`.
3. **SSR bundle.** `prerender.mjs` builds `src/entry-server.tsx` into a temporary `.ssr-dist` bundle, renders each route with `StaticRouter` + `renderToString`, and injects title, description, robots, canonical, Open Graph, Twitter Card, and JSON-LD.
4. **HTML output.** Prerender writes `/`, `/privacy`, `/terms`, `/security`, `/download`, `/changelog`, `/support`, `/account`, and `/404` (`dist/404.html`). English is the prerender language.

Crawlers can read those HTML files without executing JavaScript. [`public/robots.txt`](public/robots.txt) allows `/` and points to `https://aegispc.web.id/sitemap.xml`. [`public/.well-known/security.txt`](public/.well-known/security.txt) publishes the RFC 9116 contact, policy, and preferred languages `en, id`. [`vercel.json`](vercel.json) enables `cleanUrls`, disables trailing slashes, and sets security headers plus long-cache rules for `/assets/*`.

---

## Tech Stack

From [`package.json`](package.json) (`aegis-web@1.5.1`):

| Layer | Actual packages |
| --- | --- |
| UI | React 19, React DOM 19, React Router 7 |
| Language | TypeScript 5.7 |
| Bundler | Vite 6, `@vitejs/plugin-react` |
| Styling | Tailwind CSS v4 via `@tailwindcss/vite` |
| Motion | GSAP 3 + ScrollTrigger, Lenis |
| Icons | Lucide React |
| Hosting | Vercel, build-time SSR prerender |

Local Vite dev server: port `5173`, `host: true` ([`vite.config.ts`](vite.config.ts)).

---

## Project Structure

```text
├── public/
│   ├── .well-known/security.txt
│   ├── media/README.md
│   ├── apple-touch-icon.png
│   ├── favicon.png
│   ├── logo.png
│   ├── logo-banner.png
│   ├── og-image.png
│   ├── robots.txt
│   ├── site.webmanifest
│   └── sitemap.xml
├── scripts/
│   ├── generate-sitemap.mjs
│   ├── prerender.mjs
│   └── verify-i18n.mjs
├── src/
│   ├── components/
│   │   ├── account/
│   │   ├── AegisMockups.tsx
│   │   ├── Header.tsx
│   │   ├── LanguageSwitcher.tsx
│   │   ├── SeoHead.tsx
│   │   └── ...home sections
│   ├── config/site.ts
│   ├── contexts/
│   │   ├── AccountContext.tsx
│   │   └── LanguageContext.tsx
│   ├── data/
│   ├── hooks/useLatestRelease.ts
│   ├── i18n/
│   │   ├── en.ts
│   │   ├── id.ts
│   │   ├── index.ts
│   │   └── types.ts
│   ├── pages/
│   │   ├── AccountPage.tsx
│   │   ├── ChangelogPage.tsx
│   │   ├── DownloadPage.tsx
│   │   ├── HomePage.tsx
│   │   ├── NotFoundPage.tsx
│   │   ├── PrivacyPage.tsx
│   │   ├── SecurityPage.tsx
│   │   ├── SupportPage.tsx
│   │   └── TermsPage.tsx
│   ├── services/cloudApi.ts
│   ├── App.tsx
│   ├── entry-server.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── logo.png
├── package.json
├── vercel.json
└── vite.config.ts
```

`src/main.tsx` hydrates prerendered markup with `hydrateRoot` when `#root` already has children; otherwise it mounts with `createRoot`.

---

## Environment Variables

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `VITE_AEGIS_API_URL` | No | `https://api.aegispc.web.id` | Cloud API origin used by `/account`. Read in [`src/config/site.ts`](src/config/site.ts). |

No other Vite environment variables are referenced by the production source. Google Sign-In uses the web client ID returned by the API auth-config response.

Create a local `.env` only if you need to point the account portal at a different API origin:

```bash
VITE_AEGIS_API_URL=https://api.aegispc.web.id
```

---

## Local Development

```bash
npm install
npm run dev
```

The dev server listens on [http://localhost:5173](http://localhost:5173).

Verification and production build:

```bash
node scripts/verify-i18n.mjs
npx tsc --noEmit
npm run build
npm run preview
```

`npm run verify:i18n` is the package-script alias for `node scripts/verify-i18n.mjs`. `npm run preview` serves the prerendered `dist/` output.

---

## Deployment

Pushes to `main` on [Shiki-12/aegis-web](https://github.com/Shiki-12/aegis-web) trigger the Vercel production deploy for [https://aegispc.web.id](https://aegispc.web.id). The Vercel build runs `npm run build`, which type-checks, regenerates the sitemap, builds the client bundle, and prerenders every documented route.

---

## Related Repositories

| Repository | Role |
| --- | --- |
| [Shiki-12/Aegis-pc](https://github.com/Shiki-12/Aegis-pc) | Windows desktop app, cloud service, and GitHub Releases for `.exe`, `.msi`, `.apk`, and `SHA256SUMS.txt`. |
| [Shiki-12/aegis-mobile](https://github.com/Shiki-12/aegis-mobile) | Android companion source for the Flutter APK. |

Release page for the current fallback: [AegisPC v1.5.1](https://github.com/Shiki-12/Aegis-pc/releases/tag/v1.5.1).

---

## License

MIT — see [LICENSE](LICENSE).
