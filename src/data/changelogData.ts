export type ChangelogTag = 'ADDED' | 'IMPROVED' | 'SECURITY' | 'FIX'

export interface ChangelogRelease {
  version: string
  date: string
  title: string
  url: string
  summary: string
  items: Array<{ tag: ChangelogTag; text: string }>
}

export const FALLBACK_CHANGELOG: ChangelogRelease[] = [
  {
    version: 'v1.5.1',
    date: 'January 2, 2027',
    title: 'Instant E2EE Telemetry Sync & Post-Restart Reliability Hotfix',
    url: 'https://github.com/shiki-12/aegis-pc/releases/tag/v1.5.1',
    summary:
      'Cloud Remote hotfix: the first encrypted telemetry frame arrives immediately, sequence numbers stay monotonic across PC restarts, and Android Overview hydrates in under 1.2s. Cloud minimum client version stays 1.2.0.',
    items: [
      { tag: 'FIX', text: 'Outbound E2EE seq is max(last_seq + 1, unix_ms) and persisted to relay_seq.json, so a PC restart no longer drops packets a still-open phone would reject as seq <= lastSeq.' },
      { tag: 'IMPROVED', text: 'When viewer_state becomes active, the desktop immediately pushes one e2ee_telemetry frame from fast metrics plus the last topApps cache, without waiting for the 2.5s timer.' },
      { tag: 'IMPROVED', text: 'Android Overview hydrates from /v1/relay/status plus /v1/relay/snapshot in under 1.2s on cold start and under 0.5s on resume.' },
      { tag: 'FIX', text: 'HTTP snapshots use an isolated ReplayGuard, separate from the live WebSocket stream, so a cached snapshot cannot poison live telemetry sequence tracking.' },
    ],
  },
  {
    version: 'v1.5.0',
    date: 'January 2, 2027',
    title: 'E2EE Cloud Remote Ecosystem, Mobile Companion & Unified Chat',
    url: 'https://github.com/shiki-12/aegis-pc/releases/tag/v1.5.0',
    summary:
      'Major ecosystem release: Windows Desktop, Android companion, and Zero-Knowledge Cloud Remote ship together. Cloud minimum client version stays 1.2.0.',
    items: [
      { tag: 'ADDED', text: 'Zero-Knowledge E2EE Cloud Remote with X25519 + HKDF-SHA256 + AES-256-GCM, XXXX-XXXX pairing plus QR, and automatic Standby Mode.' },
      { tag: 'ADDED', text: 'AegisPC Mobile companion APK with Floating Glass Pill, Quick Scan, Sync-Aware AI Chat, in-chat HITL, and circular home-screen widgets.' },
      { tag: 'SECURITY', text: 'Unified cloud-synced chat history encrypted at rest with AES-256-GCM, plus a max of 3 active devices per account. Guest Mode stays local.' },
      { tag: 'IMPROVED', text: 'Performance presets remain Ultra Light, Balanced (default), and Full Visual, with WebView2 Tray Sleep and Reset to Light Default.' },
    ],
  },
  {
    version: 'v1.0.0',
    date: 'December 30, 2026',
    title: 'General Availability — Multimodal AI, AST Harness & Cloud Portal',
    url: 'https://github.com/shiki-12/aegis-pc/releases/tag/v1.0.0',
    summary:
      'First stable General Availability release combining Apple-Glass System Monitor, Multimodal AI Chat, 2-layer PowerShell AST diagnostics, optional Verified Cloud Accounts, and dual NSIS + MSI Windows installers.',
    items: [
      { tag: 'ADDED', text: 'Aegis Multimodal AI Chat with Ctrl+V screenshots, no-ffmpeg local video keyframes, and .pdf/.docx/.xlsx/.md/.log extraction.' },
      { tag: 'SECURITY', text: '2-layer Safe PowerShell AST Agent Harness (Rust static pre-guard + native Parser::ParseInput AST allowlist).' },
      { tag: 'ADDED', text: 'Zero Login Wall with optional Cloud Account (Google or Email + 6-digit OTP) unlocking 45 req/day and device sync.' },
      { tag: 'ADDED', text: 'Dual Windows release artifacts: NSIS Setup (x64-setup.exe with signed auto-update) and Enterprise/Lab MSI installer.' },
      { tag: 'IMPROVED', text: 'Apple-Glass System Monitor with grouped Task Manager, Network Hogs, Startup & Services, Thermal & Power, and Fastfetch About specs.' },
    ],
  },
  {
    version: 'v0.9.x',
    date: 'December 28, 2026',
    title: 'Pre-Release Hardening — Fleet Monitor & Auth Infrastructure',
    url: 'https://github.com/shiki-12/aegis-pc/releases',
    summary:
      'Final release candidates stabilizing LAN Fleet Multi-PC discovery, Remote Phone Monitor, Win32 DPAPI storage, and signed updater checks.',
    items: [
      { tag: 'ADDED', text: 'Fleet Hub Multi-PC LAN discovery over UDP 19431 beacon and TCP 19430 telemetry with 6-digit PIN handshake.' },
      { tag: 'SECURITY', text: 'Protected process denylist enforced on remote End Task with mandatory client toast notification.' },
      { tag: 'SECURITY', text: 'Win32 DPAPI local token encryption and cryptographic minisign verification for in-app updates.' },
      { tag: 'FIX', text: 'Eliminated idle WebView2 GPU wakeups to keep system tray memory footprint under 25 MB.' },
    ],
  },
]
