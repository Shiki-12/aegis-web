import { Link } from 'react-router-dom'
import { ArrowUp, Download } from 'lucide-react'
import { SITE_CONFIG } from '../config/site'
import { useLanguage } from '../contexts/LanguageContext'
import { fill } from '../i18n'
import type { ReleaseInfo } from '../hooks/useLatestRelease'

interface FooterSectionProps {
  release: ReleaseInfo
  onScrollTop: () => void
  compact?: boolean
}

export function FooterSection({ release, onScrollTop, compact = false }: FooterSectionProps) {
  const { t } = useLanguage()

  return (
    <footer
      className={`relative overflow-hidden bg-[var(--bg)] text-[var(--ink)] print:hidden ${
        compact ? 'border-t border-[var(--border)] pt-14' : 'pt-24 md:pt-32'
      }`}
    >
      <div className="editorial-container">
        {!compact && (
          <div className="grid grid-cols-1 gap-8 border-b border-[var(--border)] pb-20 lg:grid-cols-12 lg:pb-24">
            <div className="flex items-center gap-2.5 font-mono-tech text-[11px] text-[var(--ink-muted)] lg:col-span-12">
              <span className="font-bold text-[var(--ink)]">{t.footer.fin}</span>
              <span>{t.footer.protect}</span>
            </div>

            <h2 className="reveal-heading text-[clamp(52px,10.5vw,178px)] font-extrabold leading-[0.88] tracking-[-0.055em] text-[var(--ink)] lg:col-span-12">
              <span className="line-mask">
                <span className="reveal-line line-mask-inner">{t.footer.keepLine1}</span>
              </span>
              <span className="line-mask">
                <span className="reveal-line line-mask-inner">
                  {t.footer.keepLine2Before}
                  <span className="font-editorial-serif font-normal tracking-[-0.01em]">{t.footer.keepAccent}</span>
                </span>
              </span>
            </h2>

            <div className="lg:col-span-7 lg:self-end">
              <a
                href={SITE_CONFIG.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="editorial-link-active inline-block break-all pb-1.5 text-[clamp(20px,2.4vw,40px)] font-medium leading-[1.1] tracking-[-0.03em] text-[var(--ink)]"
              >
                github.com/shiki-12/aegis-pc
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end lg:self-end">
              <Link to="/download" className="btn-editorial min-h-[54px] px-7 text-[15px]">
                <Download className="h-4 w-4" strokeWidth={1.5} />
                <span>{t.footer.downloadCta}</span>
              </Link>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:py-16">
          <div className="space-y-3 lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <img src="/logo.png" alt="" className="h-5 w-auto shrink-0 object-contain" />
              <span className="text-base font-bold tracking-[-0.03em] text-[var(--ink)]">AegisPC</span>
            </div>
            <p className="max-w-[34ch] text-[14px] leading-[1.6] text-[var(--ink-muted)]">
              {t.footer.blurb}
              <br />
              <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                {fill(t.footer.currentRelease, { version: release.version })}
                {release.assetSizeMb ? ` (${release.assetSizeMb})` : ''}
              </span>
            </p>
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="editorial-link inline-block font-mono text-[12px] text-[var(--ink)]/90"
            >
              {SITE_CONFIG.contactEmail}
            </a>
          </div>

          <nav aria-label={t.footer.productNav} className="space-y-3 lg:col-span-3">
            <h3 className="font-mono-tech text-[11px] font-normal text-[var(--ink-muted)]">{t.footer.product}</h3>
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              <li>
                <Link to="/" className="editorial-link text-[15px] text-[var(--ink)]">
                  {t.footer.overview}
                </Link>
              </li>
              <li>
                <Link to="/download" className="editorial-link text-[15px] text-[var(--ink)]">
                  {t.footer.download}
                </Link>
              </li>
              <li>
                <Link to="/changelog" className="editorial-link text-[15px] text-[var(--ink)]">
                  {t.footer.changelog}
                </Link>
              </li>
              <li>
                <Link to="/security" className="editorial-link text-[15px] text-[var(--ink)]">
                  {t.footer.security}
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label={t.footer.resourceNav} className="space-y-3 lg:col-span-3">
            <h3 className="font-mono-tech text-[11px] font-normal text-[var(--ink-muted)]">{t.footer.resources}</h3>
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              <li>
                <Link to="/support" className="editorial-link text-[15px] text-[var(--ink)]">
                  {t.footer.supportFaq}
                </Link>
              </li>
              <li>
                <Link to="/account" className="editorial-link text-[15px] text-[var(--ink)]">
                  {t.footer.accountPortal}
                </Link>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link text-[15px] text-[var(--ink)]"
                >
                  {t.footer.githubRepo}
                </a>
              </li>
              <li>
                <a
                  href={release.releasePageUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link text-[15px] text-[var(--ink)]"
                >
                  {fill(t.footer.latestRelease, { version: release.version })}
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label={t.footer.legalNav} className="space-y-3 lg:col-span-2">
            <h3 className="font-mono-tech text-[11px] font-normal text-[var(--ink-muted)]">{t.footer.legal}</h3>
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              <li>
                <Link to="/privacy" className="editorial-link text-[15px] text-[var(--ink)]">
                  {t.footer.privacy}
                </Link>
              </li>
              <li>
                <Link to="/terms" className="editorial-link text-[15px] text-[var(--ink)]">
                  {t.footer.terms}
                </Link>
              </li>
              <li>
                <a href="/.well-known/security.txt" className="editorial-link text-[15px] text-[var(--ink)]">
                  {t.footer.disclosure}
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] py-5 font-mono-tech text-[11px] text-[var(--ink-muted)]">
          <span>{t.footer.copyright}</span>
          <button
            type="button"
            onClick={onScrollTop}
            className="inline-flex items-center gap-1.5 text-[var(--ink)] transition hover:text-[var(--accent)]"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp className="h-3 w-3" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {!compact && (
        <div className="mt-4 w-full overflow-hidden">
          <div className="wordmark-monumental w-full px-2 text-[var(--ink)]" aria-hidden="true">
            AEGISPC
          </div>
        </div>
      )}
    </footer>
  )
}
