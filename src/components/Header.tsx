import { useEffect, useRef } from 'react'
import { Download } from 'lucide-react'
import gsap from 'gsap'
import { GITHUB_REPO_URL, NAV_LINKS } from '../data/aegisContent'
import type { ReleaseInfo } from '../hooks/useLatestRelease'

interface HeaderProps {
  release: ReleaseInfo
  menuOpen: boolean
  setMenuOpen: (open: boolean) => void
  onNavigate: (href: string) => void
}

export function Header({ release, menuOpen, setMenuOpen, onNavigate }: HeaderProps) {
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen, setMenuOpen])

  useEffect(() => {
    if (!overlayRef.current) return
    const ctx = gsap.context(() => {
      if (menuOpen) {
        gsap.fromTo(
          '.menu-link-inner',
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.7, stagger: 0.06, ease: 'power4.out', delay: 0.08 }
        )
        gsap.fromTo(
          '.menu-meta-fade',
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'power3.out', delay: 0.2 }
        )
      }
    }, overlayRef)

    return () => ctx.revert()
  }, [menuOpen])

  const handleLinkClick = (href: string) => {
    setMenuOpen(false)
    onNavigate(href)
  }

  return (
    <>
      <header
        id="top"
        className="fixed inset-x-0 top-0 z-50 h-[72px] border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-md"
      >
        <div className="editorial-container grid h-full grid-cols-12 items-center gap-4">
          {/* Left: Brand Wordmark */}
          <div className="col-span-5 flex items-center md:col-span-3">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault()
                setMenuOpen(false)
                onNavigate('#top')
              }}
              className="inline-flex items-center gap-2.5 text-[20px] font-bold tracking-[-0.035em] text-[var(--ink)]"
              aria-label="AegisPC home"
            >
              <img
                src="/logo.png"
                alt=""
                width={38}
                height={28}
                className="h-7 w-auto shrink-0 object-contain"
              />
              <span>AegisPC</span>
            </a>
          </div>

          {/* Center: Live Release Status Pill */}
          <div className="hidden items-center justify-center md:col-span-5 md:flex">
            <a
              href={release.releasePageUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 font-mono-tech text-[11px] text-[var(--ink)] transition hover:text-[var(--accent)]"
            >
              <span className="tally-dot" aria-hidden="true" />
              <span>LIVE — {release.version} WINDOWS X64</span>
            </a>
          </div>

          {/* Right: Download .exe + Menu Trigger */}
          <div className="col-span-7 flex items-center justify-end gap-2.5 md:col-span-4">
            <a
              href={release.downloadUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-editorial btn-editorial-sm hidden sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>Download .exe</span>
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-controls="fullscreen-menu"
              className="btn-editorial-ghost min-w-[78px]"
            >
              {menuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Editorial Menu Overlay */}
      <div
        id="fullscreen-menu"
        ref={overlayRef}
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[var(--bg)] pt-[72px] transition-opacity duration-300 ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="editorial-container flex flex-1 flex-col justify-center py-8">
          <nav aria-label="Main navigation" className="border-t border-[var(--border)]">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleLinkClick(item.href)
                }}
                className="group flex items-center justify-between border-b border-[var(--border)] py-5 transition-colors hover:bg-[#edeae3]/[0.03] md:py-6"
              >
                <span className="line-mask">
                  <span className="menu-link-inner inline-block text-[clamp(36px,6vw,78px)] font-bold leading-[0.95] tracking-[-0.045em] text-[var(--ink)] transition-transform duration-300 group-hover:translate-x-3">
                    {item.label}
                  </span>
                </span>
                <span className="font-mono-tech text-xs text-[var(--ink-muted)] transition-colors group-hover:text-[var(--accent)]">
                  {item.index}
                </span>
              </a>
            ))}
          </nav>
        </div>

        {/* Overlay Footer Metadata */}
        <div className="border-t border-[var(--border)] py-6">
          <div className="editorial-container flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="menu-meta-fade space-y-2">
              <div className="flex items-center gap-2.5 font-mono-tech text-[11px] text-[var(--ink)]">
                <span className="tally-dot" aria-hidden="true" />
                <span>
                  {release.version} · WINDOWS 10/11 X64
                  {release.assetSizeMb ? ` · ${release.assetSizeMb}` : ''}
                </span>
              </div>
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="editorial-link inline-block text-sm text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                github.com/shiki-12/aegis-pc →
              </a>
            </div>

            <div className="menu-meta-fade">
              <a
                href={release.downloadUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-editorial w-full sm:w-auto"
              >
                <Download className="h-4 w-4" strokeWidth={1.5} />
                <span>Download for Windows (.exe)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
