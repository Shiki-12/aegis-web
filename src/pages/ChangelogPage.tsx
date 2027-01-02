import { ArrowUpRight } from 'lucide-react'
import { SITE_CONFIG } from '../config/site'
import { useLanguage } from '../contexts/LanguageContext'
import { fill } from '../i18n'
import type { ChangelogTag } from '../data/changelogData'

const TAG_STYLE: Record<ChangelogTag, string> = {
  ADDED: 'border-[#10b981]/40 text-[#10b981]',
  IMPROVED: 'border-[#edeae3]/25 text-[#edeae3]',
  SECURITY: 'border-[#ff3b1f]/50 text-[#ff3b1f]',
  FIX: 'border-[#f59e0b]/45 text-[#f59e0b]',
}

export function ChangelogPage() {
  const { t } = useLanguage()
  const releases = t.changelog.releases.map((rel) => ({
    ...rel,
    url: `https://github.com/shiki-12/aegis-pc/releases/tag/${rel.version}`,
  }))

  return (
    <div className="min-h-screen bg-[var(--bg)] pt-[72px] text-[var(--ink)]">
      <div className="border-b border-[var(--border)]">
        <div className="editorial-container flex flex-wrap items-center justify-between gap-4 py-3.5 font-mono-tech text-[10px] text-[var(--ink-muted)] sm:text-[11px]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="text-[var(--ink)]">{t.changelog.slate}</span>
            <span>{t.changelog.curated}</span>
            <span>{fill(t.changelog.entries, { count: String(releases.length).padStart(2, '0') })}</span>
          </div>
          <a href={SITE_CONFIG.releasesUrl} target="_blank" rel="noreferrer" className="text-[var(--ink)] transition hover:text-[var(--accent)]">
            {t.changelog.allGithub}
          </a>
        </div>
      </div>

      <section className="border-b border-[var(--border)] py-16 md:py-20">
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                <span className="tally-dot" aria-hidden="true" />
                <span>{t.changelog.eyebrow}</span>
              </span>
            </div>
            <div className="lg:col-span-9">
              <h1 className="text-[clamp(38px,5.4vw,80px)] font-bold leading-[0.95] tracking-[-0.045em]">
                {t.changelog.titleBefore}
                <span className="font-editorial-serif font-normal tracking-[-0.01em]">{t.changelog.titleAccent}</span>
                {t.changelog.titleAfter}
              </h1>
              <p className="mt-5 max-w-[58ch] text-[17px] leading-[1.6] text-[var(--ink-muted)]">{t.changelog.lead}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="editorial-container">
          <div className="border-t border-[var(--border)]">
            {releases.map((rel, idx) => (
              <article key={rel.version} className="grid grid-cols-1 gap-8 border-b border-[var(--border)] py-12 lg:grid-cols-12">
                <div className="space-y-2 lg:col-span-3">
                  <div className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
                    ({String(idx + 1).padStart(2, '0')}) · {rel.date}
                  </div>
                  <div className="tabular-nums text-3xl font-bold tracking-[-0.04em] text-[var(--ink)]">{rel.version}</div>
                  <a
                    href={rel.url}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link inline-flex items-center gap-1 pt-1 font-mono-tech text-[10px] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  >
                    <span>{t.changelog.assets}</span>
                    <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
                  </a>
                </div>
                <div className="space-y-5 lg:col-span-9">
                  <h2 className="text-[clamp(24px,2.4vw,34px)] font-bold leading-[1.12] tracking-[-0.03em] text-[var(--ink)]">{rel.title}</h2>
                  <p className="max-w-[64ch] text-[15px] leading-[1.65] text-[var(--ink-muted)]">{rel.summary}</p>
                  <ul className="m-0 list-none space-y-2.5 border-t border-[var(--border)] pt-5 p-0">
                    {rel.items.map((item, i) => (
                      <li key={i} className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:gap-4">
                        <span className={`w-fit shrink-0 border px-2 py-0.5 font-mono-tech text-[9px] ${TAG_STYLE[item.tag as ChangelogTag]}`}>
                          {item.tag}
                        </span>
                        <span className="text-[15px] leading-[1.6] text-[var(--ink)]/90">{item.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
