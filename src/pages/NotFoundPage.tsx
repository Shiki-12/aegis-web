import { Link } from 'react-router-dom'
import { ArrowLeft, Download } from 'lucide-react'

export function NotFoundPage() {
  return (
    <section className="flex min-h-[calc(100svh-72px)] flex-col justify-center bg-[var(--bg)] pt-[72px] text-[var(--ink)]">
      <div className="editorial-container py-20">
        <div className="mb-8 flex flex-wrap items-center gap-4 border-y border-[var(--border)] py-3 font-mono-tech text-[11px] text-[var(--ink-muted)]">
          <span className="inline-flex items-center gap-2 text-[var(--accent)]">
            <span className="tally-dot" aria-hidden="true" />
            <span>HTTP 404</span>
          </span>
          <span>404 // ROUTE NOT FOUND</span>
          <span>AEGISPC.WEB.ID</span>
        </div>

        <h1 className="text-[clamp(56px,12vw,168px)] font-extrabold leading-[0.86] tracking-[-0.055em]">
          Signal <span className="font-editorial-serif font-normal tracking-[-0.01em]">lost.</span>
        </h1>

        <p className="mt-6 max-w-[48ch] text-[17px] leading-[1.6] text-[var(--ink-muted)]">
          The page you requested does not exist on this server or has been moved. Return to the overview or download
          the latest Windows installer directly.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Link to="/" className="btn-editorial">
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            <span>Back to Overview</span>
          </Link>
          <Link to="/download" className="btn-editorial-ghost min-h-[46px] px-6">
            <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Download AegisPC</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
