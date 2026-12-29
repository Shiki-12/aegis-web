import { useEffect, useState } from 'react'
import { SITE_CONFIG } from '../config/site'

export interface ReleaseInfo {
  version: string
  downloadUrl: string
  releasePageUrl: string
  publishedAt: string | null
  assetName: string | null
  assetSizeMb: string | null
  msiDownloadUrl: string | null
  msiAssetName: string | null
  msiSizeMb: string | null
  checksumUrl: string | null
  source: 'live' | 'cache' | 'fallback'
}

const API_URL = 'https://api.github.com/repos/shiki-12/aegis-pc/releases/latest'
const CACHE_KEY = 'aegispc_latest_release_v2'
const CACHE_TTL_MS = 1000 * 60 * 30 // 30 minutes

const FALLBACK_RELEASE: ReleaseInfo = {
  version: 'v1.0.0',
  downloadUrl: `${SITE_CONFIG.repoUrl}/releases/download/v1.0.0/AegisPC_1.0.0_x64-setup.exe`,
  releasePageUrl: `${SITE_CONFIG.repoUrl}/releases/tag/v1.0.0`,
  publishedAt: '2026-12-30T00:00:00Z',
  assetName: 'AegisPC_1.0.0_x64-setup.exe',
  assetSizeMb: null,
  msiDownloadUrl: `${SITE_CONFIG.repoUrl}/releases/download/v1.0.0/AegisPC_1.0.0_x64_en-US.msi`,
  msiAssetName: 'AegisPC_1.0.0_x64_en-US.msi',
  msiSizeMb: null,
  checksumUrl: `${SITE_CONFIG.repoUrl}/releases/download/v1.0.0/SHA256SUMS.txt`,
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
  // Always initialize identically on SSR and first client hydration to avoid React error #418
  const [release, setRelease] = useState<ReleaseInfo>(FALLBACK_RELEASE)

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(CACHE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as { timestamp: number; data: ReleaseInfo }
        if (Date.now() - parsed.timestamp < CACHE_TTL_MS && parsed.data?.version) {
          setRelease({ ...parsed.data, source: 'cache' })
          return
        }
      }
    } catch {
      // Ignore storage failures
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
          assets.find((a) => /x64-setup\.exe$/i.test(a.name)) ||
          assets.find((a) => a.name.toLowerCase().endsWith('.exe') && /setup|installer/i.test(a.name)) ||
          assets.find((a) => a.name.toLowerCase().endsWith('.exe'))

        const msiAsset = assets.find((a) => a.name.toLowerCase().endsWith('.msi'))
        const checksumAsset = assets.find((a) => /sha256|checksum/i.test(a.name))

        const next: ReleaseInfo = {
          version,
          downloadUrl: exeAsset?.browser_download_url || data.html_url || FALLBACK_RELEASE.downloadUrl,
          releasePageUrl: data.html_url || FALLBACK_RELEASE.releasePageUrl,
          publishedAt: data.published_at || null,
          assetName: exeAsset?.name || FALLBACK_RELEASE.assetName,
          assetSizeMb: exeAsset ? `${(exeAsset.size / (1024 * 1024)).toFixed(1)} MB` : null,
          msiDownloadUrl: msiAsset?.browser_download_url || null,
          msiAssetName: msiAsset?.name || null,
          msiSizeMb: msiAsset ? `${(msiAsset.size / (1024 * 1024)).toFixed(1)} MB` : null,
          checksumUrl: checksumAsset?.browser_download_url || null,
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
        // Stay on graceful v1.0.0 fallback silently
      })

    return () => controller.abort()
  }, [])

  return release
}
