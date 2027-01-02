import { API_BASE_URL } from '../config/site'

const TOKEN_STORAGE_KEY = 'aegis_web_jwt'

export function getStoredToken(): string | null {
  if (typeof window === 'undefined') return null
  try {
    return window.localStorage.getItem(TOKEN_STORAGE_KEY)
  } catch {
    return null
  }
}

export function setStoredToken(token: string): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(TOKEN_STORAGE_KEY, token)
  } catch {
    // Ignore storage quota errors
  }
}

export function clearStoredToken(): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.removeItem(TOKEN_STORAGE_KEY)
  } catch {
    // Ignore storage errors
  }
}

export class CloudApiError extends Error {
  status: number
  errorCode: string
  retryAfterSec: number | null

  constructor(message: string, status: number, errorCode = 'UNKNOWN_ERROR', retryAfterSec: number | null = null) {
    super(message)
    this.name = 'CloudApiError'
    this.status = status
    this.errorCode = errorCode
    this.retryAfterSec = retryAfterSec
  }
}

/* -------------------------------------------------------------------------- */
/*  API Response Types                                                        */
/* -------------------------------------------------------------------------- */

export interface AuthConfig {
  emailAuthReady: boolean
  googleAuthReady: boolean
  googleWebClientId: string | null
  managedAiReady: boolean
  guestDailyLimit: number
  verifiedDailyLimit: number
  defaultModel: string
}

export interface AccountUser {
  id: string
  email: string
  name: string
  avatarUrl: string | null
  emailVerified: boolean
  providers: string[]
  createdAt: string | null
}

export interface AuthSessionResponse {
  token: string
  user: AccountUser
}

export interface RegisterResponse {
  message: string
  email: string
  requiresVerification?: boolean
}

export interface AiQuotaResponse {
  usedToday: number
  dailyLimit: number
  remainingToday: number
  resetsAt: string | null
  model: string | null
  plan: string
}

export interface ConnectedDevice {
  id: string
  name: string
  osVersion: string | null
  appVersion: string | null
  lastSeenAt: string | null
  platform: string | null
  deviceType: string | null
  isOnline: boolean
  cloudRemoteEnabled: boolean
  allowRemoteControl: boolean
}

export interface ConnectedDevicesResult {
  devices: ConnectedDevice[]
  maxDevices: number
}

export interface CloudSyncSnapshot {
  revision: number
  updatedAt: string | null
  preferences: Record<string, unknown>
  raw: Record<string, unknown>
}

/* -------------------------------------------------------------------------- */
/*  Core Request Helper                                                       */
/* -------------------------------------------------------------------------- */

let unauthorizedHandler: (() => void) | null = null

export function registerUnauthorizedHandler(fn: (() => void) | null): void {
  unauthorizedHandler = fn
}

async function requestJson<T>(
  path: string,
  options: {
    method?: 'GET' | 'POST' | 'DELETE' | 'PUT' | 'PATCH'
    body?: unknown
    token?: string | null
    skipAuthRedirect?: boolean
  } = {}
): Promise<T> {
  const { method = 'GET', body, token, skipAuthRedirect = false } = options
  const headers: Record<string, string> = {
    Accept: 'application/json',
  }
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
  }
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  let res: Response
  try {
    res = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new CloudApiError(
      'Unable to reach AegisPC Cloud API. Please check your internet connection and try again.',
      0,
      'NETWORK_ERROR'
    )
  }

  const retryHeader = res.headers.get('Retry-After')
  const parsedRetry = retryHeader ? Number.parseInt(retryHeader, 10) : NaN
  const retryAfterSec = Number.isFinite(parsedRetry) && parsedRetry > 0 ? parsedRetry : null

  let payload: Record<string, unknown> = {}
  const text = await res.text()
  if (text) {
    try {
      payload = JSON.parse(text) as Record<string, unknown>
    } catch {
      payload = { message: text }
    }
  }

  if (!res.ok) {
    const errorCode =
      (typeof payload.errorCode === 'string' && payload.errorCode) ||
      (typeof payload.code === 'string' && payload.code) ||
      (typeof payload.error === 'string' && payload.error) ||
      `HTTP_${res.status}`

    const message =
      (typeof payload.message === 'string' && payload.message) ||
      (typeof payload.error === 'string' && payload.error) ||
      (res.status === 429
        ? 'Too many requests. Please wait a moment before trying again.'
        : `Request failed with status ${res.status}.`)

    const bodyRetry =
      typeof payload.retryAfterSeconds === 'number'
        ? payload.retryAfterSeconds
        : typeof payload.retryAfter === 'number'
          ? payload.retryAfter
          : null

    if (res.status === 401 && token && !skipAuthRedirect) {
      clearStoredToken()
      unauthorizedHandler?.()
    }

    throw new CloudApiError(message, res.status, errorCode, retryAfterSec ?? bodyRetry)
  }

  return payload as T
}

