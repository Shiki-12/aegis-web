export type ModulePreviewId =
  | 'glass-shell'
  | 'task-manager'
  | 'floating-pill'
  | 'hitl-gate'
  | 'remote-monitor'
  | 'fleet-hub'
  | 'installer'

export interface CoreModuleItem {
  index: string
  id: ModulePreviewId
  title: string
  category: string
  tech: string
  year: string
  summary: string
}

export interface FeaturedScenario {
  counter: string
  category: string
  year: string
  title: string
  logline: string
  visualId: 'crash-recovery' | 'ram-bottleneck' | 'fleet-lan'
  specs: Array<{ key: string; value: string }>
}

export interface CapabilityPillar {
  index: string
  title: string
  copy: string
  tags: string[]
}

export interface DevlogEntry {
  date: string
  category: string
  title: string
  excerpt: string
  visualId: 'devlog-fleet' | 'devlog-installer' | 'devlog-core'
}

export interface MarqueeToken {
  label: string
  style: 'bold' | 'serif' | 'light'
}

export const GITHUB_REPO_URL = 'https://github.com/shiki-12/aegis-pc'
export const GITHUB_RELEASES_URL = 'https://github.com/shiki-12/aegis-pc/releases/latest'

export const NAV_LINKS = [
  { label: 'Architecture', index: '01', href: '#architecture' },
  { label: 'Modules', index: '02', href: '#modules' },
  { label: 'Scenarios', index: '03', href: '#scenarios' },
  { label: 'Safety', index: '04', href: '#safety' },
  { label: 'Devlog', index: '05', href: '#devlog' },
]

export const CORE_MODULES: CoreModuleItem[] = [
  {
    index: '01',
    id: 'glass-shell',
    title: 'Native Glass Shell',
    category: 'UI Engine',
    tech: 'Win32 DWM Acrylic/Mica',
    year: '2026',
    summary: 'Dark smoked-glass desktop surface tuned for crisp contrast and zero GPU bloat.',
  },
  {
    index: '02',
    id: 'task-manager',
    title: 'Task Manager Replacement',
    category: 'Telemetry',
    tech: 'CPU/RAM/Network/5-Layer Thermal',
    year: '2026',
    summary: 'Live process telemetry with per-app memory, socket throughput, and multi-layer thermal sensors.',
  },
  {
    index: '03',
    id: 'floating-pill',
    title: 'Aegis Floating Pill',
    category: 'HUD',
    tech: 'Dynamic Island Notch & Focus Boost',
    year: '2026',
    summary: 'Minimalist always-on-top status notch with instant RAM trim and Focus Boost toggle.',
  },
  {
    index: '04',
    id: 'hitl-gate',
    title: 'HITL Action Plan & Rollback',
    category: 'Safety',
    tech: 'Approval Gate & SQLite Snapshots',
    year: '2026',
    summary: 'Every system change requires explicit user approval and saves an instant rollback snapshot.',
  },
  {
    index: '05',
    id: 'remote-monitor',
    title: 'Remote Phone Monitor',
    category: 'Mobility',
    tech: 'Local LAN & Cloudflare Tunnel',
    year: '2026',
    summary: 'Monitor thermals, crashes, and health score straight from your phone on LAN or tunneled.',
  },
  {
    index: '06',
    id: 'fleet-hub',
    title: 'Fleet Multi-PC Hub',
    category: 'Admin',
    tech: '12-PC Discovery, Watchlist & End Task',
    year: '2026',
    summary: 'Discover and monitor studio/lab Windows rigs in real time with protected denylist safety.',
  },
  {
    index: '07',
    id: 'installer',
    title: 'Branded Installer & Updater',
    category: 'Release',
    tech: 'Dark Aurora NSIS & Signed Updates',
    year: '2026',
    summary: 'Custom Dark Aurora NSIS wizard, interactive uninstaller, and signed GitHub auto-updates.',
  },
]

