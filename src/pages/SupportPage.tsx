import { useMemo, useState } from 'react'
import { Bug, ChevronDown, Mail, Search, ShieldAlert } from 'lucide-react'
import { SITE_CONFIG } from '../config/site'
import { FAQ_CATEGORIES, FAQ_ITEMS, type FaqCategory } from '../data/faqData'

export function SupportPage() {
  const [category, setCategory] = useState<'All' | FaqCategory>('All')
  const [query, setQuery] = useState('')
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0]?.id ?? '')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return FAQ_ITEMS.filter((item) => {
      const catMatch = category === 'All' || item.category === category
      const textMatch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      return catMatch && textMatch
    })
  }, [category, query])

  return (
    <div className="min-h-screen bg-[var(--bg)] pt-[72px] text-[var(--ink)]">
      {/* Slate Bar */}
      <div className="border-b border-[var(--border)]">
        <div className="editorial-container flex flex-wrap items-center justify-between gap-4 py-3.5 font-mono-tech text-[10px] text-[var(--ink-muted)] sm:text-[11px]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="text-[var(--ink)]">HELP // SUPPORT-01</span>
            <span>FAQ ITEMS: {FAQ_ITEMS.length}</span>
            <span>CONTACT: {SITE_CONFIG.contactEmail}</span>
          </div>
          <span>RESPONSE: BEST EFFORT</span>
        </div>
      </div>

      {/* Hero */}
      <section className="border-b border-[var(--border)] py-16 md:py-20">
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                <span className="tally-dot" aria-hidden="true" />
                <span>Help Center</span>
              </span>
            </div>
            <div className="lg:col-span-9">
              <h1 className="text-[clamp(38px,5.4vw,80px)] font-bold leading-[0.95] tracking-[-0.045em]">
                Support &amp; <span className="font-editorial-serif font-normal tracking-[-0.01em]">answers</span>.
              </h1>
              <p className="mt-5 max-w-[58ch] text-[17px] leading-[1.6] text-[var(--ink-muted)]">
                Troubleshooting SmartScreen, Google Sign-In, Fleet LAN ports (TCP 19430 / UDP 19431), rollback
                recovery, and account deletion requests.
              </p>

              {/* Search Input */}
              <div className="relative mt-8 max-w-xl">
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
                  strokeWidth={1.5}
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search FAQ (e.g. SmartScreen, 19430, BYOK, delete)..."
                  aria-label="Search frequently asked questions"
                  className="w-full border border-[var(--border)] bg-[var(--surface)] py-3.5 pl-11 pr-4 text-[15px] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--ink)] focus:outline-none"
                />
              </div>

              {/* Category Filter Pills */}
              <div className="mt-5 flex flex-wrap gap-2">
                {FAQ_CATEGORIES.map((cat) => {
                  const active = cat === category
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`rounded-full px-3.5 py-1.5 font-mono-tech text-[10px] transition ${
                        active
                          ? 'bg-[var(--ink)] text-[var(--bg)]'
                          : 'border border-[var(--border)] text-[var(--ink-muted)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {cat}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-14 md:py-20">
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <div className="font-mono-tech text-[11px] font-bold text-[var(--ink)]">
                (01) Frequently Asked ({filtered.length})
              </div>
            </div>

            <div className="lg:col-span-9">
              {filtered.length === 0 ? (
                <div className="border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
                  <p className="text-[15px] text-[var(--ink-muted)]">
                    No matching FAQ items found for &ldquo;{query}&rdquo;.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('')
                      setCategory('All')
                    }}
                    className="btn-editorial-ghost mt-4"
                  >
                    Reset filters
                  </button>
                </div>
              ) : (
                <div className="border-t border-[var(--border)]">
                  {filtered.map((item) => {
                    const isOpen = openId === item.id
                    return (
                      <div key={item.id} className="border-b border-[var(--border)]">
                        <button
                          type="button"
                          onClick={() => setOpenId(isOpen ? '' : item.id)}
                          aria-expanded={isOpen}
                          className="flex w-full items-start justify-between gap-6 py-6 text-left transition-colors hover:bg-[#edeae3]/[0.02]"
                        >
                          <div className="space-y-2">
                            <span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
                              {item.category}
                            </span>
                            <h2 className="text-[clamp(18px,1.7vw,22px)] font-semibold leading-[1.3] tracking-[-0.02em] text-[var(--ink)]">
                              {item.question}
                            </h2>
                          </div>
                          <ChevronDown
                            className={`mt-6 h-5 w-5 shrink-0 text-[var(--ink-muted)] transition-transform duration-300 ${
                              isOpen ? 'rotate-180 text-[var(--ink)]' : ''
                            }`}
                            strokeWidth={1.5}
                          />
                        </button>

                        {isOpen && (
                          <div className="max-w-[68ch] pb-7 pr-8 text-[15px] leading-[1.75] text-[var(--ink)]/85">
                            {item.answer}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Direct Contact Cards */}
      <section className="border-t border-[var(--border)] bg-[var(--surface)] py-16 md:py-20">
        <div className="editorial-container">
          <div className="mb-10 flex items-center gap-3 font-mono-tech text-[11px] font-bold text-[var(--ink)]">
            <span>(02) Direct Channels</span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="group flex flex-col justify-between gap-6 border border-[var(--border)] bg-[var(--bg)] p-6 transition hover:border-[var(--ink)]"
            >
              <Mail className="h-5 w-5 text-[var(--ink-muted)] transition group-hover:text-[var(--accent)]" strokeWidth={1.5} />
              <div>
                <h3 className="text-lg font-bold tracking-[-0.02em]">Email Support</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--ink-muted)]">
                  General help, Google OAuth inquiries, and permanent account deletion requests.
                </p>
                <div className="mt-4 font-mono text-[12px] text-[var(--ink)]">{SITE_CONFIG.contactEmail} →</div>
              </div>
            </a>

            <a
              href={SITE_CONFIG.issuesUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col justify-between gap-6 border border-[var(--border)] bg-[var(--bg)] p-6 transition hover:border-[var(--ink)]"
            >
              <Bug className="h-5 w-5 text-[var(--ink-muted)] transition group-hover:text-[var(--accent)]" strokeWidth={1.5} />
              <div>
                <h3 className="text-lg font-bold tracking-[-0.02em]">GitHub Issues</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--ink-muted)]">
                  Report reproducible desktop bugs, hardware sensor quirks, or request new features.
                </p>
                <div className="mt-4 font-mono text-[12px] text-[var(--ink)]">Open an issue ↗</div>
              </div>
            </a>

            <a
              href={SITE_CONFIG.securityAdvisoriesUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col justify-between gap-6 border border-[var(--border)] bg-[var(--bg)] p-6 transition hover:border-[var(--ink)]"
            >
              <ShieldAlert className="h-5 w-5 text-[var(--ink-muted)] transition group-hover:text-[var(--accent)]" strokeWidth={1.5} />
              <div>
                <h3 className="text-lg font-bold tracking-[-0.02em]">Security Reports</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--ink-muted)]">
                  Private disclosure for vulnerabilities in the Rust daemon, AST guard, or cloud API.
                </p>
                <div className="mt-4 font-mono text-[12px] text-[var(--ink)]">Private advisory ↗</div>
              </div>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