/* -------------------------------------------------------------------------- */
/*  Normalizers (Defensive against slight backend schema variations)          */
/* -------------------------------------------------------------------------- */

function normalizeUser(raw: Record<string, unknown>): AccountUser {
  const src = (raw.user && typeof raw.user === 'object' ? raw.user : raw) as Record<string, unknown>
  const providersRaw = src.providers ?? src.authProviders ?? src.loginMethods
  const providers: string[] = Array.isArray(providersRaw)
    ? providersRaw.map((p) => String(p).toUpperCase())
    : []

  if (!providers.length) {
    if (src.googleLinked || src.googleSub || src.provider === 'google') providers.push('GOOGLE')
    if (src.hasPassword || src.passwordSet || src.provider === 'email') providers.push('EMAIL')
  }
  if (!providers.length && typeof src.authProvider === 'string') {
    providers.push(src.authProvider.toUpperCase())
  }
  if (!providers.length) providers.push('EMAIL')

  const email = typeof src.email === 'string' ? src.email : ''
  const name =
    (typeof src.name === 'string' && src.name.trim()) ||
    (typeof src.displayName === 'string' && src.displayName.trim()) ||
    (email ? email.split('@')[0] : 'AegisPC User')

  return {
    id: String(src.id ?? src.userId ?? src.sub ?? ''),
    email,
    name,
    avatarUrl:
      typeof src.avatarUrl === 'string'
        ? src.avatarUrl
        : typeof src.picture === 'string'
          ? src.picture
          : null,
    emailVerified: Boolean(src.emailVerified ?? src.verified ?? true),
    providers: Array.from(new Set(providers)),
    createdAt: typeof src.createdAt === 'string' ? src.createdAt : null,
  }
}

function normalizeToken(raw: Record<string, unknown>): string {
  const token = raw.token ?? raw.accessToken ?? raw.jwt
  if (typeof token !== 'string' || !token) {
    throw new CloudApiError('Authentication succeeded, but no session token was returned.', 500, 'MISSING_TOKEN')
  }
  return token
}

/* -------------------------------------------------------------------------- */
/*  Public API Endpoints                                                      */
/* -------------------------------------------------------------------------- */

export async function getAuthConfig(): Promise<AuthConfig> {
  const data = await requestJson<Record<string, unknown>>('/v1/auth/config')
  const googleId =
    (typeof data.googleWebClientId === 'string' && data.googleWebClientId.trim()) ||
    (typeof data.googleClientId === 'string' && data.googleClientId.trim()) ||
    null

  return {
    emailAuthReady: Boolean(data.emailAuthReady ?? true),
    googleAuthReady: Boolean(data.googleAuthReady ?? Boolean(googleId)),
    googleWebClientId: googleId,
    managedAiReady: Boolean(data.managedAiReady ?? true),
    guestDailyLimit: Number(data.guestDailyLimit ?? 5),
    verifiedDailyLimit: Number(data.verifiedDailyLimit ?? 45),
    defaultModel: typeof data.defaultModel === 'string' ? data.defaultModel : 'Aegis Managed AI',
  }
}

