import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { SITE_CONFIG } from '../config/site'
import { FALLBACK_CHANGELOG, type ChangelogRelease, type ChangelogTag } from '../data/changelogData'

interface GitHubReleaseItem {
  tag_name?: string
  name?: string
  published_at?: string
  html_url?: string
  body?: string
}

function classifyTag(line: string): ChangelogTag {
  const lower = line.toLowerCase()
  if (/(security|guard|denylist|dpapi|minisign|ast|token|privacy|redact)/.test(lower)) return 'SECURITY'
  if (/(fix|bug|patch|resolve|crash|throttle|leak)/.test(lower)) return 'FIX'
  if (/(improv|optim|faster|refactor|reduce|polish|update)/.test(lower)) return 'IMPROVED'
  return 'ADDED'
}

function parseReleaseBody(body: string | undefined): {
  summary: string
  items: Array<{ tag: ChangelogTag; text: string }>
} {
  if (!body) {
    return {
      summary: 'See full release notes and installer assets on GitHub Releases.',
      items: [],
    }
  }

  const lines = body
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)

  const bullets = lines
    .filter((l) => /^[-*•]\s+/.test(l))
    .map((l) => l.replace(/^[-*•]\s+/, '').replace(/\*\*/g, '').replace(/`/g, '').trim())
    .filter((l) => l.length > 6)
    .slice(0, 6)

  const firstProse = lines.find((l) => !/^([#\-*•>]|```|\|)/.test(l) && l.length > 20)
  return {
    summary:
      firstProse?.replace(/\*\*/g, '').replace(/`/g, '').slice(0, 220) ??
      'Updated Windows installer and release improvements.',
    items: bullets.map((text) => ({ tag: classifyTag(text), text })),
  }
}

const TAG_STYLE: Record<ChangelogTag, string> = {
  ADDED: 'border-[#10b981]/40 text-[#10b981]',
  IMPROVED: 'border-[#edeae3]/25 text-[#edeae3]',
  SECURITY: 'border-[#ff3b1f]/50 text-[#ff3b1f]',
  FIX: 'border-[#f59e0b]/45 text-[#f59e0b]',
}

export function ChangelogPage() {
  const [releases, setReleases] = useState<ChangelogRelease[]>(FALLBACK_CHANGELOG)
  const [source, setSource] = useState<'fallback' | 'live'>('fallback')

  useEffect(() => {
    const controller = new AbortController()
    fetch('https://api.github.com/repos/shiki-12/aegis-pc/releases?per_page=10', {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`GitHub ${res.status}`)
        return res.json() as Promise<GitHubReleaseItem[]>
      })
      .then((data) => {
        if (!Array.isArray(data) || data.length === 0) return
        const mapped: ChangelogRelease[] = data.map((rel) => {
          const parsed = parseReleaseBody(rel.body)
          const formattedDate = rel.published_at
            ? new Date(rel.published_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })
            : 'Recent release'

          return {
            version: rel.tag_name ?? 'release',
            date: formattedDate,
            title: rel.name?.trim() || rel.tag_name || 'AegisPC Release',
            url: rel.html_url || SITE_CONFIG.releasesUrl,
            summary: parsed.summary,
            items: parsed.items,
          }
        })
        setReleases(mapped)
        setSource('live')
      })
      .catch(() => {
        // Keep clean static fallback
      })

    return () => controller.abort()
  }, [])

  return (
    <div className="min-h-screen bg-[var(--bg)] pt-[72px] text-[var(--ink)]">
      {/* Slate Bar */}
      <div className="border-b border-[var(--border)]">
        <div className="editorial-container flex flex-wrap items-center justify-between gap-4 py-3.5 font-mono-tech text-[10px] text-[var(--ink-muted)] sm:text-[11px]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="text-[var(--ink)]">LOG // CHANGELOG</span>
            <span>FEED: {source === 'live' ? 'GITHUB LIVE' : 'CURATED SNAPSHOT'}</span>
            <span>ENTRIES: {String(releases.length).padStart(2, '0')}</span>
          </div>
          <a
            href={SITE_CONFIG.releasesUrl}
            target="_blank"
            rel="noreferrer"
            className="text-[var(--ink)] transition hover:text-[var(--accent)]"
          >
            All releases on GitHub ↗
          </a>
        </div>
      </div>

      {/* Hero */}
      <section className="border-b border-[var(--border)] py-16 md:py-20">
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                <span className="tally-dot" aria-hidden="true" />
                <span>Release Notes</span>
              </span>
            </div>
            <div className="lg:col-span-9">
              <h1 className="text-[clamp(38px,5.4vw,80px)] font-bold leading-[0.95] tracking-[-0.045em]">
                Shipped <span className="font-editorial-serif font-normal tracking-[-0.01em]">notes</span> &amp;
                milestones.
              </h1>
              <p className="mt-5 max-w-[58ch] text-[17px] leading-[1.6] text-[var(--ink-muted)]">
                Engineering updates, safety hardening changes, and installer builds pulled directly from GitHub
                Releases.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Timeline */}
      <section className="py-14 md:py-20">
        <div className="editorial-container">
          <div className="border-t border-[var(--border)]">
            {releases.map((rel, idx) => (
              <article
                key={`${rel.version}-${idx}`}
                className="grid grid-cols-1 gap-8 border-b border-[var(--border)] py-12 lg:grid-cols-12"
              >
                {/* Left Column: Version & Date */}
                <div className="space-y-2 lg:col-span-3">
                  <div className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
                    ({String(idx + 1).padStart(2, '0')}) · {rel.date}
                  </div>
                  <div className="tabular-nums text-3xl font-bold tracking-[-0.04em] text-[var(--ink)]">
                    {rel.version}
                  </div>
                  <a
                    href={rel.url}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link inline-flex items-center gap-1 pt-1 font-mono-tech text-[10px] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  >
                    <span>Release assets</span>
                    <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
                  </a>
                </div>

                {/* Right Column: Notes & Tagged Items */}
                <div className="space-y-5 lg:col-span-9">
                  <h2 className="text-[clamp(24px,2.4vw,34px)] font-bold leading-[1.12] tracking-[-0.03em] text-[var(--ink)]">
                    {rel.title}
                  </h2>
                  <p className="max-w-[64ch] text-[15px] leading-[1.65] text-[var(--ink-muted)]">{rel.summary}</p>

                  {rel.items.length > 0 && (
                    <ul className="m-0 list-none space-y-2.5 border-t border-[var(--border)] pt-5 p-0">
                      {rel.items.map((item, i) => (
                        <li key={i} className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:gap-4">
                          <span
                            className={`w-fit shrink-0 border px-2 py-0.5 font-mono-tech text-[9px] ${TAG_STYLE[item.tag]}`}
                          >
                            {item.tag}
                          </span>
                          <span className="text-[15px] leading-[1.6] text-[var(--ink)]/90">{item.text}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
