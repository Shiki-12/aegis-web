import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Check,
  Copy,
  Download,
  Laptop,
  LogOut,
  RefreshCw,
  ShieldAlert,
  Smartphone,
  Trash2,
} from 'lucide-react'
import { API_BASE_URL } from '../../config/site'
import { useLanguage } from '../../contexts/LanguageContext'
import { fill } from '../../i18n'
import {
  CloudApiError,
  deleteAccount,
  getAiQuota,
  getCloudSyncSnapshot,
  getConnectedDevices,
  removeDevice,
  type AccountUser,
  type AiQuotaResponse,
  type AuthConfig,
  type CloudSyncSnapshot,
  type ConnectedDevice,
} from '../../services/cloudApi'

interface AccountDashboardProps {
  token: string
  user: AccountUser
  config: AuthConfig | null
  onSignOut: () => void
  onAccountDeleted: () => void
  onRefreshUser: () => Promise<void>
}

function isAndroidDevice(dev: ConnectedDevice) {
  return /android|mobile/i.test(`${dev.deviceType ?? ''} ${dev.platform ?? ''} ${dev.name}`)
}

function liveStatus(dev: ConnectedDevice): 'online' | 'standby' | 'offline' {
  if (dev.isOnline) return 'online'
  if (dev.lastSeenAt) {
    const age = Date.now() - new Date(dev.lastSeenAt).getTime()
    if (Number.isFinite(age) && age >= 0 && age < 10 * 60 * 1000) return 'standby'
  }
  return 'offline'
}