export async function registerWithEmail(input: {
  name: string
  email: string
  password: string
}): Promise<RegisterResponse> {
  const data = await requestJson<Record<string, unknown>>('/v1/auth/register', {
    method: 'POST',
    body: input,
    skipAuthRedirect: true,
  })
  return {
    message:
      typeof data.message === 'string'
        ? data.message
        : 'Verification code sent. Check your inbox for the 6-digit OTP.',
    email: typeof data.email === 'string' ? data.email : input.email,
    requiresVerification: Boolean(data.requiresVerification ?? true),
  }
}

export async function verifyEmailOtp(input: {
  email: string
  code: string
}): Promise<AuthSessionResponse> {
  const data = await requestJson<Record<string, unknown>>('/v1/auth/verify-email', {
    method: 'POST',
    body: input,
    skipAuthRedirect: true,
  })
  return { token: normalizeToken(data), user: normalizeUser(data) }
}

export async function resendOtp(input: {
  email: string
  purpose: 'verify_email' | 'reset_password'
}): Promise<{ message: string }> {
  const data = await requestJson<Record<string, unknown>>('/v1/auth/resend-otp', {
    method: 'POST',
    body: input,
    skipAuthRedirect: true,
  })
  return {
    message: typeof data.message === 'string' ? data.message : 'A fresh 6-digit code has been sent.',
  }
}

export async function loginWithEmail(input: {
  email: string
  password: string
}): Promise<AuthSessionResponse> {
  const data = await requestJson<Record<string, unknown>>('/v1/auth/login', {
    method: 'POST',
    body: input,
    skipAuthRedirect: true,
  })
  return { token: normalizeToken(data), user: normalizeUser(data) }
}

export async function forgotPassword(input: { email: string }): Promise<{ message: string }> {
  const data = await requestJson<Record<string, unknown>>('/v1/auth/forgot-password', {
    method: 'POST',
    body: input,
    skipAuthRedirect: true,
  })
  return {
    message:
      typeof data.message === 'string'
        ? data.message
        : 'If an account matches that email, a 6-digit reset code has been sent.',
  }
}

export async function resetPassword(input: {
  email: string
  code: string
  newPassword: string
}): Promise<{ message: string }> {
  const data = await requestJson<Record<string, unknown>>('/v1/auth/reset-password', {
    method: 'POST',
    body: input,
    skipAuthRedirect: true,
  })
  return {
    message:
      typeof data.message === 'string'
        ? data.message
        : 'Password updated successfully. You can now sign in.',
  }
}

export async function loginWithGoogleCredential(credential: string): Promise<AuthSessionResponse> {
  const data = await requestJson<Record<string, unknown>>('/v1/auth/google/web-signin', {
    method: 'POST',
    body: { credential },
    skipAuthRedirect: true,
  })
  return { token: normalizeToken(data), user: normalizeUser(data) }
}

export async function getAccountMe(token: string): Promise<AccountUser> {
  const data = await requestJson<Record<string, unknown>>('/v1/account/me', { token })
  return normalizeUser(data)
}

export async function getAiQuota(token: string): Promise<AiQuotaResponse> {
  // /v1/ai/quota requires a signed desktop client. The browser reads quota from the account profile.
  const data = await requestJson<Record<string, unknown>>('/v1/account/me', { token })
  const quota =
    data.quota && typeof data.quota === 'object' ? (data.quota as Record<string, unknown>) : data
  const dailyLimit = Number(quota.dailyLimit ?? quota.limit ?? 45)
  const usedToday = Number(quota.usedToday ?? quota.used ?? 0)
  const remainingToday = Number(
    quota.remainingToday ?? quota.remaining ?? Math.max(0, dailyLimit - usedToday)
  )

  return {
    usedToday,
    dailyLimit,
    remainingToday,
    resetsAt: typeof quota.resetsAt === 'string' ? quota.resetsAt : null,
    model: typeof quota.model === 'string' ? quota.model : typeof data.defaultModel === 'string' ? data.defaultModel : null,
    plan: typeof quota.tier === 'string' ? quota.tier : typeof quota.plan === 'string' ? quota.plan : 'verified',
  }
}

