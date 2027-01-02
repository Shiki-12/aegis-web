import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'

export function OverviewSection() {
  const { t } = useLanguage()
  const stats = [
    { number: '<25', unit: 'MB', label: t.overview.statIdle },
    { number: '100', unit: '%', label: t.overview.statHitl },
    { number: '3', unit: '', label: t.overview.statDevices },
  ]

  return (
    <section
      id="architecture"
      className="bg-[var(--paper)] py-[var(--section-pad)] text-[var(--ink-on-paper)]"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-20">
          <div className="lg:col-span-3">
            <h2 className="font-mono-tech pt-2 text-[11px] font-bold text-[var(--ink-on-paper)]">
              {t.overview.index}
            </h2>
          </div>

          <div className="lg:col-span-9">
            <p className="manifesto-scrub text-[clamp(28px,3.9vw,64px)] font-medium leading-[1.06] tracking-[-0.035em] text-[var(--ink-on-paper)]">
              {t.overview.manifesto.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  className={`scrub-word inline-block mr-[0.26em] ${
                    t.overview.manifestoAccents.includes(word) ? 'font-editorial-serif font-normal' : ''
                  }`}
                >
                  {word}
                </span>
              ))}
            </p>
            <p className="mt-7 max-w-[64ch] text-[16px] leading-[1.65] text-[var(--ink-muted-light)]">
              {t.overview.lead}
            </p>
            <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3 font-mono-tech text-[11px] text-[var(--ink-on-paper)]">
              <Link to="/download" className="editorial-link inline-flex items-center gap-1.5">
                <span>{t.overview.download}</span>
                <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
              </Link>
              <Link to="/security" className="editorial-link inline-flex items-center gap-1.5">
                <span>{t.overview.security}</span>
                <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
              </Link>
              <Link to="/support" className="editorial-link inline-flex items-center gap-1.5">
                <span>{t.overview.support}</span>
                <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-10 border-t border-[var(--border-light)] pt-8 sm:grid-cols-3 lg:col-span-9 lg:col-start-4 lg:gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="stat-item flex flex-col gap-3">
                <div className="tabular-nums text-[clamp(52px,6vw,106px)] font-bold leading-[0.88] tracking-[-0.055em] text-[var(--ink-on-paper)]">
                  {stat.number}
                  {stat.unit ? (
                    <span className="font-editorial-serif ml-1 text-[0.58em] font-normal tracking-normal">
                      {stat.unit}
                    </span>
                  ) : null}
                </div>
                <span className="font-mono-tech text-[11px] text-[var(--ink-muted-light)]">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
