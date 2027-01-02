import { useEffect, useState } from 'react'
import { ArrowLeft, Eye, EyeOff, Laptop, Lock, RefreshCw, ShieldCheck, Sparkles } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext'
import { fill } from '../../i18n'
import {
  CloudApiError,
  forgotPassword,
  loginWithEmail,
  loginWithGoogleCredential,
  registerWithEmail,
  resendOtp,
  resetPassword,
  verifyEmailOtp,
  type AccountUser,
  type AuthConfig,
} from '../../services/cloudApi'
import { GoogleSignInButton } from './GoogleSignInButton'
import { OtpCodeInput } from './OtpCodeInput'

type AuthMode = 'signin' | 'signup' | 'verify' | 'forgot-email' | 'forgot-reset'

interface AuthPanelProps {
  config: AuthConfig | null
  onAuthenticated: (token: string, user: AccountUser) => void
  externalNotice?: string | null
}

export function AuthPanel({ config, onAuthenticated, externalNotice }: AuthPanelProps) {
  const { t } = useLanguage()
  const [mode, setMode] = useState<AuthMode>('signin')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [otp, setOtp] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(externalNotice ?? null)
  const [cooldown, setCooldown] = useState(0)

  useEffect(() => {
    if (externalNotice) setNotice(externalNotice)
  }, [externalNotice])

  useEffect(() => {
    if (cooldown <= 0) return
    const timer = window.setInterval(() => {
      setCooldown((c) => Math.max(0, c - 1))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [cooldown])

  const handleApiError = (err: unknown) => {
    if (err instanceof CloudApiError) {
      if (err.status === 429 && err.retryAfterSec) {
        setCooldown(err.retryAfterSec)
      }
      if (err.errorCode === 'EMAIL_NOT_VERIFIED' || err.errorCode === 'ACCOUNT_NOT_VERIFIED') {
        setMode('verify')
        setOtp('')
        setError(null)
        setNotice(t.account.verifyNotice)
        setCooldown((c) => (c > 0 ? c : 60))
        return
      }
      setError(err.message)
      return
    }
    setError(t.account.genericError)
  }

  const handleGoogleCredential = async (credential: string) => {
    setError(null)
    setNotice(null)
    setLoading(true)
    try {
      const session = await loginWithGoogleCredential(credential)
      onAuthenticated(session.token, session.user)
    } catch (err) {
      handleApiError(err)
    } finally {
      setLoading(false)
    }
  }

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setNotice(null)
    setLoading(true)
    try {
      const session = await loginWithEmail({ email: email.trim(), password })
      onAuthenticated(session.token, session.user)
    } catch (err) {
      handleApiError(err)
    } finally {
      setLoading(false)
    }
  }

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setNotice(null)
    if (password.length < 8) {
      setError(t.account.passwordShort)
      return
    }
    setLoading(true)
    try {
      const res = await registerWithEmail({
        name: name.trim(),
        email: email.trim(),
        password,
      })
      setEmail(res.email)
      setOtp('')
      setMode('verify')
      setNotice(res.message)
      setCooldown(60)
    } catch (err) {
      handleApiError(err)
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setNotice(null)
    if (otp.length !== 6) {
      setError(t.account.otpShort)
      return
    }
    setLoading(true)
    try {
      const session = await verifyEmailOtp({ email: email.trim(), code: otp })
      onAuthenticated(session.token, session.user)
    } catch (err) {
      handleApiError(err)
    } finally {
      setLoading(false)
    }
  }

  const handleResend = async (purpose: 'verify_email' | 'reset_password') => {
    if (cooldown > 0 || !email.trim()) return
    setError(null)
    setLoading(true)
    try {
      const res = await resendOtp({ email: email.trim(), purpose })
      setNotice(res.message)
      setCooldown(60)
    } catch (err) {
      handleApiError(err)
    } finally {
      setLoading(false)
    }
  }

  const handleForgotEmail = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setNotice(null)
    setLoading(true)
    try {
      const res = await forgotPassword({ email: email.trim() })
      setOtp('')
      setNewPassword('')
      setMode('forgot-reset')
      setNotice(res.message)
      setCooldown(60)
    } catch (err) {
      handleApiError(err)
    } finally {
      setLoading(false)
    }
  }

  const handleForgotReset = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setNotice(null)
    if (otp.length !== 6) {
      setError(t.account.resetOtpShort)
      return
    }
    if (newPassword.length < 8) {
      setError(t.account.newPasswordShort)
      return
    }
    setLoading(true)
    try {
      const res = await resetPassword({
        email: email.trim(),
        code: otp,
        newPassword,
      })
      setPassword('')
      setNewPassword('')
      setOtp('')
      setMode('signin')
      setNotice(res.message)
    } catch (err) {
      handleApiError(err)
    } finally {
      setLoading(false)
    }
  }

  const verifiedLimit = config?.verifiedDailyLimit ?? 45
  const guestLimit = config?.guestDailyLimit ?? 5
  const showGoogleButton = Boolean(config?.googleAuthReady && config?.googleWebClientId)

  return (
    <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="space-y-8 lg:col-span-6">
        <div>
          <span className="mb-4 inline-flex items-center gap-2 font-mono-tech text-[11px] text-[var(--ink-muted)]">
            <span className="tally-dot" aria-hidden="true" />
            <span>{t.account.optional}</span>
          </span>
          <h1 className="text-[clamp(36px,4.8vw,68px)] font-bold leading-[0.96] tracking-[-0.045em] text-[var(--ink)]">
            {t.account.heroBefore}
            <span className="font-editorial-serif font-normal tracking-[-0.01em]">{t.account.heroAccent}</span>
            {t.account.heroAfter}
          </h1>
          <p className="mt-5 max-w-[48ch] text-[16px] leading-[1.65] text-[var(--ink-muted)]">
            {fill(t.account.heroLead, { guest: guestLimit })}
          </p>
        </div>

        <div className="border-t border-[var(--border)]">
          {[
            {
              icon: Sparkles,
              title: fill(t.account.perkQuota, { limit: verifiedLimit }),
              desc: t.account.perkQuotaDesc,
            },
            {
              icon: Laptop,
              title: t.account.perkDevices,
              desc: t.account.perkDevicesDesc,
            },
            {
              icon: ShieldCheck,
              title: t.account.perkSecret,
              desc: t.account.perkSecretDesc,
            },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-4 border-b border-[var(--border)] py-5">
              <item.icon className="mt-1 h-4 w-4 shrink-0 text-[#10b981]" strokeWidth={1.5} />
              <div>
                <h2 className="text-[15px] font-semibold text-[var(--ink)]">{item.title}</h2>
                <p className="mt-1 text-[14px] leading-relaxed text-[var(--ink-muted)]">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4 font-mono-tech text-[10px] text-[var(--ink-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <Lock className="h-3 w-3" strokeWidth={1.5} />
            {t.account.freeOptional}
          </span>
          <span>{fill(t.account.model, { model: config?.defaultModel ?? 'MANAGED AI' })}</span>
        </div>
      </div>

      <div className="border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 lg:col-span-6 lg:max-w-[520px] lg:justify-self-end lg:w-full">
        {notice && (
          <div className="mb-5 border border-[#10b981]/35 bg-[#10b981]/10 px-4 py-3 text-[13px] leading-relaxed text-[#edeae3]">
            {notice}
          </div>
        )}
        {error && (
          <div className="mb-5 border border-[var(--accent)]/50 bg-[var(--accent)]/10 px-4 py-3 text-[13px] leading-relaxed text-[#edeae3]">
            {error}
            {cooldown > 0 && (
              <span className="ml-1 font-mono text-xs text-[var(--ink-muted)]">
                {fill(t.account.retryIn, { sec: cooldown })}
              </span>
            )}
          </div>
        )}

        {(mode === 'signin' || mode === 'signup') && (
          <>
            {showGoogleButton && config?.googleWebClientId && (
              <div className="mb-6">
                <GoogleSignInButton
                  clientId={config.googleWebClientId}
                  onCredential={handleGoogleCredential}
                  onError={(msg) => setError(msg)}
                />
                <div className="my-5 flex items-center gap-3">
                  <span className="h-px flex-1 bg-[var(--border)]" />
                  <span className="font-mono-tech text-[9px] text-[var(--ink-muted)]">{t.account.orEmail}</span>
                  <span className="h-px flex-1 bg-[var(--border)]" />
                </div>
              </div>
            )}

            <div className="mb-6 grid grid-cols-2 border border-[var(--border)] bg-[var(--bg)] p-1">
              <button
                type="button"
                onClick={() => {
                  setMode('signin')
                  setError(null)
                }}
                className={`py-2.5 font-mono-tech text-[11px] transition ${
                  mode === 'signin'
                    ? 'bg-[var(--ink)] font-semibold text-[var(--bg)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {t.account.signIn}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('signup')
                  setError(null)
                }}
                className={`py-2.5 font-mono-tech text-[11px] transition ${
                  mode === 'signup'
                    ? 'bg-[var(--ink)] font-semibold text-[var(--bg)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {t.account.createAccount}
              </button>
            </div>

            {mode === 'signin' ? (
              <form onSubmit={handleSignIn} className="space-y-4">
                <div>
                  <label htmlFor="signin-email" className="mb-1.5 block font-mono-tech text-[10px] text-[var(--ink-muted)]">
                    {t.account.email}
                  </label>
                  <input
                    id="signin-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[15px] text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--ink)] focus:outline-none"
                  />
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label htmlFor="signin-password" className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
                      {t.account.password}
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setMode('forgot-email')
                        setError(null)
                        setNotice(null)
                      }}
                      className="font-mono-tech text-[10px] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                    >
                      {t.account.forgot}
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      id="signin-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full border border-[var(--border)] bg-[var(--bg)] px-4 py-3 pr-11 text-[15px] text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--ink)] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label={showPassword ? t.account.hidePassword : t.account.showPassword}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--ink-muted)] hover:text-[var(--ink)]"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" strokeWidth={1.5} /> : <Eye className="h-4 w-4" strokeWidth={1.5} />}
                    </button>
                  </div>
                </div>

                <button type="submit" disabled={loading} className="btn-editorial mt-2 w-full min-h-[48px]">
                  {loading ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin" strokeWidth={1.5} />
                      <span>{t.account.signingIn}</span>
                    </>
                  ) : (
                    <span>{t.account.signIn}</span>
                  )}
                </button>
              </form>
            ) : (
              <form onSubmit={handleSignUp} className="space-y-4">
                <div>
                  <label htmlFor="signup-name" className="mb-1.5 block font-mono-tech text-[10px] text-[var(--ink-muted)]">
                    {t.account.fullName}
                  </label>
                  <input
                    id="signup-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Pratama"
                    className="w-full border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[15px] text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--ink)] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="signup-email" className="mb-1.5 block font-mono-tech text-[10px] text-[var(--ink-muted)]">
                    {t.account.email}
                  </label>
                  <input
                    id="signup-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[15px] text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--ink)] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="signup-password" className="mb-1.5 block font-mono-tech text-[10px] text-[var(--ink-muted)]">
                    {t.account.passwordMin}
                  </label>
                  <div className="relative">
                    <input
                      id="signup-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={8}
                      autoComplete="new-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={t.account.passwordHint}
                      className="w-full border border-[var(--border)] bg-[var(--bg)] px-4 py-3 pr-11 text-[15px] text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--ink)] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label={showPassword ? t.account.hidePassword : t.account.showPassword}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--ink-muted)] hover:text-[var(--ink)]"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" strokeWidth={1.5} /> : <Eye className="h-4 w-4" strokeWidth={1.5} />}
                    </button>
                  </div>
                </div>

                <button type="submit" disabled={loading} className="btn-editorial mt-2 w-full min-h-[48px]">
                  {loading ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin" strokeWidth={1.5} />
                      <span>{t.account.sendingCode}</span>
                    </>
                  ) : (
                    <span>{t.account.createSend}</span>
                  )}
                </button>
              </form>
            )}
          </>
        )}

        {mode === 'verify' && (
          <form onSubmit={handleVerifyOtp} className="space-y-5">
            <button
              type="button"
              onClick={() => {
                setMode('signin')
                setError(null)
              }}
              className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] text-[var(--ink-muted)] hover:text-[var(--ink)]"
            >
              <ArrowLeft className="h-3 w-3" strokeWidth={1.5} /> {t.account.backSignIn}
            </button>

            <div>
              <h2 className="text-2xl font-bold tracking-[-0.03em] text-[var(--ink)]">{t.account.verifyTitle}</h2>
              <p className="mt-1.5 text-[14px] text-[var(--ink-muted)]">
                {fill(t.account.verifyLead, { email })}
              </p>
            </div>

            <OtpCodeInput value={otp} onChange={setOtp} disabled={loading} />

            <button type="submit" disabled={loading || otp.length !== 6} className="btn-editorial w-full min-h-[48px] disabled:opacity-50">
              {loading ? t.account.verifying : t.account.verifyCta}
            </button>

            <div className="flex items-center justify-between border-t border-[var(--border)] pt-4 font-mono-tech text-[10px] text-[var(--ink-muted)]">
              <span>{t.account.noCode}</span>
              <button
                type="button"
                disabled={cooldown > 0 || loading}
                onClick={() => handleResend('verify_email')}
                className="text-[var(--ink)] transition hover:text-[var(--accent)] disabled:opacity-45"
              >
                {cooldown > 0 ? fill(t.account.resendIn, { sec: cooldown }) : t.account.resend}
              </button>
            </div>
          </form>
        )}

        {mode === 'forgot-email' && (
          <form onSubmit={handleForgotEmail} className="space-y-5">
            <button
              type="button"
              onClick={() => {
                setMode('signin')
                setError(null)
              }}
              className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] text-[var(--ink-muted)] hover:text-[var(--ink)]"
            >
              <ArrowLeft className="h-3 w-3" strokeWidth={1.5} /> {t.account.backSignIn}
            </button>

            <div>
              <h2 className="text-2xl font-bold tracking-[-0.03em] text-[var(--ink)]">{t.account.resetTitle}</h2>
              <p className="mt-1.5 text-[14px] text-[var(--ink-muted)]">{t.account.resetLead}</p>
            </div>

            <div>
              <label htmlFor="forgot-email" className="mb-1.5 block font-mono-tech text-[10px] text-[var(--ink-muted)]">
                {t.account.email}
              </label>
              <input
                id="forgot-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[15px] text-[var(--ink)] focus:border-[var(--ink)] focus:outline-none"
              />
            </div>

            <button type="submit" disabled={loading} className="btn-editorial w-full min-h-[48px]">
              {loading ? t.account.sendingReset : t.account.sendReset}
            </button>
          </form>
        )}

        {mode === 'forgot-reset' && (
          <form onSubmit={handleForgotReset} className="space-y-5">
            <button
              type="button"
              onClick={() => {
                setMode('forgot-email')
                setError(null)
              }}
              className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] text-[var(--ink-muted)] hover:text-[var(--ink)]"
            >
              <ArrowLeft className="h-3 w-3" strokeWidth={1.5} /> {t.account.changeEmail}
            </button>

            <div>
              <h2 className="text-2xl font-bold tracking-[-0.03em] text-[var(--ink)]">{t.account.newPasswordTitle}</h2>
              <p className="mt-1.5 text-[14px] text-[var(--ink-muted)]">
                {fill(t.account.newPasswordLead, { email })}
              </p>
            </div>

            <OtpCodeInput value={otp} onChange={setOtp} disabled={loading} />

            <div>
              <label htmlFor="reset-new-password" className="mb-1.5 block font-mono-tech text-[10px] text-[var(--ink-muted)]">
                {t.account.newPassword}
              </label>
              <input
                id="reset-new-password"
                type={showPassword ? 'text' : 'password'}
                required
                minLength={8}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder={t.account.passwordHint}
                className="w-full border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[15px] text-[var(--ink)] focus:border-[var(--ink)] focus:outline-none"
              />
            </div>

            <button type="submit" disabled={loading || otp.length !== 6} className="btn-editorial w-full min-h-[48px] disabled:opacity-50">
              {loading ? t.account.updatingPassword : t.account.updatePassword}
            </button>

            <div className="flex items-center justify-between border-t border-[var(--border)] pt-4 font-mono-tech text-[10px] text-[var(--ink-muted)]">
              <span>{t.account.needNewCode}</span>
              <button
                type="button"
                disabled={cooldown > 0 || loading}
                onClick={() => handleResend('reset_password')}
                className="text-[var(--ink)] hover:text-[var(--accent)] disabled:opacity-45"
              >
                {cooldown > 0 ? fill(t.account.resendIn, { sec: cooldown }) : t.account.resend}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