function normalizeDevice(entry: unknown): ConnectedDevice {
  const d = (entry ?? {}) as Record<string, unknown>
  const deviceType =
    typeof d.deviceType === 'string'
      ? d.deviceType
      : typeof d.platform === 'string'
        ? d.platform
        : null
  const platformRaw = typeof d.platform === 'string' ? d.platform : deviceType
  const isAndroid = /android|mobile/i.test(String(platformRaw ?? ''))

  return {
    id: String(d.id ?? d.deviceId ?? ''),
    name: String(d.name ?? d.deviceName ?? d.hostname ?? (isAndroid ? 'Android Phone' : 'Windows PC')),
    osVersion:
      typeof d.osVersion === 'string'
        ? d.osVersion
        : typeof d.osInfo === 'string'
          ? d.osInfo
          : typeof d.os === 'string'
            ? d.os
            : null,
    appVersion: typeof d.appVersion === 'string' ? d.appVersion : null,
    lastSeenAt: typeof d.lastSeenAt === 'string' ? d.lastSeenAt : typeof d.updatedAt === 'string' ? d.updatedAt : null,
    platform: platformRaw,
    deviceType,
    isOnline: Boolean(d.isOnline ?? d.online ?? false),
    cloudRemoteEnabled: Boolean(d.cloudRemoteEnabled ?? d.cloudMonitoring ?? false),
    allowRemoteControl: Boolean(d.allowRemoteControl ?? false),
  }
}

function shouldFallbackDevicesEndpoint(err: unknown): boolean {
  return err instanceof CloudApiError && (err.status === 404 || err.status === 405 || err.status === 501)
}

export async function getConnectedDevices(token: string): Promise<ConnectedDevicesResult> {
  try {
    const data = await requestJson<Record<string, unknown>>('/v1/devices', { token })
    const list = Array.isArray(data.devices) ? data.devices : Array.isArray(data) ? data : []
    return {
      devices: list.map(normalizeDevice),
      maxDevices: Number(data.maxDevices ?? 3) || 3,
    }
  } catch (err) {
    if (!shouldFallbackDevicesEndpoint(err)) throw err
    const data = await requestJson<Record<string, unknown>>('/v1/account/devices', { token })
    const list = Array.isArray(data.devices) ? data.devices : Array.isArray(data) ? data : []
    return {
      devices: list.map(normalizeDevice),
      maxDevices: Number(data.maxDevices ?? 3) || 3,
    }
  }
}

export async function removeDevice(token: string, deviceId: string): Promise<void> {
  try {
    await requestJson<Record<string, unknown>>(`/v1/devices/${encodeURIComponent(deviceId)}`, {
      method: 'DELETE',
      token,
    })
  } catch (err) {
    if (!shouldFallbackDevicesEndpoint(err)) throw err
    await requestJson<Record<string, unknown>>(`/v1/account/devices/${encodeURIComponent(deviceId)}`, {
      method: 'DELETE',
      token,
    })
  }
}

export async function getCloudSyncSnapshot(token: string): Promise<CloudSyncSnapshot> {
  // Desktop sync requires attestation. The signed-in browser reads the snapshot from /v1/account/me.
  const data = await requestJson<Record<string, unknown>>('/v1/account/me', { token })
  const sync = data.sync && typeof data.sync === 'object' ? (data.sync as Record<string, unknown>) : {}
  const prefs =
    sync.preferences && typeof sync.preferences === 'object'
      ? (sync.preferences as Record<string, unknown>)
      : {}

  return {
    revision: Number(sync.revision ?? data.syncRevision ?? 0),
    updatedAt: typeof sync.updatedAt === 'string' ? sync.updatedAt : null,
    preferences: prefs,
    raw: data,
  }
}

export async function deleteAccount(token: string): Promise<void> {
  await requestJson<Record<string, unknown>>('/v1/account/me', {
    method: 'DELETE',
    token,
  })
}
