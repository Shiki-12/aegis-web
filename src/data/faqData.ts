import { SITE_CONFIG } from '../config/site'

export type FaqCategory =
  | 'Installation'
  | 'AI & Quotas'
  | 'Privacy & Account'
  | 'Fleet Multi-PC'
  | 'Troubleshooting'

export interface FaqItem {
  id: string
  category: FaqCategory
  question: string
  answer: string
}

export const FAQ_CATEGORIES: Array<'All' | FaqCategory> = [
  'All',
  'Installation',
  'AI & Quotas',
  'Privacy & Account',
  'Fleet Multi-PC',
  'Troubleshooting',
]

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'smartscreen',
    category: 'Installation',
    question: 'Why does Windows Defender SmartScreen appear when installing AegisPC?',
    answer:
      'Independent open-source installers do not always carry an expensive Extended Validation (EV) code-signing certificate yet. When SmartScreen appears, click "More info", verify that you downloaded the installer directly from github.com/shiki-12/aegis-pc/releases or aegispc.web.id/download, check the SHA-256 hash if desired, and click "Run anyway". Once installed, future in-app updates are cryptographically verified with minisign.',
  },
  {
    id: 'google-login-optional',
    category: 'Privacy & Account',
    question: 'Do I have to sign in with Google to use AegisPC?',
    answer:
      'No. AegisPC v1.5.0 is 100% local-first with a Zero Login Wall. System telemetry, grouped Task Manager, Floating Pill HUD, crash diagnostics, rollback history, and local LAN Fleet Hub work without an account. Optional sign-in (via Google or Email + 6-digit OTP) is managed at aegispc.web.id/account and unlocks 45 req/day, preference sync, unified chat, Cloud Remote pairing, and connected device management.',
  },
  {
    id: 'google-scopes',
    category: 'Privacy & Account',
    question: 'What Google account data does AegisPC request if I choose to sign in?',
    answer:
      'AegisPC only requests the minimal OpenID Connect scopes: openid, email, and profile (your user ID, email address, display name, and avatar URL). AegisPC never requests access to Gmail, Google Drive, Google Contacts, Calendar, or any other Google service.',
  },
  {
    id: 'quotas-guest-byok',
    category: 'AI & Quotas',
    question: 'What is the difference between Guest, Verified Account, and Custom API (BYOK)?',
    answer:
      'Guest mode works immediately with 5 requests/day on the Aegis Managed AI Gateway (no login required). A Verified Account (signed in via Google or Email + 6-digit OTP) gives you 45 requests/day plus cloud preference sync and connected device controls at /account. Custom AI Provider (BYOK) offers Unlimited usage with your own API key — encrypted locally via Win32 DPAPI and never uploaded to AegisPC servers.',
  },
  {
    id: 'hitl-safety',
    category: 'AI & Quotas',
    question: 'Can the AI execute commands or kill processes without my permission?',
    answer:
      'No. All Tier-2 actions (clearing caches, terminating processes, toggling startup entries, running validated PowerShell fixes, or winget repairs) are gated behind a strict Rust backend 10-state machine and a single-use UUID approval_token. The AI can only run read-only Tier-1 diagnostic tools on its own; nothing modifies your PC until you review the Action Plan and click Approve & Execute.',
  },
  {
    id: 'privacy-masking',
    category: 'Privacy & Account',
    question: 'Is my Windows username or personal file data sent to the AI model?',
    answer:
      'Before any diagnostic context leaves your machine, AegisPC runs local sanitization that replaces Windows user paths with C:\\Users\\<USER>\\..., redacts secret-like patterns with <REDACTED>, strips Device ID and Product ID from hardware summaries, and blocks sensitive paths such as .ssh, .env, and browser credential stores. Avoid attaching confidential documents to AI chat.',
  },
  {
    id: 'fleet-ports',
    category: 'Fleet Multi-PC',
    question: 'How do I connect computers to the Fleet Multi-PC Hub on my LAN?',
    answer:
      'Install AegisPC on each Windows PC on the same local network. Choose one machine as Host to generate a 6-digit Join Code / PIN, and join from client PCs. Fleet discovery uses UDP port 19431 and encrypted telemetry/control uses TCP port 19430 strictly on your local LAN without passing through AegisPC cloud servers. Ensure your Wi-Fi router does not have AP Isolation / Client Isolation enabled.',
  },
  {
    id: 'fleet-ap-isolation',
    category: 'Fleet Multi-PC',
    question: 'My lab PCs cannot discover each other in Fleet Hub. What should I check?',
    answer:
      'First verify both PCs are on the same subnet and Windows Firewall allows inbound connections on TCP 19430 and UDP 19431 (running AegisPC in Administrator Mode can configure these rules automatically). If you are on public or school Wi-Fi, ask the network admin whether AP Isolation or multicast/broadcast filtering is blocking UDP port 19431.',
  },
  {
    id: 'rollback-undo',
    category: 'Troubleshooting',
    question: 'How do I undo a fix or restore settings after approving an Action Plan?',
    answer:
      'Before executing supported Tier-2 changes, AegisPC creates an automatic snapshot in your local SQLite database (%APPDATA%\\AegisPC\\aegis.db) and, where applicable, a Windows restore marker. Open the Rollback & Audit view inside AegisPC to inspect what changed and trigger a one-click rollback.',
  },
  {
    id: 'admin-vs-standard',
    category: 'Installation',
    question: 'Should I run AegisPC in Standard Mode or Administrator Mode?',
    answer:
      'Standard Mode is enough for everyday telemetry, Task Manager replacement, AI diagnostics, crash log viewing, and non-elevated optimizations. Enable Administrator Mode only when you need full multi-layer thermal sensors, automatic Windows Firewall rule setup for Fleet Hub, system-level startup toggles, or Windows Restore Point creation.',
  },
  {
    id: 'delete-account',
    category: 'Privacy & Account',
    question: 'How do I delete my account and all cloud data permanently?',
    answer:
      `You can sign out and revoke connected devices directly inside AegisPC Settings, and revoke OAuth consent anytime at myaccount.google.com/permissions. To permanently delete your cloud account record and synced preferences, send an email to ${SITE_CONFIG.privacyEmail} from your registered address with the subject "Account Deletion Request". Requests are completed within 14 business days.`,
  },
  {
    id: 'webview2-missing',
    category: 'Troubleshooting',
    question: 'AegisPC fails to launch or mentions WebView2. How do I fix it?',
    answer:
      'AegisPC uses the Microsoft Edge WebView2 Runtime, which ships built into Windows 11 and modern Windows 10 (1903+). If a minimal or debloated Windows image removed WebView2, download the official Evergreen Standalone Installer from Microsoft and re-run AegisPC Setup.',
  },
]
