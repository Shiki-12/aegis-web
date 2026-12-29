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
