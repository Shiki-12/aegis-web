import { useEffect, useState } from 'react'
import { API_BASE_URL } from '../config/site'
import { useAccount } from '../contexts/AccountContext'
import { useLanguage } from '../contexts/LanguageContext'
import { fill } from '../i18n'
import { getAuthConfig, type AuthConfig } from '../services/cloudApi'
import { AccountDashboard } from '../components/account/AccountDashboard'
import { AuthPanel } from '../components/account/AuthPanel'

export function AccountPage() {
  const { token, user, isReady, isAuthenticated, setSession, clearSession, refreshUser } = useAccount()
  const { t } = useLanguage()
  const [config, setConfig] = useState<AuthConfig | null>(null)
  const [deletedNotice, setDeletedNotice] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    getAuthConfig()
      .then((cfg) => {
        if (active) setConfig(cfg)
      })
      .catch(() => {
        // Keep graceful defaults when API is unreachable
      })
    return () => {
      active = false
    }
  }, [])

  return (
    <div className="min-h-screen bg-[var(--bg)] pt-[72px] text-[var(--ink)]">
      <div className="border-b border-[var(--border)]">
        <div className="editorial-container flex flex-wrap items-center justify-between gap-4 py-3.5 font-mono-tech text-[10px] text-[var(--ink-muted)] sm:text-[11px]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="text-[var(--ink)]">{t.account.slate}</span>
            <span>{fill(t.account.api, { host: API_BASE_URL.replace(/^https?:\/\//, '') })}</span>
            <span>AUTH: {config?.googleAuthReady ? t.account.authBoth : t.account.authEmail}</span>
          </div>
          <span className="inline-flex items-center gap-2 text-[#10b981]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" />
            <span>{isAuthenticated ? t.account.sessionActive : t.account.guest}</span>
          </span>
        </div>
      </div>

      <section className="py-14 md:py-20">
        <div className="editorial-container">
          {!isReady ? (
            <div className="flex min-h-[340px] flex-col items-center justify-center border border-[var(--border)] bg-[var(--surface)] p-10 text-center">
              <div className="font-mono-tech text-[11px] text-[var(--ink-muted)]">{t.account.loading}</div>
            </div>
          ) : isAuthenticated && token && user ? (
            <AccountDashboard
              token={token}
              user={user}
              config={config}
              onSignOut={() => {
                setDeletedNotice(null)
                clearSession()
              }}
              onAccountDeleted={() => {
                clearSession()
                setDeletedNotice(t.account.deleted)
              }}
              onRefreshUser={refreshUser}
            />
          ) : (
            <AuthPanel
              config={config}
              externalNotice={deletedNotice}
              onAuthenticated={(nextToken, nextUser) => {
                setDeletedNotice(null)
                setSession(nextToken, nextUser)
              }}
            />
          )}
        </div>
      </section>
    </div>
  )
}
