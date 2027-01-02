import { Link } from 'react-router-dom'
import { ArrowRight, Building2, Check, Download, FileCheck2, Minus, ShieldAlert, ShieldCheck, Smartphone } from 'lucide-react'
import { SITE_CONFIG } from '../config/site'
import { useLanguage } from '../contexts/LanguageContext'
import { fill } from '../i18n'
import type { ReleaseInfo } from '../hooks/useLatestRelease'

interface DownloadPageProps {
  release: ReleaseInfo
}

export function DownloadPage({ release }: DownloadPageProps) {
  const { t, lang } = useLanguage()

  const formatDate = (iso: string | null) => {
    if (!iso) return t.download.latestBuild
    try {
      return new Date(iso).toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    } catch {
      return t.download.latestBuild
    }
  }

  const requirements = [
    { spec: t.download.winOs, value: t.download.winOsVal },
    { spec: t.download.winRam, value: t.download.winRamVal },
    { spec: t.download.winRuntime, value: t.download.winRuntimeVal },
    { spec: t.download.winDisk, value: t.download.winDiskVal },
    { spec: t.download.winNet, value: t.download.winNetVal },
    { spec: t.download.androidOs, value: t.download.androidOsVal },
    { spec: t.download.androidArch, value: t.download.androidArchVal },
    { spec: t.download.androidCam, value: t.download.androidCamVal },
  ]

  const modes = t.download.modeRows.map((feature, idx) => ({
    feature,
    standard: idx < 7,
    admin: true,
  }))

  return (
    <div className="min-h-screen bg-[var(--bg)] pt-[72px] text-[var(--ink)]">
      <div className="border-b border-[var(--border)]">
        <div className="editorial-container flex flex-wrap items-center justify-between gap-4 py-3.5 font-mono-tech text-[10px] text-[var(--ink-muted)] sm:text-[11px]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="text-[var(--ink)]">{fill(t.download.slateRelease, { version: release.version.toUpperCase() })}</span>
            <span>{t.download.slateArch}</span>
            <span>{t.download.slatePackages}</span>
            <span>{t.download.slateLicense}</span>
          </div>
          <Link to="/changelog" className="text-[var(--ink)] transition hover:text-[var(--accent)]">
            {t.download.viewChangelog}
          </Link>
        </div>
      </div>

      <section className="border-b border-[var(--border)] py-16 md:py-24">
        <div className="editorial-container">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="mb-5 inline-flex items-center gap-2 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                <span className="tally-dot" aria-hidden="true" />
                <span>{t.download.eyebrow}</span>
              </span>
              <h1 className="text-[clamp(40px,5.4vw,80px)] font-bold leading-[0.94] tracking-[-0.045em] text-[var(--ink)]">
                {t.download.titleBefore}
                <span className="font-editorial-serif font-normal tracking-[-0.01em]">{t.download.titleAccent}</span>
                {t.download.titleAfter}
              </h1>
              <p className="mt-6 max-w-[52ch] text-[17px] leading-[1.6] text-[var(--ink-muted)]">{t.download.lead}</p>
              <div className="mt-6 flex flex-wrap gap-5 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                <Link to="/security" className="editorial-link text-[var(--ink)]">
                  {t.download.securityLink}
                </Link>
                <Link to="/account" className="editorial-link text-[var(--ink)]">
                  {t.download.accountLink}
                </Link>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-6">
              <div className="border border-[var(--ink)]/30 bg-[var(--surface)] p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3.5 font-mono-tech text-[10px]">
                  <span className="inline-flex items-center gap-2 text-[#10b981]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" />
                    {t.download.nsisBadge}
                  </span>
                  <span className="text-[var(--ink-muted)]">
                    {release.source === 'fallback'
                      ? fill(t.download.stableFallback, { version: release.version.toUpperCase() })
                      : t.download.liveGithub}
                  </span>
                </div>

                <div className="my-5 flex items-baseline justify-between gap-4">
                  <div>
                    <div className="text-lg font-bold tracking-[-0.02em] text-[var(--ink)]">{t.download.nsisTitle}</div>
                    <p className="mt-1 text-[13px] text-[var(--ink-muted)]">{t.download.nsisCopy}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="tabular-nums text-3xl font-bold tracking-[-0.04em] text-[var(--ink)]">{release.version}</div>
                    <div className="font-mono-tech text-[10px] text-[var(--ink-muted)]">{release.assetSizeMb ?? 'Windows x64'}</div>
                  </div>
                </div>

                <a href={release.downloadUrl} target="_blank" rel="noreferrer" className="btn-editorial min-h-[50px] w-full text-[14px]">
                  <Download className="h-4 w-4" strokeWidth={1.5} />
                  <span>{fill(t.download.downloadExe, { name: release.assetName ?? 'AegisPC_1.5.1_x64-setup.exe' })}</span>
                </a>
              </div>

              <div className="border border-[var(--border)] bg-[var(--surface)]/60 p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 font-mono-tech text-[10px] text-[var(--ink-muted)]">
                  <span className="inline-flex items-center gap-1.5 text-[var(--ink)]">
                    <Building2 className="h-3.5 w-3.5 text-[var(--ink-muted)]" strokeWidth={1.5} />
                    {t.download.msiBadge}
                  </span>
                  <span>{release.msiSizeMb ?? 'Windows x64 MSI'}</span>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="text-[15px] font-semibold text-[var(--ink)]">{t.download.msiTitle}</div>
                    <p className="mt-0.5 text-[13px] text-[var(--ink-muted)]">{t.download.msiCopy}</p>
                  </div>
                  <a
                    href={release.msiDownloadUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-editorial-ghost min-h-[40px] shrink-0 px-4"
                  >
                    <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>{t.download.downloadMsi}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="android" className="scroll-mt-[88px] border-b border-[var(--border)] py-16 md:py-24">
        <div className="editorial-container">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="mb-5 inline-flex items-center gap-2 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                <span className="tally-dot" aria-hidden="true" />
                <span>{t.download.androidEyebrow}</span>
              </span>
              <h2 className="text-[clamp(32px,4.2vw,64px)] font-bold leading-[0.96] tracking-[-0.045em]">{t.download.androidTitle}</h2>
              <p className="mt-6 max-w-[52ch] text-[17px] leading-[1.6] text-[var(--ink-muted)]">{t.download.androidLead}</p>
            </div>

            <div className="space-y-4 lg:col-span-6">
              <div className="border border-[var(--ink)]/30 bg-[var(--surface)] p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3.5 font-mono-tech text-[10px]">
                  <span className="inline-flex items-center gap-2 text-[#10b981]">
                    <Smartphone className="h-3.5 w-3.5" strokeWidth={1.5} />
                    {t.download.apkArmBadge}
                  </span>
                  <span className="text-[var(--ink-muted)]">{release.apkArmSizeMb}</span>
                </div>
                <div className="my-5">
                  <div className="text-lg font-bold tracking-[-0.02em]">{t.download.apkArmTitle}</div>
                  <p className="mt-1 text-[13px] text-[var(--ink-muted)]">{t.download.apkArmCopy}</p>
                </div>
                <a
                  href={release.apkArmDownloadUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-editorial min-h-[50px] w-full text-[14px]"
                >
                  <Download className="h-4 w-4" strokeWidth={1.5} />
                  <span>{fill(t.download.downloadApk, { name: release.apkArmAssetName ?? 'AegisPC_Mobile_1.5.1_arm64-v8a.apk' })}</span>
                </a>
              </div>

              <div className="border border-[var(--border)] bg-[var(--surface)]/60 p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 font-mono-tech text-[10px] text-[var(--ink-muted)]">
                  <span className="text-[var(--ink)]">{t.download.apkUniBadge}</span>
                  <span>{release.apkUniversalSizeMb}</span>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="text-[15px] font-semibold">{t.download.apkUniTitle}</div>
                    <p className="mt-0.5 text-[13px] text-[var(--ink-muted)]">{t.download.apkUniCopy}</p>
                  </div>
                  <a
                    href={release.apkUniversalDownloadUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-editorial-ghost min-h-[40px] shrink-0 px-4"
                  >
                    <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>{fill(t.download.downloadApk, { name: '.apk' })}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12">
            <h3 className="font-mono-tech text-[11px] text-[var(--ink)]">{t.download.stepsTitle}</h3>
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              {[
                { step: '01', title: t.download.step1Title, copy: t.download.step1Copy },
                { step: '02', title: t.download.step2Title, copy: t.download.step2Copy },
                { step: '03', title: t.download.step3Title, copy: t.download.step3Copy },
              ].map((item) => (
                <div key={item.step} className="border border-[var(--border)] bg-[var(--surface)] p-5">
                  <div className="font-mono-tech text-[10px] text-[var(--ink-muted)]">{item.step}</div>
                  <h4 className="mt-2 text-base font-bold tracking-[-0.02em]">{item.title}</h4>
                  <p className="mt-2 text-[14px] leading-relaxed text-[var(--ink-muted)]">{item.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--border)] bg-[var(--paper)] py-16 text-[var(--ink-on-paper)] md:py-20">
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="mb-3 inline-flex items-center gap-2 font-mono-tech text-[11px] font-bold">
                <ShieldAlert className="h-4 w-4 text-[var(--accent)]" strokeWidth={1.5} />
                <span>{t.download.smartEyebrow}</span>
              </div>
              <h2 className="text-[clamp(28px,3.2vw,46px)] font-bold leading-[0.98] tracking-[-0.04em]">{t.download.smartTitle}</h2>
            </div>
            <div className="space-y-6 lg:col-span-8">
              <p className="max-w-[62ch] text-[16px] leading-[1.65] text-[var(--ink-on-paper)]/85">{t.download.smartLead}</p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  { step: fill(t.download.stepPrefix, { n: '01' }), title: t.download.smartStep1Title, desc: t.download.smartStep1Copy },
                  { step: fill(t.download.stepPrefix, { n: '02' }), title: t.download.smartStep2Title, desc: t.download.smartStep2Copy },
                  { step: fill(t.download.stepPrefix, { n: '03' }), title: t.download.smartStep3Title, desc: t.download.smartStep3Copy },
                ].map((item) => (
                  <div key={item.step} className="border border-[var(--border-light)] bg-[var(--paper-2)]/60 p-5">
                    <div className="font-mono-tech text-[10px] text-[var(--ink-muted-light)]">{item.step}</div>
                    <h3 className="mt-2 text-base font-bold tracking-[-0.02em]">{item.title}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[var(--ink-on-paper)]/80">{item.desc}</p>
                  </div>
                ))}
              </div>
              <p className="max-w-[62ch] text-[15px] leading-relaxed text-[var(--ink-on-paper)]/80">{t.download.upgradeNote}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="editorial-container space-y-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="font-mono-tech text-[11px] font-bold">{t.download.verifyEyebrow}</span>
              <h2 className="mt-3 text-[clamp(28px,3vw,44px)] font-bold leading-[0.98] tracking-[-0.04em]">{t.download.verifyTitle}</h2>
              <p className="mt-4 max-w-[36ch] text-[15px] leading-relaxed text-[var(--ink-muted)]">{t.download.verifyLead}</p>
            </div>
            <div className="flex flex-wrap items-center gap-4 lg:col-span-8">
              <a href={release.checksumUrl} target="_blank" rel="noreferrer" className="btn-editorial">
                <FileCheck2 className="h-4 w-4" strokeWidth={1.5} />
                <span>SHA256SUMS.txt</span>
              </a>
              <a href={release.releasePageUrl} target="_blank" rel="noreferrer" className="editorial-link text-[var(--ink)]">
                {t.download.allAssets}
              </a>
              <span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
                {fill(t.download.published, { date: formatDate(release.publishedAt).toUpperCase() })}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="font-mono-tech text-[11px] font-bold">{t.download.reqEyebrow}</span>
              <h2 className="mt-3 text-[clamp(28px,3vw,44px)] font-bold leading-[0.98] tracking-[-0.04em]">{t.download.reqTitle}</h2>
            </div>
            <div className="lg:col-span-8">
              <div className="border-t border-[var(--border)]">
                {requirements.map((row) => (
                  <div key={row.spec} className="grid grid-cols-1 gap-2 border-b border-[var(--border)] py-4 sm:grid-cols-12">
                    <span className="font-mono-tech text-[11px] text-[var(--ink-muted)] sm:col-span-4">{row.spec}</span>
                    <span className="text-[15px] text-[var(--ink)] sm:col-span-8">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="font-mono-tech text-[11px] font-bold">{t.download.ecoEyebrow}</span>
              <h2 className="mt-3 text-[clamp(24px,2.6vw,36px)] font-bold leading-[0.98] tracking-[-0.04em]">{t.download.ecoTitle}</h2>
            </div>
            <p className="text-[15px] leading-relaxed text-[var(--ink-muted)] lg:col-span-8">{t.download.ecoLead}</p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="font-mono-tech text-[11px] font-bold">{t.download.modesEyebrow}</span>
              <h2 className="mt-3 text-[clamp(28px,3vw,44px)] font-bold leading-[0.98] tracking-[-0.04em]">{t.download.modesTitle}</h2>
              <p className="mt-4 max-w-[36ch] text-[15px] leading-relaxed text-[var(--ink-muted)]">{t.download.modesLead}</p>
              <Link to="/support" className="editorial-link mt-5 inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[var(--ink)]">
                <span>{t.download.needHelp}</span>
                <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
              </Link>
            </div>
            <div className="overflow-x-auto border border-[var(--border)] lg:col-span-8">
              <table className="w-full border-collapse text-left text-[14px]">
                <thead>
                  <tr className="border-b border-[var(--border)] bg-[var(--surface)] font-mono-tech text-[10px] text-[var(--ink-muted)]">
                    <th className="px-4 py-3.5 font-medium">{t.download.capability}</th>
                    <th className="px-4 py-3.5 text-center font-medium">{t.download.standard}</th>
                    <th className="px-4 py-3.5 text-center font-medium text-[var(--ink)]">
                      <span className="inline-flex items-center gap-1.5">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#10b981]" strokeWidth={1.5} />
                        {t.download.admin}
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

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-8 font-mono-tech text-[11px] text-[var(--ink-muted)]">
            <span>{fill(t.download.source, { repo: SITE_CONFIG.repoUrl.replace('https://', '') })}</span>
            <Link to="/terms" className="text-[var(--ink)] hover:text-[var(--accent)]">
              {t.download.readTerms}
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
