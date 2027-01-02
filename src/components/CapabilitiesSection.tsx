import { useLanguage } from '../contexts/LanguageContext'

export function CapabilitiesSection() {
  const { t } = useLanguage()

  return (
    <section
      id="safety"
      className="bg-[var(--paper)] py-[var(--section-pad)] text-[var(--ink-on-paper)]"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 items-end gap-6 border-b border-[var(--border-light)] pb-8 lg:grid-cols-12">
          <span className="font-mono-tech text-[11px] font-bold text-[var(--ink-on-paper)] lg:col-span-3">
            {t.capabilities.index}
          </span>
          <h2 className="reveal-heading heading-h2 lg:col-span-9">
            <span className="line-mask">
              <span className="reveal-line line-mask-inner">
                {t.capabilities.headingBefore}
                <span className="font-editorial-serif font-normal">{t.capabilities.headingAccent}</span>
                {t.capabilities.headingAfter}
              </span>
            </span>
          </h2>
        </div>

        <div className="mt-12 border-t border-[var(--border-light)]">
          {t.capabilities.items.map((pillar) => (
            <div
              key={pillar.index}
              className="cap-row grid grid-cols-1 items-start gap-6 border-b border-[var(--border-light)] py-9 lg:grid-cols-12 lg:py-11"
            >
              <span className="font-mono-tech pt-2 text-[12px] text-[var(--ink-muted-light)] lg:col-span-1">
                {pillar.index}
              </span>

              <h3 className="text-[clamp(28px,3.1vw,52px)] font-bold leading-[0.95] tracking-[-0.045em] text-[var(--ink-on-paper)] lg:col-span-4">
                {pillar.title}
              </h3>

              <p className="max-w-[40ch] pt-1 text-[16px] leading-[1.58] text-[var(--ink-on-paper)]/85 lg:col-span-4">
                {pillar.copy}
              </p>

              <ul className="m-0 flex list-none flex-col p-0 lg:col-span-3">
                {pillar.tags.map((tag) => (
                  <li
                    key={tag}
                    className="border-b border-[var(--border-light)] py-2 font-mono-tech text-[11px] text-[var(--ink-muted-light)] last:border-b-0"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
