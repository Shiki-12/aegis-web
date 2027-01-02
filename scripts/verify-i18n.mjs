import { createServer } from 'vite'

function flatten(value, prefix = '', out = new Map()) {
  if (value === null || value === undefined) {
    out.set(prefix, value)
    return out
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => flatten(item, `${prefix}[${index}]`, out))
    return out
  }
  if (typeof value === 'object') {
    for (const [key, nested] of Object.entries(value)) {
      const next = prefix ? `${prefix}.${key}` : key
      flatten(nested, next, out)
    }
    return out
  }
  out.set(prefix, value)
  return out
}

function isPlaceholder(text) {
  return /TODO|FIXME|TBD|lorem ipsum|placeholder text/i.test(text)
}

async function run() {
  const server = await createServer({
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'error',
  })

  try {
    const enMod = await server.ssrLoadModule('/src/i18n/en.ts')
    const idMod = await server.ssrLoadModule('/src/i18n/id.ts')
    const en = flatten(enMod.en)
    const id = flatten(idMod.id)

    const missing = [...en.keys()].filter((key) => !id.has(key))
    const extra = [...id.keys()].filter((key) => !en.has(key))
    const empty = []
    const placeholders = []

    for (const [key, value] of en) {
      if (typeof value === 'string' && value.trim() === '') empty.push(`en:${key}`)
      if (typeof value === 'string' && isPlaceholder(value)) placeholders.push(`en:${key}`)
    }
    for (const [key, value] of id) {
      if (typeof value === 'string' && value.trim() === '') empty.push(`id:${key}`)
      if (typeof value === 'string' && isPlaceholder(value)) placeholders.push(`id:${key}`)
    }

    console.log(`[verify-i18n] EN keys: ${en.size}`)
    console.log(`[verify-i18n] ID keys: ${id.size}`)
    console.log(`[verify-i18n] missing: ${missing.length}`)
    console.log(`[verify-i18n] extra: ${extra.length}`)
    console.log(`[verify-i18n] empty: ${empty.length}`)
    console.log(`[verify-i18n] placeholders: ${placeholders.length}`)

    if (missing.length) {
      console.error('[verify-i18n] Missing in ID:')
      missing.slice(0, 40).forEach((key) => console.error(`  - ${key}`))
    }
    if (extra.length) {
      console.error('[verify-i18n] Extra in ID:')
      extra.slice(0, 40).forEach((key) => console.error(`  - ${key}`))
    }
    if (empty.length) {
      console.error('[verify-i18n] Empty strings:')
      empty.forEach((key) => console.error(`  - ${key}`))
    }
    if (placeholders.length) {
      console.error('[verify-i18n] Placeholder/TODO leftovers:')
      placeholders.forEach((key) => console.error(`  - ${key}`))
    }

    if (missing.length || extra.length || empty.length || placeholders.length || en.size !== id.size) {
      process.exit(1)
    }

    console.log('[verify-i18n] PASS · EN == ID · 0 missing · 0 extra · 0 empty')
  } finally {
    await server.close()
  }
}

run().catch((err) => {
  console.error('[verify-i18n] FAILED:', err)
  process.exit(1)
})
