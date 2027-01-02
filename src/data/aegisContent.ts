export type ModulePreviewId =
  | 'glass-shell'
  | 'task-manager'
  | 'floating-pill'
  | 'hitl-gate'
  | 'remote-monitor'
  | 'android-companion'
  | 'cloud-e2ee'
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
  { label: 'Overview', index: '01', href: '/' },
  { label: 'Download', index: '02', href: '/download' },
  { label: 'Security', index: '03', href: '/security' },
  { label: 'Changelog', index: '04', href: '/changelog' },
  { label: 'Support', index: '05', href: '/support' },
]

export const CORE_MODULES: CoreModuleItem[] = [
  {
    index: '01',
    id: 'glass-shell',
    title: 'Apple-Glass Monitor & Specs',
    category: 'UI Engine',
    tech: 'Win32 DWM Mica & Fastfetch Specs',
    year: '2026',
    summary: 'Dark smoked-glass desktop surface with About Computer Fastfetch hardware specs and zero GPU bloat.',
  },
  {
    index: '02',
    id: 'task-manager',
    title: 'Grouped Task Manager & Telemetry',
    category: 'Telemetry',
    tech: 'Processes, Network Hogs & Thermal',
    year: '2026',
    summary: 'Live grouped process telemetry, Startup & Services manager, Network Hogs, and 5-layer thermal sensors.',
  },
  {
    index: '03',
    id: 'floating-pill',
    title: 'Aegis Floating Pill HUD',
    category: 'HUD',
    tech: 'Dynamic Island Notch & Focus Boost',
    year: '2026',
    summary: 'Always-on-top status notch with instant RAM trim, thermal pulse, and Focus Boost toggle.',
  },
  {
    index: '04',
    id: 'hitl-gate',
    title: 'Multimodal AI & PowerShell AST',
    category: 'AI Safety',
    tech: 'Ctrl+V, Docs, Video & 10-State HITL',
    year: '2026',
    summary: 'Send screenshots, local video keyframes, and .pdf/.docx/.xlsx logs with 2-layer AST guard & auto-rollback.',
  },
  {
    index: '05',
    id: 'remote-monitor',
    title: 'Remote Phone Monitor',
    category: 'Mobility',
    tech: 'Local LAN & Cloudflare Tunnel',
    year: '2026',
    summary: 'Monitor thermals, crashes, and health score straight from your phone on LAN or tunneled securely.',
  },
  {
    index: '06',
    id: 'fleet-hub',
    title: 'Fleet Hub (Multi-PC LAN)',
    category: 'Admin',
    tech: 'TCP 19430 / UDP 19431 & End Task',
    year: '2026',
    summary: 'Discover and manage studio/lab Windows rigs in real time with 6-digit PIN and protected denylist.',
  },
  {
    index: '07',
    id: 'installer',
    title: 'Zero Login Wall + Cloud Sync',
    category: 'Release',
    tech: 'NSIS/MSI, DPAPI & Optional Account',
    year: '2026',
    summary: 'Guest (5/day), Verified Account via Google or Email OTP (45/day), and BYOK (Unlimited) with signed updates.',
  },
]

export const FEATURED_SCENARIOS: FeaturedScenario[] = [
  {
    counter: '01/03',
    category: 'Crash & AST Guard',
    year: '2026',
    title: '0xc0000005 & Forensic Diagnosis',
    logline:
      'Attach a screenshot via Ctrl+V or error log; our 2-layer PowerShell AST harness investigates safely and drafts a reversible Action Plan.',
    visualId: 'crash-recovery',
    specs: [
      { key: 'Input', value: 'Event ID 1000 + Ctrl+V / .log / .pdf' },
      { key: 'AST Guard', value: 'Rust Static + Parser::ParseInput' },
      { key: 'HITL Gate', value: '10-State UUID approval_token' },
      { key: 'Verify', value: 'Auto-Snapshot + Before/After Diff' },
    ],
  },
  {
    counter: '02/03',
    category: 'Performance',
    year: '2026',
    title: 'RAM Bottleneck > 85% & Focus Boost',
    logline:
      'Catches sustained memory pressure before Windows stalls, then trims idle working sets and pauses startup bloat with one confirmed click.',
    visualId: 'ram-bottleneck',
    specs: [
      { key: 'Trigger', value: 'Daemon 30s Sustained Threshold' },
      { key: 'Telemetry', value: 'Grouped Processes & Network Hogs' },
      { key: 'Tier-2 Action', value: 'Safe Working-Set Trim & Startup Toggle' },
      { key: 'Result', value: 'Instant RAM Reclaimed + Audit Log' },
    ],
  },
  {
    counter: '03/03',
    category: 'Multi-PC LAN',
    year: '2026',
    title: '12-PC Lab & Studio Fleet Hub',
    logline:
      'Zero-config local monitoring for labs and creative studios over TCP 19430 / UDP 19431 with mutual role lock and client toast notices.',
    visualId: 'fleet-lan',
    specs: [
      { key: 'Discovery', value: 'UDP 19431 Beacon + 6-Digit PIN' },
      { key: 'Transport', value: 'TCP 19430 LAN-Only Telemetry' },
      { key: 'Control', value: 'Remote End Task + Client Toast Notice' },
      { key: 'Safety', value: 'Protected Process Denylist Enforced' },
    ],
  },
]

