import { ArrowRight } from 'lucide-react'
import { GITHUB_RELEASES_URL } from '../data/aegisContent'
import { useLanguage } from '../contexts/LanguageContext'
import { DevlogVisual } from './AegisMockups'
import type { DevlogEntry } from '../data/aegisContent'

export function DevlogSection() {
  const { t } = useLanguage()

  return (
    <section
      id="devlog"
      className="bg-[var(--paper)] py-[var(--section-pad)] text-[var(--ink-on-paper)]"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 items-end gap-6 border-b border-[var(--border-light)] pb-8 lg:grid-cols-12">
          <span className="font-mono-tech text-[11px] font-bold text-[var(--ink-on-paper)] lg:col-span-3">
            {t.devlog.index}
          </span>
          <h2 className="reveal-heading heading-h2 lg:col-span-7">
            <span className="line-mask">
              <span className="reveal-line line-mask-inner">
                {t.devlog.headingBefore}
                <span className="font-editorial-serif font-normal">{t.devlog.headingAccent}</span>
                {t.devlog.headingAfter}
              </span>
            </span>
          </h2>
          <div className="lg:col-span-2 lg:justify-self-end">
            <a
              href={GITHUB_RELEASES_URL}
              target="_blank"
              rel="noreferrer"
              className="editorial-link inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[var(--ink-on-paper)]"
            >
              <span>{t.devlog.allReleases}</span>
              <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <ul className="m-0 mt-12 grid list-none grid-cols-1 gap-x-6 gap-y-12 p-0 md:grid-cols-3">
          {t.devlog.items.map((entry) => (
            <li key={entry.title} className="devlog-item">
              <a
                href={GITHUB_RELEASES_URL}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full flex-col gap-4"
              >
                <div className="overflow-hidden transition-transform duration-500 ease-out group-hover:scale-[1.015]">
                  <DevlogVisual id={entry.visualId as DevlogEntry['visualId']} />
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-[var(--border-light)] pt-3 font-mono-tech text-[11px] text-[var(--ink-muted-light)]">
                  <span>{entry.date}</span>
                  <span>{entry.category}</span>
                </div>

                <h3 className="text-[clamp(21px,1.8vw,28px)] font-semibold leading-[1.12] tracking-[-0.03em] text-[var(--ink-on-paper)] transition-transform duration-300 group-hover:translate-x-1">
                  {entry.title}
                </h3>

                <p className="max-w-[42ch] text-[15px] leading-[1.55] text-[var(--ink-muted-light)]">
                  {entry.excerpt}
                </p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
