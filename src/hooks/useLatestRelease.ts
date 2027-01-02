import { useEffect, useState } from 'react'
import { SITE_CONFIG } from '../config/site'

export interface ReleaseInfo {
  version: string
  downloadUrl: string
  releasePageUrl: string
  publishedAt: string | null
  assetName: string | null
  assetSizeMb: string | null
  msiDownloadUrl: string
  msiAssetName: string | null
  msiSizeMb: string | null
  apkArmDownloadUrl: string
  apkArmAssetName: string | null
  apkArmSizeMb: string | null
  apkUniversalDownloadUrl: string
  apkUniversalAssetName: string | null
  apkUniversalSizeMb: string | null
  checksumUrl: string
  source: 'live' | 'cache' | 'fallback'
}

const API_URL = 'https://api.github.com/repos/Shiki-12/Aegis-pc/releases/latest'
const CACHE_KEY = 'aegispc_latest_release_v4'
const CACHE_TTL_MS = 1000 * 60 * 30
const FALLBACK_VERSION = 'v1.5.1'
const FALLBACK_TAG = 'v1.5.1'

function assetUrl(name: string) {
  return `${SITE_CONFIG.repoUrl}/releases/download/${FALLBACK_TAG}/${name}`
}

function formatMb(bytes: number) {
  return `${(bytes / (1024 * 1024)).toFixed(bytes >= 20 * 1024 * 1024 ? 1 : 2)} MB`
}

export const FALLBACK_RELEASE: ReleaseInfo = {
  version: FALLBACK_VERSION,
  downloadUrl: assetUrl('AegisPC_1.5.1_x64-setup.exe'),
  releasePageUrl: `${SITE_CONFIG.repoUrl}/releases/tag/${FALLBACK_TAG}`,
  publishedAt: '2027-01-02T06:27:07Z',
  assetName: 'AegisPC_1.5.1_x64-setup.exe',
  assetSizeMb: '5.75 MB',
  msiDownloadUrl: assetUrl('AegisPC_1.5.1_x64_en-US.msi'),
  msiAssetName: 'AegisPC_1.5.1_x64_en-US.msi',
  msiSizeMb: '7.27 MB',
  apkArmDownloadUrl: assetUrl('AegisPC_Mobile_1.5.1_arm64-v8a.apk'),
  apkArmAssetName: 'AegisPC_Mobile_1.5.1_arm64-v8a.apk',
  apkArmSizeMb: '35.3 MB',
  apkUniversalDownloadUrl: assetUrl('AegisPC_Mobile_1.5.1_universal.apk'),
  apkUniversalAssetName: 'AegisPC_Mobile_1.5.1_universal.apk',
  apkUniversalSizeMb: '79.1 MB',
  checksumUrl: assetUrl('SHA256SUMS.txt'),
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
  const [release, setRelease] = useState<ReleaseInfo>(FALLBACK_RELEASE)

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(CACHE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as { timestamp: number; data: ReleaseInfo }
        if (Date.now() - parsed.timestamp < CACHE_TTL_MS && parsed.data?.version) {
          setRelease({ ...FALLBACK_RELEASE, ...parsed.data, source: 'cache' })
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
          assets.find((a) => a.name.toLowerCase().endsWith('.exe') && !a.name.toLowerCase().endsWith('.sig'))

        const msiAsset = assets.find((a) => a.name.toLowerCase().endsWith('.msi'))
        const apkArmAsset = assets.find((a) => /arm64-v8a\.apk$/i.test(a.name))
        const apkUniversalAsset = assets.find((a) => /universal\.apk$/i.test(a.name))
        const checksumAsset = assets.find((a) => /sha256sums\.txt$/i.test(a.name) || /sha256|checksum/i.test(a.name))

        const next: ReleaseInfo = {
          version,
          downloadUrl: exeAsset?.browser_download_url || FALLBACK_RELEASE.downloadUrl,
          releasePageUrl: data.html_url || FALLBACK_RELEASE.releasePageUrl,
          publishedAt: data.published_at || FALLBACK_RELEASE.publishedAt,
          assetName: exeAsset?.name || FALLBACK_RELEASE.assetName,
          assetSizeMb: exeAsset ? formatMb(exeAsset.size) : FALLBACK_RELEASE.assetSizeMb,
          msiDownloadUrl: msiAsset?.browser_download_url || FALLBACK_RELEASE.msiDownloadUrl,
          msiAssetName: msiAsset?.name || FALLBACK_RELEASE.msiAssetName,
          msiSizeMb: msiAsset ? formatMb(msiAsset.size) : FALLBACK_RELEASE.msiSizeMb,
          apkArmDownloadUrl: apkArmAsset?.browser_download_url || FALLBACK_RELEASE.apkArmDownloadUrl,
          apkArmAssetName: apkArmAsset?.name || FALLBACK_RELEASE.apkArmAssetName,
          apkArmSizeMb: apkArmAsset ? formatMb(apkArmAsset.size) : FALLBACK_RELEASE.apkArmSizeMb,
          apkUniversalDownloadUrl:
            apkUniversalAsset?.browser_download_url || FALLBACK_RELEASE.apkUniversalDownloadUrl,
          apkUniversalAssetName: apkUniversalAsset?.name || FALLBACK_RELEASE.apkUniversalAssetName,
          apkUniversalSizeMb: apkUniversalAsset ? formatMb(apkUniversalAsset.size) : FALLBACK_RELEASE.apkUniversalSizeMb,
          checksumUrl: checksumAsset?.browser_download_url || FALLBACK_RELEASE.checksumUrl,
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
        // Stay on graceful v1.5.1 fallback silently
      })

    return () => controller.abort()
  }, [])

  return release
}