export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    index: '01',
    title: 'Multimodal AI Diagnostics',
    copy: 'Paste screenshots with Ctrl+V, sample video keyframes locally without ffmpeg, and extract .pdf, .docx, .xlsx, .md, and .log files directly on your PC.',
    tags: ['Ctrl+V Screenshots', 'No-ffmpeg Keyframes', 'Local Doc Extraction', 'Path Privacy Masking'],
  },
  {
    index: '02',
    title: 'Safe PowerShell AST Harness',
    copy: 'A 2-layer Rust static guard and native PowerShell Parser::ParseInput AST allowlist inspect processes, ports, and services without risking destructive scripts.',
    tags: ['Rust Static Guard', 'Parser::ParseInput AST', 'Tier-1 Read-Only', 'Secret Path Guard'],
  },
  {
    index: '03',
    title: '10-State HITL & Auto-Rollback',
    copy: 'AegisPC never silently edits Windows. Every mutation demands a single-use UUID approval_token, respects critical process denylists, and verifies Before vs After.',
    tags: ['10-State Machine', 'UUID approval_token', 'Protected Denylist', 'Before/After Verify'],
  },
  {
    index: '04',
    title: 'Zero Login Wall + Optional Cloud',
    copy: 'Run 100% locally as a Guest (5 req/day), sign in via Google or Email 6-digit OTP (45 req/day + sync), or bring your own API key (Unlimited) encrypted via DPAPI.',
    tags: ['Guest 5 req/day', 'Verified 45 req/day', 'BYOK Unlimited', 'Win32 DPAPI + Signed'],
  },
]

export const MARQUEE_ROW_1: MarqueeToken[] = [
  { label: 'RUST', style: 'bold' },
  { label: 'TAURI V2', style: 'serif' },
  { label: 'REACT 19', style: 'light' },
  { label: 'TYPESCRIPT', style: 'bold' },
  { label: 'SQLITE WAL', style: 'serif' },
  { label: 'WIN32 DWM', style: 'light' },
  { label: 'POWERSHELL AST', style: 'bold' },
  { label: 'TOKIO', style: 'serif' },
]

export const MARQUEE_ROW_2: MarqueeToken[] = [
  { label: 'MINISIGN', style: 'light' },
  { label: 'TAILWIND V4', style: 'bold' },
  { label: 'NSIS & MSI', style: 'serif' },
  { label: 'WIN32 DPAPI', style: 'light' },
  { label: 'HITL GATE', style: 'bold' },
  { label: 'LOCAL PRIVACY', style: 'serif' },
  { label: 'V1.5.0', style: 'light' },
]

export const DEVLOG_ENTRIES: DevlogEntry[] = [
  {
    date: 'January 2, 2027',
    category: 'Release',
    title: 'AegisPC v1.5.0: Windows + Android + E2EE Cloud Remote',
    excerpt:
      'The ecosystem release ships the Android companion, Zero-Knowledge Cloud Remote, unified encrypted chat, max-3 device slots, and 3-tier performance presets.',
    visualId: 'devlog-installer',
  },
  {
    date: 'December 28, 2026',
    category: 'Fleet',
    title: 'Zero-config LAN Fleet Hub over TCP 19430 / UDP 19431',
    excerpt:
      'UDP broadcast beacons paired with 6-digit PIN handshakes let lab admins monitor 12+ Windows machines without a cloud broker.',
    visualId: 'devlog-fleet',
  },
  {
    date: 'December 24, 2026',
    category: 'Safety',
    title: 'Hardening autonomous inspection with 2-layer PowerShell AST',
    excerpt:
      'Combining Rust static analysis with native Parser::ParseInput AST allowlists guarantees read-only forensic safety before HITL approval.',
    visualId: 'devlog-core',
  },
]
