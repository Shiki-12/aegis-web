import fs from 'node:fs/promises'
import path from 'node:path'

const ROOT_DIR = process.cwd()
const PUBLIC_DIR = path.join(ROOT_DIR, 'public')
const DIST_DIR = path.join(ROOT_DIR, 'dist')
const SITE_URL = 'https://aegispc.web.id'
const LAST_MOD = new Date().toISOString().slice(0, 10)

const SITEMAP_ENTRIES = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/download', changefreq: 'weekly', priority: '0.9' },
  { path: '/security', changefreq: 'monthly', priority: '0.8' },
  { path: '/changelog', changefreq: 'weekly', priority: '0.8' },
  { path: '/support', changefreq: 'monthly', priority: '0.7' },
  { path: '/privacy', changefreq: 'monthly', priority: '0.5' },
  { path: '/terms', changefreq: 'monthly', priority: '0.5' },
]

function buildSitemapXml() {
  const urls = SITEMAP_ENTRIES.map(
    (entry) => `  <url>
    <loc>${SITE_URL}${entry.path}</loc>
    <lastmod>${LAST_MOD}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  ).join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
}

async function run() {
  const xml = buildSitemapXml()
  await fs.mkdir(PUBLIC_DIR, { recursive: true })
  const publicPath = path.join(PUBLIC_DIR, 'sitemap.xml')
  await fs.writeFile(publicPath, xml, 'utf-8')
  console.log(`[sitemap] Generated public/sitemap.xml (${SITEMAP_ENTRIES.length} URLs, lastmod=${LAST_MOD})`)

  // Also sync directly to dist/ if dist already exists
  try {
    await fs.access(DIST_DIR)
    await fs.writeFile(path.join(DIST_DIR, 'sitemap.xml'), xml, 'utf-8')
    console.log('[sitemap] Synced dist/sitemap.xml')
  } catch {
    // dist/ will receive public/sitemap.xml during vite build
  }
}

run().catch((err) => {
  console.error('[sitemap] FAILED:', err)
  process.exit(1)
})
