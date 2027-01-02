import { Link } from 'react-router-dom'
import { ArrowLeft, Download } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'

export function NotFoundPage() {
  const { t } = useLanguage()

  return (
    <section className="flex min-h-[calc(100svh-72px)] flex-col justify-center bg-[var(--bg)] pt-[72px] text-[var(--ink)]">
      <div className="editorial-container py-20">
        <div className="mb-8 flex flex-wrap items-center gap-4 border-y border-[var(--border)] py-3 font-mono-tech text-[11px] text-[var(--ink-muted)]">
          <span className="inline-flex items-center gap-2 text-[var(--accent)]">
            <span className="tally-dot" aria-hidden="true" />
            <span>{t.notFound.http}</span>
          </span>
          <span>{t.notFound.route}</span>
          <span>{t.notFound.host}</span>
        </div>

        <h1 className="text-[clamp(56px,12vw,168px)] font-extrabold leading-[0.86] tracking-[-0.055em]">
          {t.notFound.titleBefore}
          <span className="font-editorial-serif font-normal tracking-[-0.01em]">{t.notFound.titleAccent}</span>
        </h1>

        <p className="mt-6 max-w-[48ch] text-[17px] leading-[1.6] text-[var(--ink-muted)]">{t.notFound.lead}</p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Link to="/" className="btn-editorial">
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            <span>{t.notFound.back}</span>
          </Link>
          <Link to="/download" className="btn-editorial-ghost min-h-[46px] px-6">
            <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>{t.notFound.download}</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
