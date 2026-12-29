import { Link } from 'react-router-dom'
import { ArrowRight, Building2, Check, Download, FileCheck2, Minus, ShieldAlert, ShieldCheck } from 'lucide-react'
import { SITE_CONFIG } from '../config/site'
import type { ReleaseInfo } from '../hooks/useLatestRelease'

interface DownloadPageProps {
  release: ReleaseInfo
}

function formatDate(iso: string | null) {
  if (!iso) return 'Latest build'
  try {
    return new Date(iso).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  } catch {
    return 'Latest build'
  }
}

export function DownloadPage({ release }: DownloadPageProps) {
  const requirements = [
    { spec: 'Operating System', value: 'Windows 10 (1903+) or Windows 11, 64-bit (x64)' },
    { spec: 'System RAM', value: 'Minimum 4 GB (AegisPC idles under <25 MB in tray)' },
    { spec: 'Runtime', value: 'Microsoft Edge WebView2 (pre-installed on modern Windows 10/11)' },
    { spec: 'Disk Space', value: '~50 MB for application binary & local SQLite WAL database' },
    { spec: 'Network', value: 'Optional (local features run offline; LAN ports TCP 19430 / UDP 19431 for Fleet)' },
  ]

  const modes = [
    { feature: 'Apple-Glass System Monitor & Fastfetch Specs', standard: true, admin: true },
    { feature: 'Grouped Task Manager, Network Hogs & Process Inspector', standard: true, admin: true },
    { feature: 'Aegis Floating Pill HUD & Focus Boost', standard: true, admin: true },
    { feature: 'Multimodal AI Chat (Ctrl+V, Docs, No-ffmpeg Video)', standard: true, admin: true },
    { feature: 'Safe PowerShell AST Harness & HITL Action Plans', standard: true, admin: true },
    { feature: 'Local SQLite Rollback & Before/After Verification', standard: true, admin: true },
    { feature: 'Remote Phone Monitor & Fleet Client', standard: true, admin: true },
    { feature: 'Full Multi-Layer Thermal Sensor Access', standard: false, admin: true },
    { feature: 'Automatic Windows Firewall Rules (Fleet)', standard: false, admin: true },
    { feature: 'System-Level Startup & Windows Restore Points', standard: false, admin: true },
  ]

  return (
    <div className="min-h-screen bg-[var(--bg)] pt-[72px] text-[var(--ink)]">
      {/* Slate Metadata Bar */}
      <div className="border-b border-[var(--border)]">
        <div className="editorial-container flex flex-wrap items-center justify-between gap-4 py-3.5 font-mono-tech text-[10px] text-[var(--ink-muted)] sm:text-[11px]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="text-[var(--ink)]">RELEASE // {release.version.toUpperCase()}</span>
            <span>ARCH: WINDOWS X64</span>
            <span>PACKAGES: NSIS (.EXE) + MSI</span>
            <span>LICENSE: OPEN SOURCE</span>
          </div>
          <Link to="/changelog" className="text-[var(--ink)] transition hover:text-[var(--accent)]">
            View changelog →
          </Link>
        </div>
      </div>

      {/* Download Hero */}
      <section className="border-b border-[var(--border)] py-16 md:py-24">
        <div className="editorial-container">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="mb-5 inline-flex items-center gap-2 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                <span className="tally-dot" aria-hidden="true" />
                <span>(01) Windows Installers</span>
              </span>
              <h1 className="text-[clamp(40px,5.4vw,80px)] font-bold leading-[0.94] tracking-[-0.045em] text-[var(--ink)]">
                Download <span className="font-editorial-serif font-normal tracking-[-0.01em]">AegisPC</span> for
                Windows.
              </h1>
              <p className="mt-6 max-w-[52ch] text-[17px] leading-[1.6] text-[var(--ink-muted)]">
                Choose the recommended NSIS installer with signed in-app auto-updates, or the MSI package for lab and
                enterprise deployment. Zero login wall, zero bloatware.
              </p>
              <div className="mt-6 flex flex-wrap gap-5 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                <Link to="/security" className="editorial-link text-[var(--ink)]">
                  Security architecture →
                </Link>
                <Link to="/account" className="editorial-link text-[var(--ink)]">
                  Optional cloud account →
                </Link>
              </div>
            </div>

            {/* Dual Release Artifact Cards (Primary NSIS + Secondary MSI) */}
            <div className="space-y-4 lg:col-span-6">
              {/* Primary: NSIS Setup (.exe) */}
              <div className="border border-[var(--ink)]/30 bg-[var(--surface)] p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3.5 font-mono-tech text-[10px]">
                  <span className="inline-flex items-center gap-2 text-[#10b981]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" />
                    PRIMARY · RECOMMENDED
                  </span>
                  <span className="text-[var(--ink-muted)]">
                    {release.source === 'fallback' ? 'STABLE V1.0.0' : 'LIVE FROM GITHUB'}
                  </span>
                </div>

                <div className="my-5 flex items-baseline justify-between gap-4">
                  <div>
                    <div className="text-lg font-bold tracking-[-0.02em] text-[var(--ink)]">
                      NSIS Setup Installer (.exe)
                    </div>
                    <p className="mt-1 text-[13px] text-[var(--ink-muted)]">
                      Supports cryptographic <code className="font-mono text-xs text-[var(--ink)]">minisign</code>{' '}
                      in-app auto-updates &amp; interactive uninstaller.
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="tabular-nums text-3xl font-bold tracking-[-0.04em] text-[var(--ink)]">
                      {release.version}
                    </div>
                    <div className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
                      {release.assetSizeMb ?? 'Windows x64'}
                    </div>
                  </div>
                </div>

                <a
                  href={release.downloadUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-editorial min-h-[50px] w-full text-[14px]"
                >
                  <Download className="h-4 w-4" strokeWidth={1.5} />
                  <span>Download {release.assetName ?? `AegisPC_${release.version.replace(/^v/, '')}_x64-setup.exe`}</span>
                </a>
              </div>

              {/* Secondary: MSI Installer (.msi) */}
              <div className="border border-[var(--border)] bg-[var(--surface)]/60 p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 font-mono-tech text-[10px] text-[var(--ink-muted)]">
                  <span className="inline-flex items-center gap-1.5 text-[var(--ink)]">
                    <Building2 className="h-3.5 w-3.5 text-[var(--ink-muted)]" strokeWidth={1.5} />
                    SECONDARY · ENTERPRISE / LAB
                  </span>
                  <span>{release.msiSizeMb ?? 'Windows x64 MSI'}</span>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="text-[15px] font-semibold text-[var(--ink)]">MSI Package (.msi)</div>
                    <p className="mt-0.5 text-[13px] text-[var(--ink-muted)]">
                      Ideal for IT admins, Group Policy (GPO), and multi-PC studio lab rollouts.
                    </p>
                  </div>
                  <a
                    href={release.msiDownloadUrl || release.releasePageUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-editorial-ghost min-h-[40px] shrink-0 px-4"
                  >
                    <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>{release.msiAssetName ? 'Download .msi' : 'Open Release'}</span>
                  </a>
                </div>
              </div>

              {/* Meta Footer: Date + Checksums */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-1 font-mono-tech text-[10px] text-[var(--ink-muted)]">
                <span>PUBLISHED: {formatDate(release.publishedAt).toUpperCase()}</span>
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={release.checksumUrl || release.releasePageUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[var(--ink)] hover:text-[var(--accent)]"
                  >
                    <FileCheck2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>SHA256SUMS.txt ↗</span>
                  </a>
                  <a
                    href={release.releasePageUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[var(--ink)]"
                  >
                    All assets ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Windows SmartScreen Transparency Guide */}
      <section className="border-b border-[var(--border)] bg-[var(--paper)] py-16 text-[var(--ink-on-paper)] md:py-20">
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="mb-3 inline-flex items-center gap-2 font-mono-tech text-[11px] font-bold">
                <ShieldAlert className="h-4 w-4 text-[var(--accent)]" strokeWidth={1.5} />
                <span>(02) SmartScreen Notice</span>
              </div>
              <h2 className="text-[clamp(28px,3.2vw,46px)] font-bold leading-[0.98] tracking-[-0.04em]">
                Why Windows Defender SmartScreen may appear.
              </h2>
            </div>

            <div className="space-y-6 lg:col-span-8">
              <p className="max-w-[62ch] text-[16px] leading-[1.65] text-[var(--ink-on-paper)]/85">
                AegisPC is an independent open-source release. Until an Extended Validation (EV) code-signing
                certificate builds sufficient download reputation, Windows Defender SmartScreen can display a
                generic &ldquo;Windows protected your PC&rdquo; prompt on newly published versions.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  {
                    step: 'STEP 01',
                    title: 'Click "More info"',
                    desc: 'Confirm the file came from github.com/shiki-12/aegis-pc/releases or aegispc.web.id/download.',
                  },
                  {
                    step: 'STEP 02',
                    title: 'Verify SHA-256',
                    desc: 'Compare the installer hash against SHA256SUMS.txt published alongside the GitHub release.',
                  },
                  {
                    step: 'STEP 03',
                    title: 'Click "Run anyway"',
                    desc: 'Proceed with the Dark Aurora NSIS wizard or MSI installer. Future NSIS updates verify via minisign.',
                  },
                ].map((item) => (
                  <div key={item.step} className="border border-[var(--border-light)] bg-[var(--paper-2)]/60 p-5">
                    <div className="font-mono-tech text-[10px] text-[var(--ink-muted-light)]">{item.step}</div>
                    <h3 className="mt-2 text-base font-bold tracking-[-0.02em]">{item.title}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[var(--ink-on-paper)]/80">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* System Requirements & Standard vs Admin Table */}
      <section className="py-16 md:py-24">
        <div className="editorial-container space-y-20">
          {/* System Requirements */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="font-mono-tech text-[11px] font-bold text-[var(--ink)]">(03) Requirements</span>
              <h2 className="mt-3 text-[clamp(28px,3vw,44px)] font-bold leading-[0.98] tracking-[-0.04em]">
                System Specifications
              </h2>
            </div>

            <div className="lg:col-span-8">
              <div className="border-t border-[var(--border)]">
                {requirements.map((row) => (
                  <div
                    key={row.spec}
                    className="grid grid-cols-1 gap-2 border-b border-[var(--border)] py-4 sm:grid-cols-12"
                  >
                    <span className="font-mono-tech text-[11px] text-[var(--ink-muted)] sm:col-span-4">
                      {row.spec}
                    </span>
                    <span className="text-[15px] text-[var(--ink)] sm:col-span-8">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Standard vs Administrator Mode Comparison */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="font-mono-tech text-[11px] font-bold text-[var(--ink)]">(04) Privilege Modes</span>
              <h2 className="mt-3 text-[clamp(28px,3vw,44px)] font-bold leading-[0.98] tracking-[-0.04em]">
                Standard vs Administrator Mode
              </h2>
              <p className="mt-4 max-w-[36ch] text-[15px] leading-relaxed text-[var(--ink-muted)]">
                AegisPC works gracefully without elevation. Switch to Administrator Mode only when running deeper
                hardware or system-wide repairs.
              </p>
              <Link
                to="/support"
                className="editorial-link mt-5 inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[var(--ink)]"
              >
                <span>Need installation help?</span>
                <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
              </Link>
            </div>

            <div className="overflow-x-auto border border-[var(--border)] lg:col-span-8">
              <table className="w-full border-collapse text-left text-[14px]">
                <thead>
                  <tr className="border-b border-[var(--border)] bg-[var(--surface)] font-mono-tech text-[10px] text-[var(--ink-muted)]">
                    <th className="px-4 py-3.5 font-medium">Capability</th>
                    <th className="px-4 py-3.5 text-center font-medium">Standard Mode</th>
                    <th className="px-4 py-3.5 text-center font-medium text-[var(--ink)]">
                      <span className="inline-flex items-center gap-1.5">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#10b981]" strokeWidth={1.5} />
                        Admin Mode
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {modes.map((m) => (
                    <tr key={m.feature}>
                      <td className="px-4 py-3.5 text-[var(--ink)]/90">{m.feature}</td>
                      <td className="px-4 py-3.5 text-center">
                        {m.standard ? (
                          <Check className="mx-auto h-4 w-4 text-[#10b981]" strokeWidth={2} />
                        ) : (
                          <Minus className="mx-auto h-4 w-4 text-[var(--ink-muted)]" strokeWidth={1.5} />
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        <Check className="mx-auto h-4 w-4 text-[#10b981]" strokeWidth={2} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Open source note */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-8 font-mono-tech text-[11px] text-[var(--ink-muted)]">
            <span>SOURCE CODE: {SITE_CONFIG.repoUrl.replace('https://', '')}</span>
            <Link to="/terms" className="text-[var(--ink)] hover:text-[var(--accent)]">
              Read Terms of Service →
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