export const FEATURED_SCENARIOS: FeaturedScenario[] = [
  {
    counter: '01/03',
    category: 'Crash Recovery',
    year: '2026',
    title: 'App Crash 0xc0000005 Diagnosis',
    logline:
      'Turns cryptic Windows access-violation dumps into a plain-language root cause and a reversible fix plan.',
    visualId: 'crash-recovery',
    specs: [
      { key: 'Trigger', value: 'Event ID 1000 / 1001 / 1002' },
      { key: 'Tier-1 Tool', value: 'read_crash_logs + check_drivers' },
      { key: 'HITL Gate', value: 'Explicit Approval Token' },
      { key: 'Rollback', value: 'Restore Point + Audit Log' },
    ],
  },
  {
    counter: '02/03',
    category: 'Performance',
    year: '2026',
    title: 'RAM Bottleneck > 85% & Focus Boost',
    logline:
      'Catches sustained memory pressure before Windows stalls, then trims idle working sets with one confirmed click.',
    visualId: 'ram-bottleneck',
    specs: [
      { key: 'Trigger', value: 'Daemon 30s Sustained Threshold' },
      { key: 'Tier-1 Tool', value: 'list_top_processes' },
      { key: 'Tier-2 Action', value: 'Safe Working-Set Trim & Startup Toggle' },
      { key: 'Result', value: 'Instant RAM Reclaimed' },
    ],
  },
  {
    counter: '03/03',
    category: 'Multi-PC LAN',
    year: '2026',
    title: '12-PC Lab & Studio Fleet Hub',
    logline:
      'Zero-config local monitoring for labs and creative studios with mutual role lock and client-transparent actions.',
    visualId: 'fleet-lan',
    specs: [
      { key: 'Discovery', value: 'UDP LAN Beacon + 6-Digit PIN' },
      { key: 'Watchlist', value: 'Game & Bandwidth Hog Flagging' },
      { key: 'Control', value: 'Remote End Task + Client Toast Notice' },
      { key: 'Safety', value: 'Protected Denylist Enforced' },
    ],
  },
]

export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    index: '01',
    title: 'Sense & Telemetry',
    copy: 'A lightweight Rust background daemon watches Windows Event Viewer, sensors, and sockets every five seconds without stealing frames from your work.',
    tags: ['5s Background Loop', 'Event Viewer', '5-Layer Thermal', 'Win32 IP Helper'],
  },
  {
    index: '02',
    title: 'Autonomous Investigation',
    copy: 'Before asking for permission, read-only Tier-1 tools gather logs, strip personal file paths, and synthesize a clear diagnosis anyone can read.',
    tags: ['Tier-1 Read-Only', 'Path Privacy Masking', 'Plain-Language Synthesis', 'Action Plans'],
  },
  {
    index: '03',
    title: 'Human-in-the-Loop Gate',
    copy: 'AegisPC never silently edits your OS. Every mutation carries a risk badge, respects a hard-coded critical process denylist, and rolls back cleanly.',
    tags: ['Zero Silent Mutation', 'Risk Badges', 'Protected Denylist', 'One-Click Rollback'],
  },
  {
    index: '04',
    title: 'Zero-Bloat Native Core',
    copy: 'Engineered in Rust + Tauri v2 with local SQLite WAL persistence, graceful standard-user fallback, and signed automatic updates.',
    tags: ['Rust + Tauri v2', 'Local SQLite WAL', 'Admin + Fallback', 'Auto-Updater'],
  },
]

export const MARQUEE_ROW_1: MarqueeToken[] = [
  { label: 'RUST', style: 'bold' },
  { label: 'TAURI V2', style: 'serif' },
  { label: 'REACT 19', style: 'light' },
  { label: 'TYPESCRIPT', style: 'bold' },
  { label: 'SQLITE WAL', style: 'serif' },
  { label: 'WIN32 DWM', style: 'light' },
  { label: 'AXUM', style: 'bold' },
  { label: 'TOKIO', style: 'serif' },
]

export const MARQUEE_ROW_2: MarqueeToken[] = [
  { label: 'SYSINFO', style: 'light' },
  { label: 'TAILWIND V4', style: 'bold' },
  { label: 'NSIS INSTALLER', style: 'serif' },
  { label: 'WINGET', style: 'light' },
  { label: 'HITL GATE', style: 'bold' },
  { label: 'LOCAL PRIVACY', style: 'serif' },
  { label: 'OPEN SOURCE', style: 'light' },
]

export const DEVLOG_ENTRIES: DevlogEntry[] = [
  {
    date: 'December 28, 2026',
    category: 'Fleet',
    title: 'Zero-config 12-PC LAN discovery with mutual role lock',
    excerpt:
      'UDP broadcast beacons paired with 6-digit PIN handshakes let lab admins monitor 12+ Windows machines without spinning up a cloud broker.',
    visualId: 'devlog-fleet',
  },
  {
    date: 'December 24, 2026',
    category: 'Release',
    title: 'Building v0.3.0: Dark Aurora NSIS installer & interactive uninstaller',
    excerpt:
      'Replacing the default gray Windows installer wizard with a custom Dark Aurora NSIS experience and clean data-retention uninstall prompts.',
    visualId: 'devlog-installer',
  },
  {
    date: 'December 20, 2026',
    category: 'Core',
    title: 'Replacing Task Manager without burning WebView2 GPU',
    excerpt:
      'Throttling chart repaints while the tray window is hidden keeps AegisPC idle footprint under 25 MB RAM with near-zero GPU wakeups.',
    visualId: 'devlog-core',
  },
]
