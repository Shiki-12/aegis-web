import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowRight, Download, Smartphone } from 'lucide-react'
import { GITHUB_REPO_URL } from '../data/aegisContent'
import { useLanguage } from '../contexts/LanguageContext'
import type { ReleaseInfo } from '../hooks/useLatestRelease'

interface HeroSectionProps {
  release: ReleaseInfo
  onPreviewClick: () => void
}

function formatUptime(totalSeconds: number) {
  const days = Math.floor(totalSeconds / 86400)
  const hrs = Math.floor((totalSeconds % 86400) / 3600)
  const mins = Math.floor((totalSeconds % 3600) / 60)
  const secs = totalSeconds % 60
  return [days, hrs, mins, secs].map((v) => String(v).padStart(2, '0')).join(':')
}

export function HeroSection({ release, onPreviewClick }: HeroSectionProps) {
  const { t } = useLanguage()
  const [uptimeSeconds, setUptimeSeconds] = useState(12)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setUptimeSeconds((s) => s + 1)
    }, 1000)
    return () => window.clearInterval(timer)
  }, [])

  const slateItems = [
    { key: t.hero.core, value: t.hero.coreValue },
    { key: t.hero.idle, value: t.hero.idleValue },
    { key: t.hero.security, value: t.hero.securityValue },
    { key: t.hero.platforms, value: t.hero.platformsValue },
    { key: t.hero.release, value: release.version },
    { key: t.hero.uptime, value: formatUptime(uptimeSeconds) },
  ]

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[var(--bg)] pt-[72px] text-[var(--ink)]">
      <div className="hero-grid-lines pointer-events-none absolute inset-0 -z-10" />
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 65% 45% at 50% 10%, rgba(237,234,227,0.065), transparent 65%), linear-gradient(180deg, rgba(11,11,10,0.15) 0%, #0b0b0a 92%)',
        }}
      />

      <div className="slate-bar relative border-b border-[var(--border)]">
        <div className="editorial-container grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
          {slateItems.map((item, idx) => (
            <div
              key={item.key}
              className={`slate-item flex flex-col gap-1 py-3.5 pl-3 pr-2 border-[var(--border)] ${
                idx % 2 === 1 ? 'border-l' : 'border-l-0'
              } ${idx % 3 === 0 ? 'sm:border-l-0' : 'sm:border-l'} lg:border-l lg:first:border-l-0`}
            >
              <span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">{item.key}</span>
              <span className="font-mono-tech text-[11px] font-medium text-[var(--ink)]">{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="editorial-container flex flex-1 flex-col justify-center py-10 md:py-16">
        <div className="grid w-full grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-8">
            <h1 className="text-[clamp(34px,4.8vw,82px)] font-semibold leading-[1.02] tracking-[-0.04em] text-[var(--ink)]">
              <span className="line-mask">
                <span className="hero-line line-mask-inner">{t.hero.line1}</span>
              </span>
              <span className="line-mask">
                <span className="hero-line line-mask-inner">
                  {t.hero.line2Before}
                  <span className="font-editorial-serif font-normal tracking-[-0.01em]">{t.hero.line2Accent}</span>
                  {t.hero.line2After}
                </span>
              </span>
              <span className="line-mask">
                <span className="hero-line line-mask-inner">{t.hero.line3}</span>
              </span>
            </h1>
          </div>

          <div className="hero-aside flex flex-col gap-5 lg:col-span-4 lg:pl-4">
            <p className="max-w-[38ch] text-[15px] leading-[1.58] text-[var(--ink-muted)]">{t.hero.lead}</p>

            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <a href={release.downloadUrl} target="_blank" rel="noreferrer" className="btn-editorial">
                  <Download className="h-4 w-4" strokeWidth={1.5} />
                  <span>{t.hero.downloadWindows}</span>
                </a>
                <a
                  href={release.apkArmDownloadUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-editorial-ghost min-h-[46px] px-5"
                >
                  <Smartphone className="h-4 w-4" strokeWidth={1.5} />
                  <span>{t.hero.downloadAndroid}</span>
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/download"
                  className="editorial-link inline-flex items-center gap-1.5 py-1 text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--ink)]"
                >
                  <span>{t.hero.allInstallers}</span>
                </Link>
                <a
                  href={GITHUB_REPO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link inline-flex items-center gap-1.5 py-1 text-sm font-medium text-[var(--ink)]"
                >
                  <span>{t.hero.github}</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={onPreviewClick}
              className="mt-1 inline-flex w-fit items-center gap-2.5 font-mono-tech text-[11px] text-[var(--ink)] transition hover:text-[var(--accent)]"
            >
              <span className="tally-dot" aria-hidden="true" />
              <span>{t.hero.scrollPreview}</span>
              <ArrowDown className="h-3 w-3" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>

      <div className="w-full overflow-hidden pb-1">
        <div className="wordmark-monumental w-full px-2 text-[var(--ink)]" aria-hidden="true">
          <span className="hero-wordmark-inner inline-block">AEGISPC</span>
        </div>
      </div>
    </section>
  )
}
