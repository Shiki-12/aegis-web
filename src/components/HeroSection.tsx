import { useEffect, useState } from 'react'
import { ArrowDown, ArrowRight, Download } from 'lucide-react'
import { GITHUB_REPO_URL } from '../data/aegisContent'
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
  const [uptimeSeconds, setUptimeSeconds] = useState(12)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setUptimeSeconds((s) => s + 1)
    }, 1000)
    return () => window.clearInterval(timer)
  }, [])

  const slateItems = [
    { key: 'Core', value: 'Rust + Tauri v2' },
    { key: 'Idle', value: '<25 MB' },
    { key: 'Gate', value: 'HITL Enforced' },
    { key: 'OS', value: 'Win 10/11 x64' },
    { key: 'Release', value: release.version },
    { key: 'Uptime', value: formatUptime(uptimeSeconds) },
  ]

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[var(--bg)] pt-[72px] text-[var(--ink)]">
      {/* Subtle architectural dark grid atmosphere */}
      <div className="hero-grid-lines pointer-events-none absolute inset-0 -z-10" />
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 65% 45% at 50% 10%, rgba(237,234,227,0.065), transparent 65%), linear-gradient(180deg, rgba(11,11,10,0.15) 0%, #0b0b0a 92%)',
        }}
      />

      {/* Technical Metadata Slate Strip (exact clapperboard rhythm from reference) */}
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

      {/* Main Hero Editorial Grid */}
      <div className="editorial-container flex flex-1 flex-col justify-center py-10 md:py-16">
        <div className="grid w-full grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left: Masked Display Headline */}
          <div className="lg:col-span-8">
            <h1 className="text-[clamp(34px,4.8vw,82px)] font-semibold leading-[1.02] tracking-[-0.04em] text-[var(--ink)]">
              <span className="line-mask">
                <span className="hero-line line-mask-inner">Autonomous IT support</span>
              </span>
              <span className="line-mask">
                <span className="hero-line line-mask-inner">
                  that diagnoses <span className="font-editorial-serif font-normal tracking-[-0.01em]">first</span> and
                </span>
              </span>
              <span className="line-mask">
                <span className="hero-line line-mask-inner">asks before acting.</span>
              </span>
            </h1>
          </div>

          {/* Right: Subcopy + CTA + Scroll Cue */}
          <div className="hero-aside flex flex-col gap-5 lg:col-span-4 lg:pl-4">
            <p className="max-w-[36ch] text-[15px] leading-[1.58] text-[var(--ink-muted)]">
              Native Rust telemetry, plain-language AI diagnostics, Human-in-the-Loop approval, and one-click rollback
              for Windows.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a href={release.downloadUrl} target="_blank" rel="noreferrer" className="btn-editorial">
                <Download className="h-4 w-4" strokeWidth={1.5} />
                <span>Download for Windows (.exe)</span>
              </a>
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="editorial-link inline-flex items-center gap-1.5 py-1 text-sm font-medium text-[var(--ink)]"
              >
                <span>View on GitHub</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
            </div>

            <button
              type="button"
              onClick={onPreviewClick}
              className="mt-1 inline-flex w-fit items-center gap-2.5 font-mono-tech text-[11px] text-[var(--ink)] transition hover:text-[var(--accent)]"
            >
              <span className="tally-dot" aria-hidden="true" />
              <span>Scroll · Preview below</span>
              <ArrowDown className="h-3 w-3" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>

      {/* Edge-to-Edge Giant Brand Wordmark (exact reference anchor) */}
      <div className="w-full overflow-hidden pb-1">
        <div className="wordmark-monumental w-full px-2 text-[var(--ink)]" aria-hidden="true">
          <span className="hero-wordmark-inner inline-block">AEGISPC</span>
        </div>
      </div>
    </section>
  )
}