export function AccountDashboard({
  token,
  user,
  config,
  onSignOut,
  onAccountDeleted,
  onRefreshUser,
}: AccountDashboardProps) {
  const { t, lang } = useLanguage()
  const [quota, setQuota] = useState<AiQuotaResponse | null>(null)
  const [devices, setDevices] = useState<ConnectedDevice[]>([])
  const [maxDevices, setMaxDevices] = useState(3)
  const [sync, setSync] = useState<CloudSyncSnapshot | null>(null)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [copiedEndpoint, setCopiedEndpoint] = useState(false)

  const [confirmRemoveId, setConfirmRemoveId] = useState<string | null>(null)
  const [removingId, setRemovingId] = useState<string | null>(null)

  const [deleteStepOpen, setDeleteStepOpen] = useState(false)
  const [deleteConfirmText, setDeleteConfirmText] = useState('')
  const [deleting, setDeleting] = useState(false)

  const formatDateTime = (iso: string | null) => {
    if (!iso) return '—'
    try {
      return new Date(iso).toLocaleString(lang === 'id' ? 'id-ID' : 'en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    } catch {
      return iso
    }
  }

  const loadAll = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const [q, d, s] = await Promise.all([
        getAiQuota(token).catch(() => null),
        getConnectedDevices(token).catch(() => ({ devices: [] as ConnectedDevice[], maxDevices: 3 })),
        getCloudSyncSnapshot(token).catch(() => null),
      ])
      if (q) setQuota(q)
      setDevices(d.devices)
      setMaxDevices(d.maxDevices || 3)
      if (s) setSync(s)
      await onRefreshUser().catch(() => {})
    } catch (err) {
      if (err instanceof CloudApiError) setError(err.message)
      else setError(t.account.refreshFail)
    } finally {
      setLoading(false)
    }
  }, [token, onRefreshUser, t.account.refreshFail])

  useEffect(() => {
    void loadAll()
  }, [loadAll])

  const handleRemoveDevice = async (deviceId: string) => {
    setRemovingId(deviceId)
    setError(null)
    try {
      await removeDevice(token, deviceId)
      setDevices((prev) => prev.filter((d) => d.id !== deviceId))
      setConfirmRemoveId(null)
    } catch (err) {
      setError(err instanceof CloudApiError ? err.message : t.account.removeFail)
    } finally {
      setRemovingId(null)
    }
  }

  const handleDownloadBackup = () => {
    const payload = sync?.raw ?? { revision: sync?.revision ?? 0, preferences: sync?.preferences ?? {} }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'aegis-sync-backup.json'
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  const handleCopyEndpoint = async () => {
    try {
      await navigator.clipboard.writeText(`${API_BASE_URL} | Account: ${user.email}`)
      setCopiedEndpoint(true)
      window.setTimeout(() => setCopiedEndpoint(false), 1800)
    } catch {
      // Ignore clipboard failures
    }
  }

  const handleDeleteAccount = async () => {
    if (deleteConfirmText.trim().toUpperCase() !== 'DELETE') return
    setDeleting(true)
    setError(null)
    try {
      await deleteAccount(token)
      onAccountDeleted()
    } catch (err) {
      setError(err instanceof CloudApiError ? err.message : t.account.deleteFail)
      setDeleting(false)
    }
  }

  const dailyLimit = quota?.dailyLimit ?? config?.verifiedDailyLimit ?? 45
  const usedToday = quota?.usedToday ?? 0
  const remainingToday = quota?.remainingToday ?? Math.max(0, dailyLimit - usedToday)
  const pct = dailyLimit > 0 ? Math.min(100, Math.round((usedToday / dailyLimit) * 100)) : 0
  const activeModel = quota?.model ?? config?.defaultModel ?? 'Aegis Managed AI'
  const initials = user.name
    .split(/\s+/)
    .map((s) => s[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  const prefEntries = Object.entries(sync?.preferences ?? {}).slice(0, 6)

  return (
    <div className="space-y-10">
      <div className="flex flex-col justify-between gap-6 border border-[var(--border)] bg-[var(--surface)] p-6 sm:flex-row sm:items-center sm:p-7">
        <div className="flex items-center gap-4">
          {user.avatarUrl ? (
            <img
              src={user.avatarUrl}
              alt={user.name}
              className="h-14 w-14 rounded-full border border-[var(--border)] object-cover"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] font-mono text-lg font-bold text-[var(--ink)]">
              {initials || 'AP'}
            </div>
          )}

          <div className="min-w-0">
            <h1 className="truncate text-2xl font-bold tracking-[-0.03em] text-[var(--ink)]">{user.name}</h1>
            <p className="truncate font-mono text-[12px] text-[var(--ink-muted)]">{user.email}</p>
            <div className="mt-2 flex flex-wrap gap-2 font-mono-tech text-[9px]">
              <span className="border border-[#10b981]/40 bg-[#10b981]/10 px-2 py-0.5 text-[#10b981]">
                {t.account.verifiedBadge}
              </span>
              <span className="border border-[var(--border)] px-2 py-0.5 text-[var(--ink)]">
                {user.providers.join(' + ')}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => void loadAll()}
            disabled={loading}
            className="btn-editorial-ghost min-h-[38px] px-4"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} strokeWidth={1.5} />
            <span>{t.account.refresh}</span>
          </button>
          <button type="button" onClick={onSignOut} className="btn-editorial-ghost min-h-[38px] px-4">
            <LogOut className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>{t.account.signOut}</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="border border-[var(--accent)]/50 bg-[var(--accent)]/10 px-4 py-3 text-[14px] text-[var(--ink)]">
          {error}
        </div>
      )}

      <section className="border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-4">
          <h2 className="font-mono-tech text-[11px] font-bold text-[var(--ink)]">{t.account.quotaTitle}</h2>
          <span className="font-mono-tech text-[10px] text-[#10b981]">
            {config?.managedAiReady !== false ? t.account.gatewayOnline : t.account.maintenance}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div className="tabular-nums text-[clamp(36px,4.5vw,56px)] font-bold leading-none tracking-[-0.045em] text-[var(--ink)]">
                {usedToday}
                <span className="text-[0.55em] font-normal text-[var(--ink-muted)]"> / {dailyLimit}</span>
              </div>
              <span className="font-mono-tech text-[11px] text-[#10b981]">
                {fill(t.account.leftToday, { count: remainingToday })}
              </span>
            </div>

            <div className="mt-4 h-3 w-full overflow-hidden border border-[var(--border)] bg-[var(--bg)]">
              <div
                className="h-full transition-all duration-500"
                style={{
                  width: `${pct}%`,
                  backgroundColor: pct > 85 ? '#ff3b1f' : '#10b981',
                }}
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10px] text-[var(--ink-muted)]">
              <span>
                {fill(t.account.dailyReset, {
                  when: quota?.resetsAt ? `(${formatDateTime(quota.resetsAt)})` : '',
                })}
              </span>
              <span>{fill(t.account.modelLine, { model: activeModel })}</span>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 border-t border-[var(--border)] pt-5 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
            <p className="text-[13px] leading-relaxed text-[var(--ink-muted)]">{t.account.desktopHint}</p>
            <button
              type="button"
              onClick={handleCopyEndpoint}
              className="btn-editorial-ghost w-full justify-center"
            >
              {copiedEndpoint ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#10b981]" strokeWidth={1.75} />
                  <span>{t.account.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>{t.account.copy}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      <section className="border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-4">
          <h2 className="font-mono-tech text-[11px] font-bold text-[var(--ink)]">
            {fill(t.account.devicesTitle, { used: devices.length, max: maxDevices })}
          </h2>
          <span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">{t.account.slots}</span>
        </div>

        {devices.length === 0 ? (
          <div className="flex flex-col items-center justify-between gap-4 border border-[var(--border)] bg-[var(--bg)] p-6 text-center sm:flex-row sm:text-left">
            <div className="flex items-center gap-3.5">
              <Laptop className="h-5 w-5 shrink-0 text-[var(--ink-muted)]" strokeWidth={1.5} />
              <div>
                <p className="text-[14px] font-medium text-[var(--ink)]">{t.account.noDevices}</p>
                <p className="text-[13px] text-[var(--ink-muted)]">{t.account.noDevicesHint}</p>
              </div>
            </div>
            <Link to="/download" className="btn-editorial btn-editorial-sm shrink-0">
              <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>{t.account.downloadApp}</span>
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-[var(--border)] border border-[var(--border)] bg-[var(--bg)]">
            {devices.map((dev) => {
              const isConfirming = confirmRemoveId === dev.id
              const isRemoving = removingId === dev.id
              const android = isAndroidDevice(dev)
              const status = liveStatus(dev)
              const statusLabel =
                status === 'online' ? t.account.online : status === 'standby' ? t.account.standby : t.account.offline
              const statusColor =
                status === 'online' ? 'text-[#10b981]' : status === 'standby' ? 'text-[#f59e0b]' : 'text-[var(--ink-muted)]'
              return (
                <div
                  key={dev.id}
                  className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center sm:px-5"
                >
                  <div className="flex items-start gap-3.5">
                    {android ? (
                      <Smartphone className="mt-0.5 h-4 w-4 shrink-0 text-[#10b981]" strokeWidth={1.5} />
                    ) : (
                      <Laptop className="mt-0.5 h-4 w-4 shrink-0 text-[#10b981]" strokeWidth={1.5} />
                    )}
                    <div>
                      <div className="text-[15px] font-semibold text-[var(--ink)]">{dev.name}</div>
                      <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 font-mono-tech text-[10px] text-[var(--ink-muted)]">
                        <span>{android ? t.account.androidMobile : t.account.windowsDesktop}</span>
                        <span className={statusColor}>{statusLabel}</span>
                        <span>{dev.cloudRemoteEnabled ? t.account.cloudRemoteOn : t.account.cloudRemoteOff}</span>
                        <span>{dev.allowRemoteControl ? t.account.controlOn : t.account.controlOff}</span>
                        <span>{dev.osVersion ?? (android ? 'Android' : 'Windows x64')}</span>
                        {dev.appVersion && <span>AEGIS {dev.appVersion}</span>}
                        <span>{fill(t.account.lastSeen, { when: formatDateTime(dev.lastSeenAt) })}</span>
                        <span>ID: {dev.id.slice(0, 8)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {isConfirming ? (
                      <>
                        <button
                          type="button"
                          disabled={isRemoving}
                          onClick={() => void handleRemoveDevice(dev.id)}
                          className="rounded-full bg-[var(--accent)] px-3.5 py-1.5 font-mono-tech text-[10px] font-semibold text-[#0b0b0a] disabled:opacity-50"
                        >
                          {isRemoving ? t.account.removing : t.account.confirmRemove}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmRemoveId(null)}
                          className="btn-editorial-ghost min-h-[30px] px-3 text-[10px]"
                        >
                          {t.account.cancel}
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmRemoveId(dev.id)}
                        className="btn-editorial-ghost min-h-[32px] px-3 text-[10px] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        {t.account.remove}
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>

      <section className="border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-4">
          <h2 className="font-mono-tech text-[11px] font-bold text-[var(--ink)]">{t.account.syncTitle}</h2>
          <span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
            {fill(t.account.revision, { n: sync?.revision ?? 0 })}
          </span>
        </div>

        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
          <div className="space-y-3">
            <p className="text-[14px] text-[var(--ink-muted)]">
              {t.account.lastSynced}{' '}
              <strong className="font-mono text-[12px] text-[var(--ink)]">
                {formatDateTime(sync?.updatedAt ?? null)}
              </strong>
            </p>
            {prefEntries.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {prefEntries.map(([k, v]) => (
                  <span
                    key={k}
                    className="border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink)]/85"
                  >
                    {k}: <span className="text-[var(--ink-muted)]">{String(v)}</span>
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-[13px] text-[var(--ink-muted)]">{t.account.noPrefs}</p>
            )}
          </div>

          <button type="button" onClick={handleDownloadBackup} className="btn-editorial-ghost shrink-0">
            <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>{t.account.downloadBackup}</span>
          </button>
        </div>
      </section>

      <section className="border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-4">
          <h2 className="font-mono-tech text-[11px] font-bold text-[var(--ink)]">{t.account.plansTitle}</h2>
          <span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">{t.account.roadmap}</span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              name: t.account.guestPlan,
              quota: fill(t.account.guestQuota, { n: config?.guestDailyLimit ?? 5 }),
              desc: t.account.guestDesc,
              badge: null,
              active: false,
            },
            {
              name: t.account.verifiedPlan,
              quota: fill(t.account.guestQuota, { n: config?.verifiedDailyLimit ?? 45 }),
              desc: t.account.verifiedDesc,
              badge: t.account.activePlan,
              active: true,
            },
            {
              name: t.account.byokPlan,
              quota: t.account.unlimited,
              desc: t.account.byokDesc,
              badge: t.account.desktopBadge,
              active: false,
            },
            {
              name: t.account.proPlan,
              quota: t.account.comingSoon,
              desc: t.account.proDesc,
              badge: t.account.roadmapBadge,
              active: false,
            },
          ].map((tier) => (
            <div
              key={tier.name}
              className={`flex flex-col justify-between border p-5 ${
                tier.active
                  ? 'border-[#10b981]/50 bg-[#10b981]/[0.06]'
                  : 'border-[var(--border)] bg-[var(--bg)]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[15px] font-bold text-[var(--ink)]">{tier.name}</span>
                  {tier.badge && (
                    <span
                      className={`font-mono-tech border px-1.5 py-0.5 text-[8px] ${
                        tier.active
                          ? 'border-[#10b981]/50 text-[#10b981]'
                          : 'border-[var(--border)] text-[var(--ink-muted)]'
                      }`}
                    >
                      {tier.badge}
                    </span>
                  )}
                </div>
                <div className="mt-3 tabular-nums text-2xl font-bold tracking-[-0.03em] text-[var(--ink)]">
                  {tier.quota}
                </div>
              </div>
              <p className="mt-3 text-[13px] leading-relaxed text-[var(--ink-muted)]">{tier.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border border-[var(--accent)]/35 bg-[var(--surface)] p-6 sm:p-8">
        <div className="mb-4 flex items-center gap-2 font-mono-tech text-[11px] font-bold text-[var(--accent)]">
          <ShieldAlert className="h-4 w-4" strokeWidth={1.5} />
          <span>{t.account.danger}</span>
        </div>

        <p className="max-w-[60ch] text-[14px] leading-relaxed text-[var(--ink-muted)]">{t.account.dangerCopy}</p>

        {!deleteStepOpen ? (
          <button
            type="button"
            onClick={() => setDeleteStepOpen(true)}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/60 px-5 py-2.5 font-mono-tech text-[11px] text-[var(--accent)] transition hover:bg-[var(--accent)] hover:text-[#0b0b0a]"
          >
            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>{t.account.deleteCta}</span>
          </button>
        ) : (
          <div className="mt-5 max-w-md space-y-3 border border-[var(--accent)]/40 bg-[var(--bg)] p-4">
            <label htmlFor="delete-confirm" className="block text-[13px] text-[var(--ink)]">
              {t.account.deleteConfirm}
            </label>
            <input
              id="delete-confirm"
              type="text"
              value={deleteConfirmText}
              onChange={(e) => setDeleteConfirmText(e.target.value)}
              placeholder="DELETE"
              className="w-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 font-mono text-[14px] text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
            />
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={deleting || deleteConfirmText.trim().toUpperCase() !== 'DELETE'}
                onClick={() => void handleDeleteAccount()}
                className="rounded-full bg-[var(--accent)] px-4 py-2 font-mono-tech text-[10px] font-semibold text-[#0b0b0a] disabled:opacity-40"
              >
                {deleting ? t.account.deleting : t.account.confirmDelete}
              </button>
              <button
                type="button"
                onClick={() => {
                  setDeleteStepOpen(false)
                  setDeleteConfirmText('')
                }}
                className="btn-editorial-ghost min-h-[34px] px-4 text-[10px]"
              >
                {t.account.cancel}
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
