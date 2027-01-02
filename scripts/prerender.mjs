import fs from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { build as viteBuild } from 'vite'

const ROOT_DIR = process.cwd()
const DIST_DIR = path.join(ROOT_DIR, 'dist')
const SSR_DIR = path.join(ROOT_DIR, '.ssr-dist')
const SITE_URL = 'https://aegispc.web.id'
const OG_IMAGE = `${SITE_URL}/og-image.png`

const ROUTES = [
  { route: '/', output: 'index.html' },
  { route: '/privacy', output: 'privacy/index.html' },
  { route: '/terms', output: 'terms/index.html' },
  { route: '/security', output: 'security/index.html' },
  { route: '/download', output: 'download/index.html' },
  { route: '/changelog', output: 'changelog/index.html' },
  { route: '/support', output: 'support/index.html' },
  { route: '/account', output: 'account/index.html' },
  { route: '/404', output: '404.html' },
]

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function injectHeadTags(template, seo) {
  const canonicalUrl = seo.canonicalPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${seo.canonicalPath}`
  const robots = seo.noindex ? 'noindex, follow' : 'index, follow'
  const safeTitle = escapeHtml(seo.title)
  const safeDesc = escapeHtml(seo.description)

  let html = template

  // Remove existing route-specific meta/title/canonical tags so there are zero duplicates
  html = html.replace(/<title>[\s\S]*?<\/title>\s*/i, '')
  html = html.replace(/<meta\s+name="description"[^>]*>\s*/gi, '')
  html = html.replace(/<meta\s+name="robots"[^>]*>\s*/gi, '')
  html = html.replace(/<link\s+rel="canonical"[^>]*>\s*/gi, '')
  html = html.replace(/<meta\s+property="og:(?:type|url|title|description|image|site_name|image:width|image:height|image:alt)"[^>]*>\s*/gi, '')
  html = html.replace(/<meta\s+name="twitter:(?:card|url|title|description|image)"[^>]*>\s*/gi, '')
  html = html.replace(/<script\s+type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>\s*/gi, '')

  const jsonLdScripts = seo.jsonLd
    .map(
      (schema) =>
        `    <script type="application/ld+json" data-aegis-jsonld="true">${JSON.stringify(schema)}</script>`
    )
    .join('\n')

  const headBlock = [
    `    <title>${safeTitle}</title>`,
    `    <meta name="description" content="${safeDesc}" />`,
    `    <meta name="robots" content="${robots}" />`,
    `    <link rel="canonical" href="${canonicalUrl}" />`,
    `    <meta property="og:type" content="${seo.ogType ?? 'website'}" />`,
    `    <meta property="og:url" content="${canonicalUrl}" />`,
    `    <meta property="og:site_name" content="AegisPC" />`,
    `    <meta property="og:title" content="${safeTitle}" />`,
    `    <meta property="og:description" content="${safeDesc}" />`,
    `    <meta property="og:image" content="${OG_IMAGE}" />`,
    `    <meta property="og:image:width" content="1200" />`,
    `    <meta property="og:image:height" content="630" />`,
    `    <meta property="og:image:alt" content="AegisPC v1.5.1 — Windows Desktop, Android Companion, and Zero-Knowledge E2EE Cloud Remote." />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:url" content="${canonicalUrl}" />`,
    `    <meta name="twitter:title" content="${safeTitle}" />`,
    `    <meta name="twitter:description" content="${safeDesc}" />`,
    `    <meta name="twitter:image" content="${OG_IMAGE}" />`,
    jsonLdScripts,
  ].join('\n')

  return html.replace('</head>', `${headBlock}\n  </head>`)
}

async function run() {
  const templatePath = path.join(DIST_DIR, 'index.html')
  const template = await fs.readFile(templatePath, 'utf-8')

  // Build SSR bundle using Vite programmatically
  await viteBuild({
    build: {
      ssr: 'src/entry-server.tsx',
      outDir: '.ssr-dist',
      emptyOutDir: true,
    },
    logLevel: 'warn',
  })

  const ssrEntryUrl = pathToFileURL(path.join(SSR_DIR, 'entry-server.js')).href
  const { render } = await import(ssrEntryUrl)

  for (const { route, output } of ROUTES) {
    const { html: appHtml, seo } = render(route)
    const withHead = injectHeadTags(template, seo)
    const finalHtml = withHead.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)

    const outPath = path.join(DIST_DIR, output)
    await fs.mkdir(path.dirname(outPath), { recursive: true })
    await fs.writeFile(outPath, finalHtml, 'utf-8')
    console.log(`[prerender] ${route.padEnd(12)} -> dist/${output} (${Math.round(finalHtml.length / 1024)} KB)`)
  }

  // Clean temporary SSR bundle
  await fs.rm(SSR_DIR, { recursive: true, force: true })
}

run().catch((err) => {
  console.error('[prerender] FAILED:', err)
  process.exit(1)
})
