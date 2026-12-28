import { FEATURED_SCENARIOS } from '../data/aegisContent'
import { ActionPlanMockup, FleetGridMockup, FloatingPillMockup } from './AegisMockups'

export function FeaturedScenariosSection() {
  return (
    <section
      id="scenarios"
      className="relative bg-[var(--surface)] py-[var(--section-pad)] text-[var(--ink)]"
    >
      <div className="editorial-container">
        {/* Section Head */}
        <div className="grid grid-cols-1 items-end gap-6 border-b border-[var(--border)] pb-8 lg:grid-cols-12">
          <span className="font-mono-tech text-[11px] font-bold text-[var(--ink)] lg:col-span-3">
            (03) Featured
          </span>
          <h2 className="reveal-heading heading-h2 lg:col-span-9">
            <span className="line-mask">
              <span className="reveal-line line-mask-inner">
                Three scenarios, <span className="font-editorial-serif font-normal">trigger</span> to rollback.
              </span>
            </span>
          </h2>
        </div>

        {/* Sticky Stacking Editorial Cards (exact reference rhythm) */}
        <div className="mt-12 flex flex-col gap-10">
          {FEATURED_SCENARIOS.map((scenario, idx) => {
            const stickyTop = idx === 0 ? 'lg:top-[96px]' : idx === 1 ? 'lg:top-[120px]' : 'lg:top-[144px]'
            return (
              <article
                key={scenario.counter}
                className={`featured-card grid grid-cols-1 overflow-hidden border border-[var(--border)] bg-[var(--bg)] lg:sticky ${stickyTop} lg:grid-cols-12`}
              >
                {/* Left: 8-Col Visual Frame with subtle inner scroll parallax */}
                <div className="relative overflow-hidden border-b border-[var(--border)] bg-[#0f0f0e] p-4 sm:p-6 lg:col-span-7 lg:min-h-[460px] lg:border-b-0 lg:border-r xl:col-span-8">
                  <div className="featured-parallax h-full w-full">
                    {scenario.visualId === 'crash-recovery' && <ActionPlanMockup variant="card" />}
                    {scenario.visualId === 'ram-bottleneck' && <FloatingPillMockup mode="ram" />}
                    {scenario.visualId === 'fleet-lan' && <FleetGridMockup />}
                  </div>
                </div>

                {/* Right: 4-Col Narrative & Structured Key-Value Spec Table */}
                <div className="flex flex-col justify-between gap-8 p-6 sm:p-8 lg:col-span-5 xl:col-span-4">
                  <div className="flex items-center justify-between font-mono-tech text-[11px] text-[var(--ink-muted)]">
                    <span>
                      {scenario.counter} · {scenario.category}
                    </span>
                    <span>{scenario.year}</span>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-[clamp(28px,2.8vw,44px)] font-bold leading-[0.96] tracking-[-0.04em] text-[var(--ink)]">
                      {scenario.title}
                    </h3>
                    <p className="text-[16px] leading-[1.5] text-[var(--ink-muted)]">
                      {scenario.logline}
                    </p>
                  </div>

                  {/* Structured Technical Spec Table */}
                  <dl className="m-0 border-t border-[var(--border)]">
                    {scenario.specs.map((spec) => (
                      <div
                        key={spec.key}
                        className="grid grid-cols-12 gap-3 border-b border-[var(--border)] py-3 font-mono-tech text-[10px]"
                      >
                        <dt className="col-span-4 text-[var(--ink-muted)]">{spec.key}</dt>
                        <dd className="col-span-8 m-0 text-[var(--ink)]">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
