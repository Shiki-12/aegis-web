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
    version: 'v0.7.0',
    date: 'December 28, 2026',
    title: 'Fleet Monitor (Multi-PC LAN Hub)',
    url: 'https://github.com/shiki-12/aegis-pc/releases/tag/v0.7.0',
    summary:
      'Zero-config LAN monitoring for labs and studios with mutual role lock, watchlist alerts, and client-transparent remote actions.',
    items: [
      { tag: 'ADDED', text: 'UDP LAN beacon discovery (port 19431) paired with 6-digit PIN handshake over TCP 19430.' },
      { tag: 'ADDED', text: 'Watchlist flagging for sustained bandwidth hogs and background game processes.' },
      { tag: 'SECURITY', text: 'Protected process denylist enforced on remote End Task with mandatory client toast notice.' },
      { tag: 'IMPROVED', text: 'Automatic Windows Firewall configuration helper when running in Administrator Mode.' },
    ],
  },
  {
    version: 'v0.5.0',
    date: 'December 24, 2026',
    title: 'Dark Aurora NSIS Installer & Signed Auto-Updater',
    url: 'https://github.com/shiki-12/aegis-pc/releases',
    summary:
      'Custom dark-mode installation wizard, data-retention uninstaller choices, and minisign-verified in-app updates.',
    items: [
      { tag: 'ADDED', text: 'Branded Dark Aurora NSIS installer and interactive uninstall retention dialog.' },
      { tag: 'SECURITY', text: 'Cryptographic minisign signature verification integrated via tauri-plugin-updater.' },
      { tag: 'IMPROVED', text: 'Reduced cold-start memory footprint and tray restore latency.' },
    ],
  },
  {
    version: 'v0.3.0',
    date: 'December 20, 2026',
    title: 'HITL 10-State Engine & AST PowerShell Guard',
    url: 'https://github.com/shiki-12/aegis-pc/releases',
    summary:
      'Core autonomous diagnostic loop hardened with single-use approval tokens, 2-layer AST validation, and local SQLite WAL rollback snapshots.',
    items: [
      { tag: 'SECURITY', text: 'Enforced 10-state HITL machine requiring single-use UUID approval_token before Tier-2 execution.' },
      { tag: 'SECURITY', text: '2-layer Rust + Native PowerShell Parser::ParseInput AST allowlist for Tier-1 read-only commands.' },
      { tag: 'ADDED', text: 'Path privacy masking (<USER>) and secret redaction (<REDACTED>) prior to AI gateway requests.' },
      { tag: 'FIX', text: 'Throttled WebView2 chart repaints while minimized to tray to keep idle RAM under 25 MB.' },
    ],
  },
]
