import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Download, User } from 'lucide-react'
import gsap from 'gsap'
import { SITE_CONFIG } from '../config/site'
import { useAccount } from '../contexts/AccountContext'
import type { ReleaseInfo } from '../hooks/useLatestRelease'

interface HeaderProps {
  release: ReleaseInfo
  menuOpen: boolean
  setMenuOpen: (open: boolean) => void
  onScrollTop: () => void
}

const DESKTOP_NAV_LINKS = [
  { label: 'Overview', index: '01', href: '/' },
  { label: 'Security', index: '02', href: '/security' },
  { label: 'Changelog', index: '03', href: '/changelog' },
  { label: 'Support', index: '04', href: '/support' },
  { label: 'Privacy', index: '05', href: '/privacy' },
  { label: 'Terms', index: '06', href: '/terms' },
]

const MOBILE_NAV_LINKS = [
  { label: 'Overview', index: '01', href: '/' },
  { label: 'Download', index: '02', href: '/download' },
  { label: 'Security', index: '03', href: '/security' },
  { label: 'Changelog', index: '04', href: '/changelog' },
  { label: 'Support', index: '05', href: '/support' },
  { label: 'Account', index: '06', href: '/account' },
  { label: 'Privacy Policy', index: '07', href: '/privacy' },
  { label: 'Terms of Service', index: '08', href: '/terms' },
]

export function Header({ release, menuOpen, setMenuOpen, onScrollTop }: HeaderProps) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const location = useLocation()
  const { user, isAuthenticated } = useAccount()

  const userInitial = user?.name
    ? user.name
        .split(/\s+/)
        .map((s) => s[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : null

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen, setMenuOpen])

  useEffect(() => {
    if (!overlayRef.current || !menuOpen) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.menu-link-inner',
        { yPercent: 100, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.45, stagger: 0.04, ease: 'power3.out' }
      )
      gsap.fromTo(
        '.menu-meta-fade',
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.04, ease: 'power3.out', delay: 0.1 }
      )
    }, overlayRef)

    return () => ctx.revert()
  }, [menuOpen])

  return (
    <>
      <header
        id="top"
        className="fixed inset-x-0 top-0 z-50 h-[72px] border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-md print:hidden"
      >
        <div className="editorial-container flex h-full items-center justify-between gap-4">
          {/* Left: Brand Wordmark + Inline Desktop Nav */}
          <div className="flex min-w-0 items-center gap-6 xl:gap-9">
            <Link
              to="/"
              onClick={() => {
                setMenuOpen(false)
                if (location.pathname === '/') onScrollTop()
              }}
              className="inline-flex shrink-0 items-center gap-2.5 text-[20px] font-bold tracking-[-0.035em] text-[var(--ink)]"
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
            </Link>

            <nav aria-label="Primary navigation" className="hidden items-center gap-4 lg:flex xl:gap-5">
              {DESKTOP_NAV_LINKS.map((item) => {
                const isActive = location.pathname === item.href
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    className={`editorial-link inline-flex shrink-0 items-start gap-0.5 whitespace-nowrap py-1 text-[14px] font-medium tracking-[-0.01em] transition-colors ${
                      isActive ? 'text-[var(--ink)]' : 'text-[var(--ink)]/75 hover:text-[var(--ink)]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <sup
                      className={`font-mono-tech mt-[2px] text-[9px] font-normal leading-none ${
                        isActive ? 'text-[var(--accent)]' : 'text-[var(--ink-muted)]'
                      }`}
                    >
                      {item.index}
                    </sup>
                  </Link>
                )
              })}
            </nav>
          </div>

          {/* Right: Live Badge (2xl) + Account + Download CTA (desktop) / Menu Trigger (mobile) */}
          <div className="flex shrink-0 items-center gap-2.5 xl:gap-3.5">
            <Link
              to="/changelog"
              className="hidden items-center gap-2 whitespace-nowrap font-mono-tech text-[11px] text-[var(--ink)] transition hover:text-[var(--accent)] 2xl:inline-flex"
            >
              <span className="tally-dot" aria-hidden="true" />
              <span>LIVE — {release.version}</span>
            </Link>

            <Link
              to="/account"
              className={`btn-editorial-ghost hidden min-h-[38px] px-3.5 sm:inline-flex ${
                location.pathname === '/account' ? 'border-[var(--ink)] text-[var(--ink)]' : ''
              }`}
              aria-label="Account portal"
            >
              {isAuthenticated && userInitial ? (
                <>
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#10b981]/20 font-mono text-[9px] font-bold text-[#10b981]">
                    {userInitial}
                  </span>
                  <span className="max-w-[96px] truncate normal-case tracking-normal font-display text-[12px] font-medium">
                    {user?.name.split(' ')[0]}
                  </span>
                </>
              ) : (
                <>
                  <User className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>Account</span>
                </>
              )}
            </Link>

            <Link to="/download" className="btn-editorial btn-editorial-sm hidden sm:inline-flex">
              <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>Download .exe</span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-controls="fullscreen-menu"
              className="btn-editorial-ghost min-w-[76px] lg:hidden"
            >
              {menuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Editorial Menu Overlay (mobile & tablet only) */}
      {menuOpen && (
        <div
          id="fullscreen-menu"
          ref={overlayRef}
          className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[var(--bg)] pt-[72px] lg:hidden print:hidden"
        >
          <div className="editorial-container flex flex-1 flex-col justify-center py-4">
            <nav aria-label="Mobile navigation" className="border-t border-[var(--border)]">
              {MOBILE_NAV_LINKS.map((item) => {
                const isActive = location.pathname === item.href
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-center justify-between border-b border-[var(--border)] py-2.5 transition-colors hover:bg-[#edeae3]/[0.03] sm:py-3"
                  >
                    <span className="line-mask">
                      <span
                        className={`menu-link-inner inline-block text-[clamp(22px,5vw,38px)] font-bold leading-[1.02] tracking-[-0.04em] transition-transform duration-300 group-hover:translate-x-2 ${
                          isActive ? 'text-[var(--accent)]' : 'text-[var(--ink)]'
                        }`}
                      >
                        {item.label}
                      </span>
                    </span>
                    <span className="font-mono-tech text-xs text-[var(--ink-muted)] transition-colors group-hover:text-[var(--accent)]">
                      {item.index}
                    </span>
                  </Link>
                )
              })}
            </nav>
          </div>

          {/* Overlay Footer Metadata */}
          <div className="border-t border-[var(--border)] py-5">
            <div className="editorial-container flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="menu-meta-fade space-y-1.5">
                <div className="flex items-center gap-2.5 font-mono-tech text-[11px] text-[var(--ink)]">
                  <span className="tally-dot" aria-hidden="true" />
                  <span>
                    {release.version} · WINDOWS 10/11 X64
                    {release.assetSizeMb ? ` · ${release.assetSizeMb}` : ''}
                  </span>
                </div>
                <div className="flex flex-wrap gap-4 text-sm text-[var(--ink-muted)]">
                  <a
                    href={SITE_CONFIG.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link hover:text-[var(--ink)]"
                  >
                    GitHub →
                  </a>
                  <a href="/.well-known/security.txt" className="editorial-link hover:text-[var(--ink)]">
                    security.txt
                  </a>
                </div>
              </div>

              <div className="menu-meta-fade">
                <Link
                  to="/download"
                  onClick={() => setMenuOpen(false)}
                  className="btn-editorial w-full sm:w-auto"
                >
                  <Download className="h-4 w-4" strokeWidth={1.5} />
                  <span>Download for Windows (.exe)</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
