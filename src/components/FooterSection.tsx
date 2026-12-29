import { ArrowUp, Download } from 'lucide-react'
import { GITHUB_REPO_URL, NAV_LINKS } from '../data/aegisContent'
import type { ReleaseInfo } from '../hooks/useLatestRelease'

interface FooterSectionProps {
  release: ReleaseInfo
  onNavigate: (href: string) => void
}

export function FooterSection({ release, onNavigate }: FooterSectionProps) {
  return (
    <footer className="relative overflow-hidden bg-[var(--bg)] pt-24 text-[var(--ink)] md:pt-32">
      <div className="editorial-container">
        {/* Closing CTA Block */}
        <div className="grid grid-cols-1 gap-8 border-b border-[var(--border)] pb-20 lg:grid-cols-12 lg:pb-24">
          <div className="flex items-center gap-2.5 font-mono-tech text-[11px] text-[var(--ink-muted)] lg:col-span-12">
            <span className="font-bold text-[var(--ink)]">(Fin)</span>
            <span>Protect your PC.</span>
          </div>

          <h2 className="reveal-heading text-[clamp(52px,10.5vw,178px)] font-extrabold leading-[0.88] tracking-[-0.055em] text-[var(--ink)] lg:col-span-12">
            <span className="line-mask">
              <span className="reveal-line line-mask-inner">Let&apos;s keep</span>
            </span>
            <span className="line-mask">
              <span className="reveal-line line-mask-inner">
                Windows <span className="font-editorial-serif font-normal tracking-[-0.01em]">fast.</span>
              </span>
            </span>
          </h2>

          <div className="lg:col-span-7 lg:self-end">
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="editorial-link-active inline-block break-all pb-1.5 text-[clamp(20px,2.4vw,40px)] font-medium leading-[1.1] tracking-[-0.03em] text-[var(--ink)]"
            >
              github.com/shiki-12/aegis-pc
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end lg:self-end">
            <a href={release.downloadUrl} target="_blank" rel="noreferrer" className="btn-editorial min-h-[54px] px-7 text-[15px]">
              <Download className="h-4 w-4" strokeWidth={1.5} />
              <span>Download AegisPC (.exe)</span>
            </a>
          </div>
        </div>

        {/* Multi-Column Metadata Footer */}
        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:py-16">
          <div className="space-y-3 lg:col-span-5">
            <h3 className="font-mono-tech text-[11px] font-normal text-[var(--ink-muted)]">Requirements</h3>
            <p className="text-[15px] leading-[1.6] text-[var(--ink)]">
              Windows 10 / 11 64-bit
              <br />
              Free &amp; Open Source · MIT License
              <br />
              <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                CURRENT RELEASE: {release.version}
                {release.assetSizeMb ? ` (${release.assetSizeMb})` : ''}
              </span>
            </p>
          </div>

          <nav aria-label="Footer navigation" className="space-y-3 lg:col-span-4">
            <h3 className="font-mono-tech text-[11px] font-normal text-[var(--ink-muted)]">Navigation</h3>
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigate(link.href)
                    }}
                    className="editorial-link text-[15px] text-[var(--ink)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-3 lg:col-span-3">
            <h3 className="font-mono-tech text-[11px] font-normal text-[var(--ink-muted)]">Links</h3>
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              <li>
                <a href={GITHUB_REPO_URL} target="_blank" rel="noreferrer" className="editorial-link text-[15px] text-[var(--ink)]">
                  GitHub Repository
                </a>
              </li>
              <li>
                <a
                  href={release.releasePageUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link text-[15px] text-[var(--ink)]"
                >
                  Latest Release ({release.version})
                </a>
              </li>
              <li>
                <a
                  href={`${GITHUB_REPO_URL}/blob/main/LICENSE`}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link text-[15px] text-[var(--ink)]"
                >
                  License MIT
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] py-5 font-mono-tech text-[11px] text-[var(--ink-muted)]">
          <span className="inline-flex items-center gap-2.5">
            <img src="/logo.png" alt="" className="h-4 w-auto shrink-0 object-contain opacity-90" />
            <span>© 2026 AEGISPC. BUILT WITH RUST + TAURI V2.</span>
          </span>
          <button
            type="button"
            onClick={() => onNavigate('#top')}
            className="inline-flex items-center gap-1.5 text-[var(--ink)] transition hover:text-[var(--accent)]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3 w-3" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Edge-to-Edge Giant Footer Wordmark */}
      <div className="mt-4 w-full overflow-hidden">
        <div className="wordmark-monumental w-full px-2 text-[var(--ink)]" aria-hidden="true">
          AEGISPC
        </div>
      </div>
    </footer>
  )
}
