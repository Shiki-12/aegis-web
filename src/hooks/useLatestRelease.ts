import { useEffect, useState } from 'react'
import { SITE_CONFIG } from '../config/site'

export interface ReleaseInfo {
  version: string
  downloadUrl: string
  releasePageUrl: string
  publishedAt: string | null
  assetName: string | null
  assetSizeMb: string | null
  source: 'live' | 'cache' | 'fallback'
}

const API_URL = 'https://api.github.com/repos/shiki-12/aegis-pc/releases/latest'
const CACHE_KEY = 'aegispc_latest_release_v1'
const CACHE_TTL_MS = 1000 * 60 * 30 // 30 minutes

const FALLBACK_RELEASE: ReleaseInfo = {
  version: 'v0.7.0',
  downloadUrl: SITE_CONFIG.releasesUrl,
  releasePageUrl: SITE_CONFIG.releasesUrl,
  publishedAt: '2026-12-28T00:00:00Z',
  assetName: 'AegisPC-Setup-x64.exe',
  assetSizeMb: null,
  source: 'fallback',
}

interface GitHubAsset {
  name: string
  browser_download_url: string
  size: number
}

interface GitHubReleaseResponse {
  tag_name?: string
  html_url?: string
  published_at?: string
  assets?: GitHubAsset[]
}

export function useLatestRelease(): ReleaseInfo {
  const [release, setRelease] = useState<ReleaseInfo>(() => {
    if (typeof window === 'undefined') return FALLBACK_RELEASE
    try {
      const raw = window.sessionStorage.getItem(CACHE_KEY)
      if (!raw) return FALLBACK_RELEASE
      const parsed = JSON.parse(raw) as { timestamp: number; data: ReleaseInfo }
      if (Date.now() - parsed.timestamp < CACHE_TTL_MS && parsed.data?.version) {
        return { ...parsed.data, source: 'cache' }
      }
    } catch {
      // Ignore storage failures
    }
    return FALLBACK_RELEASE
  })

  useEffect(() => {
    if (release.source === 'cache' || release.source === 'live') {
      return
    }

    const controller = new AbortController()

    fetch(API_URL, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`GitHub API ${res.status}`)
        return res.json() as Promise<GitHubReleaseResponse>
      })
      .then((data) => {
        const version = data.tag_name?.trim() || FALLBACK_RELEASE.version
        const assets = Array.isArray(data.assets) ? data.assets : []
        const exeAsset =
          assets.find((a) => a.name.toLowerCase().endsWith('.exe') && /setup|installer/i.test(a.name)) ||
          assets.find((a) => a.name.toLowerCase().endsWith('.exe'))

        const next: ReleaseInfo = {
          version,
          downloadUrl: exeAsset?.browser_download_url || data.html_url || FALLBACK_RELEASE.downloadUrl,
          releasePageUrl: data.html_url || FALLBACK_RELEASE.releasePageUrl,
          publishedAt: data.published_at || null,
          assetName: exeAsset?.name || FALLBACK_RELEASE.assetName,
          assetSizeMb: exeAsset ? `${(exeAsset.size / (1024 * 1024)).toFixed(1)} MB` : null,
          source: 'live',
        }

        setRelease(next)
        try {
          window.sessionStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), data: next }))
        } catch {
          // Ignore storage quota errors
        }
      })
      .catch(() => {
        // Stay on graceful fallback silently
      })

    return () => controller.abort()
  }, [release.source])

  return release
}
