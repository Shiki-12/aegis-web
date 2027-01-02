import { useEffect, useState, type ReactNode } from 'react'
import { Check, Link2, Printer } from 'lucide-react'
import { SITE_CONFIG } from '../config/site'
import { useLanguage } from '../contexts/LanguageContext'
import { fill } from '../i18n'

export interface DocTocItem {
  id: string
  index: string
  title: string
}

interface DocLayoutProps {
  docCode: string
  effectiveDate?: string
  version?: string
  readTime: string
  eyebrow: string
  title: string
  accentWord?: string
  lead: string
  toc: DocTocItem[]
  summaryBox?: ReactNode
  children: ReactNode
}

export function DocLayout({
  docCode,
  effectiveDate = SITE_CONFIG.effectiveDate,
  version = SITE_CONFIG.docVersion,
  readTime,
  eyebrow,
  title,
  accentWord,
  lead,
  toc,
  summaryBox,
  children,
}: DocLayoutProps) {
  const { t } = useLanguage()
  const [activeId, setActiveId] = useState<string>(toc[0]?.id ?? '')
  const [copiedPage, setCopiedPage] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined' || !toc.length) return

    const elements = toc
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null)

    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-96px 0px -65% 0px', threshold: 0 }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [toc])

  const handleCopyPageLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopiedPage(true)
      window.setTimeout(() => setCopiedPage(false), 1800)
    } catch {
      // Ignore clipboard failures
    }
  }

  const handleJump = (id: string) => {
    setActiveId(id)
    const el = document.getElementById(id)
    if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.history.replaceState(null, '', `#${id}`)
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] pt-[72px] text-[var(--ink)]">
      {/* Director's Slate Metadata Bar */}
      <div className="border-b border-[var(--border)] bg-[var(--bg)]">
        <div className="editorial-container flex flex-wrap items-center justify-between gap-4 py-3.5">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono-tech text-[10px] text-[var(--ink-muted)] sm:text-[11px]">
            <span className="text-[var(--ink)]">{docCode}</span>
            <span>{fill(t.doc.effective, { date: effectiveDate.toUpperCase() })}</span>
            <span>{fill(t.doc.version, { version })}</span>
            <span>{fill(t.doc.readTime, { time: readTime })}</span>
          </div>

          <div className="flex items-center gap-2 print:hidden">
            <button
              type="button"
              onClick={handleCopyPageLink}
              className="btn-editorial-ghost min-h-[32px] px-3 py-1.5 text-[10px]"
            >
              {copiedPage ? (
                <>
                  <Check className="h-3 w-3 text-[#10b981]" strokeWidth={1.75} />
                  <span>{t.doc.copied}</span>
                </>
              ) : (
                <>
                  <Link2 className="h-3 w-3" strokeWidth={1.5} />
                  <span>{t.doc.copyLink}</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-editorial-ghost min-h-[32px] px-3 py-1.5 text-[10px]"
            >
              <Printer className="h-3 w-3" strokeWidth={1.5} />
              <span>{t.doc.print}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Document Hero Header (Immediately readable — zero opacity:0 traps!) */}
      <div className="border-b border-[var(--border)] bg-[var(--bg)] py-14 md:py-20">
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                <span className="tally-dot" aria-hidden="true" />
                <span>{eyebrow}</span>
              </span>
            </div>

            <div className="lg:col-span-9">
              <h1 className="text-[clamp(36px,5.2vw,76px)] font-bold leading-[0.96] tracking-[-0.045em] text-[var(--ink)]">
                {accentWord && title.includes(accentWord) ? (
                  <>
                    {title.split(accentWord)[0]}
                    <span className="font-editorial-serif font-normal tracking-[-0.01em]">{accentWord}</span>
                    {title.split(accentWord).slice(1).join(accentWord)}
                  </>
                ) : (
                  title
                )}
              </h1>
              <p className="mt-6 max-w-[64ch] text-[17px] leading-[1.65] text-[var(--ink-muted)] md:text-[19px]">
                {lead}
              </p>

              {summaryBox && <div className="mt-10 max-w-[78ch]">{summaryBox}</div>}
            </div>
          </div>
        </div>
      </div>

      {/* 2-Column Editorial Reading Grid */}
      <div className="editorial-container py-14 md:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[240px_1fr] lg:gap-16">
          {/* Left: Sticky Table of Contents */}
          <aside className="hidden print:hidden lg:block" aria-label={t.doc.tocAria}>
            <div className="sticky top-[96px]">
              <div className="mb-4 font-mono-tech text-[10px] text-[var(--ink-muted)]">{t.doc.contents}</div>
              <nav className="border-t border-[var(--border)]">
                {toc.map((item) => {
                  const isActive = activeId === item.id
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault()
                        handleJump(item.id)
                      }}
                      className={`group flex items-baseline gap-2.5 border-b border-[var(--border)] py-2.5 text-[13px] transition-colors ${
                        isActive ? 'text-[var(--ink)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <span
                        className={`font-mono-tech text-[10px] transition-colors ${
                          isActive ? 'text-[var(--accent)]' : 'text-[var(--ink-muted)]'
                        }`}
                      >
                        {item.index}
                      </span>
                      <span className={`leading-snug ${isActive ? 'font-medium' : 'font-normal'}`}>
                        {item.title}
                      </span>
                    </a>
                  )
                })}
              </nav>
            </div>
          </aside>

          {/* Mobile TOC Jump Strip */}
          <nav
            aria-label={t.doc.sectionIndex}
            className="flex gap-2 overflow-x-auto pb-2 lg:hidden print:hidden"
          >
            {toc.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  handleJump(item.id)
                }}
                className={`shrink-0 rounded-full border px-3 py-1.5 font-mono-tech text-[10px] transition ${
                  activeId === item.id
                    ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]'
                    : 'border-[var(--border)] text-[var(--ink-muted)]'
                }`}
              >
                {item.index} {item.title}
              </a>
            ))}
          </nav>

          {/* Right: Long-Form Reading Content */}
          <article className="doc-prose min-w-0 max-w-[68ch] space-y-14 text-[16px] leading-[1.75] text-[var(--ink)]/90">
            {children}
          </article>
        </div>
      </div>
    </div>
  )
}

interface DocSectionProps {
  id: string
  index: string
  title: string
  plainEnglish?: string
  children: ReactNode
}

export function DocSection({ id, index, title, plainEnglish, children }: DocSectionProps) {
  const { t } = useLanguage()
  const [copied, setCopied] = useState(false)

  const handleCopyAnchor = async () => {
    try {
      const url = `${window.location.origin}${window.location.pathname}#${id}`
      await navigator.clipboard.writeText(url)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      // Ignore clipboard failures
    }
  }

  return (
    <section id={id} className="scroll-mt-[100px] border-t border-[var(--border)] pt-8 first:border-t-0 first:pt-0">
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="font-mono-tech text-[11px] font-bold text-[var(--ink-muted)]">({index})</span>
        <button
          type="button"
          onClick={handleCopyAnchor}
          className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] text-[var(--ink-muted)] transition hover:text-[var(--ink)] print:hidden"
          title={t.doc.copySection}
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-[#10b981]" strokeWidth={1.75} />
              <span>{t.doc.copied}</span>
            </>
          ) : (
            <>
              <Link2 className="h-3 w-3" strokeWidth={1.5} />
              <span>#{id}</span>
            </>
          )}
        </button>
      </div>

      <h2 className="mb-5 text-[clamp(24px,2.5vw,34px)] font-bold leading-[1.12] tracking-[-0.03em] text-[var(--ink)]">
        {title}
      </h2>

      {plainEnglish && (
        <div className="mb-6 border-l-2 border-[var(--accent)] bg-[var(--surface)] px-5 py-4">
          <div className="mb-1.5 font-mono-tech text-[10px] text-[var(--accent)]">{t.doc.plain}</div>
          <p className="m-0 text-[15px] leading-[1.6] text-[var(--ink)]">{plainEnglish}</p>
        </div>
      )}

      <div className="space-y-4 text-[16px] leading-[1.75] text-[var(--ink)]/85">{children}</div>
    </section>
  )
}
