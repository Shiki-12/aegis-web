import { useLanguage } from '../contexts/LanguageContext'

type MarqueeToken = { label: string; style: string }

function MarqueeItems({ tokens }: { tokens: MarqueeToken[] }) {
  return (
    <div className="flex shrink-0 items-center gap-10 pr-10 md:gap-14 md:pr-14">
      {tokens.map((token, idx) => (
        <div key={`${token.label}-${idx}`} className="flex items-center gap-10 md:gap-14">
          <span
            className={`whitespace-nowrap text-[clamp(38px,5.8vw,104px)] leading-[1.05] text-[var(--ink)] ${
              token.style === 'serif'
                ? 'font-editorial-serif font-normal tracking-[-0.015em]'
                : token.style === 'light'
                  ? 'font-light tracking-[-0.04em]'
                  : 'font-bold tracking-[-0.05em]'
            }`}
          >
            {token.label}
          </span>
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--ink-muted)]" aria-hidden="true" />
        </div>
      ))}
    </div>
  )
}

export function MarqueeSection() {
  const { t } = useLanguage()

  return (
    <section
      id="stack"
      className="marquee-wrapper overflow-hidden border-t border-[var(--border)] bg-[var(--bg)] py-20 text-[var(--ink)] md:py-24"
    >
      <div className="editorial-container mb-12 flex items-center justify-between gap-4">
        <h2 className="font-mono-tech text-[11px] text-[var(--ink-muted)]">{t.marquee.heading}</h2>
        <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">{t.marquee.stack}</span>
      </div>

      <div className="overflow-hidden py-2">
        <div className="marquee-track-left">
          <MarqueeItems tokens={t.marquee.row1} />
          <MarqueeItems tokens={t.marquee.row1} />
        </div>
      </div>

      <div className="overflow-hidden py-2">
        <div className="marquee-track-right">
          <MarqueeItems tokens={t.marquee.row2} />
          <MarqueeItems tokens={t.marquee.row2} />
        </div>
      </div>
    </section>
  )
}
