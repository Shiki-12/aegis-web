const MANIFESTO_WORDS = [
  'AegisPC',
  'runs',
  'silently',
  'in',
  'your',
  'system',
  'tray',
  'like',
  'a',
  'native',
  'Windows',
  'daemon,',
  'investigates',
  'crashes',
  'and',
  'bottlenecks',
  'autonomously,',
  'and',
  'never',
  'mutates',
  'your',
  'PC',
  'without',
  'your',
  'explicit',
  'click.',
]

export function OverviewSection() {
  const stats = [
    { number: '<25', unit: 'MB', label: 'Tray Idle Memory' },
    { number: '100', unit: '%', label: 'Local SQLite & HITL Enforced' },
    { number: '12', unit: '+ PC', label: 'LAN Fleet Multi-PC Hub' },
  ]

  return (
    <section
      id="architecture"
      className="bg-[var(--paper)] py-[var(--section-pad)] text-[var(--ink-on-paper)]"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-20">
          {/* Left Index Mark */}
          <div className="lg:col-span-3">
            <h2 className="font-mono-tech pt-2 text-[11px] font-bold text-[var(--ink-on-paper)]">
              (01) Architecture
            </h2>
          </div>

          {/* Right Editorial Manifesto (word-by-word scroll-scrub reveal matching reference) */}
          <div className="lg:col-span-9">
            <p className="manifesto-scrub text-[clamp(28px,3.9vw,64px)] font-medium leading-[1.06] tracking-[-0.035em] text-[var(--ink-on-paper)]">
              {MANIFESTO_WORDS.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  className={`scrub-word inline-block mr-[0.26em] ${
                    word === 'autonomously,' || word === 'explicit' ? 'font-editorial-serif font-normal' : ''
                  }`}
                >
                  {word}
                </span>
              ))}
            </p>
          </div>

          {/* 3 Oversized Tabular-Nums Metrics */}
          <div className="grid grid-cols-1 gap-10 border-t border-[var(--border-light)] pt-8 sm:grid-cols-3 lg:col-span-9 lg:col-start-4 lg:gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="stat-item flex flex-col gap-3">
                <div className="tabular-nums text-[clamp(52px,6vw,106px)] font-bold leading-[0.88] tracking-[-0.055em] text-[var(--ink-on-paper)]">
                  {stat.number}
                  <span className="font-editorial-serif ml-1 text-[0.58em] font-normal tracking-normal">
                    {stat.unit}
                  </span>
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
