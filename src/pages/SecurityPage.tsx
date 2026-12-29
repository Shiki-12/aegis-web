import { ShieldCheck, Lock, Terminal, RotateCcw, KeyRound, Mail } from 'lucide-react'
import { DocLayout, DocSection, type DocTocItem } from '../components/DocLayout'
import { SITE_CONFIG } from '../config/site'

const TOC: DocTocItem[] = [
  { id: 'hitl-engine', index: '01', title: 'HITL State Machine' },
  { id: 'powershell-ast', index: '02', title: '2-Layer AST Harness' },
  { id: 'denylist-rollback', index: '03', title: 'Denylist & Rollback' },
  { id: 'credentials-masking', index: '04', title: 'DPAPI & Privacy Masking' },
  { id: 'signed-updates', index: '05', title: 'Signed Auto-Updates' },
  { id: 'disclosure', index: '06', title: 'Vulnerability Disclosure' },
]

export function SecurityPage() {
  const summaryBox = (
    <div className="grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-4">
      {[
        { label: 'APPROVAL GATE', value: '10-State', sub: 'UUID Single-Use Token' },
        { label: 'COMMAND GUARD', value: '2-Layer', sub: 'Rust + PowerShell AST' },
        { label: 'LOCAL SECRETS', value: 'DPAPI', sub: 'Win32 CryptProtectData' },
        { label: 'UPDATE TRUST', value: 'minisign', sub: 'Verified Signatures' },
      ].map((card) => (
        <div key={card.label} className="bg-[var(--surface)] p-5">
          <div className="font-mono-tech text-[9px] text-[var(--ink-muted)]">{card.label}</div>
          <div className="mt-2 tabular-nums text-2xl font-bold tracking-[-0.03em] text-[var(--ink)]">
            {card.value}
          </div>
          <div className="mt-1 font-mono-tech text-[10px] text-[#10b981]">{card.sub}</div>
        </div>
      ))}
    </div>
  )

  return (
    <DocLayout
      docCode="DOC // SECURITY-01"
      readTime="~5 MIN"
      eyebrow="Trust Center"
      title="Security & Safety Architecture"
      accentWord="Safety"
      lead="An autonomous PC agent without hard guardrails is a liability. AegisPC enforces safety in Rust—not just in system prompts—so the language model physically cannot bypass approval, kill Windows core services, or read your secrets."
      toc={TOC}
      summaryBox={summaryBox}
    >
      <DocSection
        id="hitl-engine"
        index="01"
        title="Enforceable Human-in-the-Loop (HITL)"
        plainEnglish="Even if an AI model hallucinates a bad command, the Rust backend refuses to execute any system change without a fresh one-time approval token created by your click."
      >
        <p>
          Prompt instructions alone are never treated as a security boundary. In AegisPC, every mutating action
          (Tier-2) transitions through a strict <strong>10-State Machine</strong> enforced in the native Rust backend:
        </p>
        <div className="my-5 overflow-x-auto border border-[var(--border)] bg-[var(--surface)] p-5 font-mono text-[12px] leading-[1.9] text-[var(--ink)]/90">
          <div className="mb-2 flex items-center gap-2 font-mono-tech text-[10px] text-[var(--ink-muted)]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#10b981]" strokeWidth={1.5} />
            <span>EXECUTION PIPELINE</span>
          </div>
          <div>
            IDLE → INVESTIGATING (Tier-1 RO) → PLAN_DRAFTED → <span className="text-[var(--accent)]">AWAITING_APPROVAL</span>
          </div>
          <div>
            → TOKEN_ISSUED (UUID v4, 1x use) → SNAPSHOTTING → EXECUTING → VERIFYING → COMPLETED / ROLLED_BACK
          </div>
        </div>
        <p>
          When you click <strong>Approve &amp; Execute</strong>, the frontend triggers an IPC request that mints a
          single-use UUID <code className="font-mono text-[14px]">approval_token</code> bound strictly to the reviewed
          Action Plan payload and immediately consumed upon execution. Replayed or modified payloads are rejected.
        </p>
      </DocSection>

      <DocSection
        id="powershell-ast"
        index="02"
        title="2-Layer PowerShell AST Harness"
        plainEnglish="Every script is parsed into an Abstract Syntax Tree before running. Sneaky obfuscation, chained destructive commands, and secret file reads are blocked cold."
      >
        <p>
          AegisPC validates diagnostic and remediation commands across two independent static analysis layers before
          allowing execution:
        </p>
        <div className="my-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="mb-2 flex items-center gap-2 font-mono-tech text-[10px] text-[var(--ink)]">
              <Terminal className="h-3.5 w-3.5 text-[#10b981]" strokeWidth={1.5} />
              <span>LAYER 1 · RUST PRE-GUARD</span>
            </div>
            <p className="text-[14px] leading-relaxed text-[var(--ink)]/80">
              Normalizes input, blocks encoded commands, rejects known destructive verbs, and enforces the{' '}
              <strong>Secret Path Guard</strong> (denying access to <code className="font-mono text-xs">.ssh</code>,{' '}
              <code className="font-mono text-xs">.env</code>, and browser credential stores).
            </p>
          </div>
          <div className="border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="mb-2 flex items-center gap-2 font-mono-tech text-[10px] text-[var(--ink)]">
              <Lock className="h-3.5 w-3.5 text-[#10b981]" strokeWidth={1.5} />
              <span>LAYER 2 · NATIVE AST PARSER</span>
            </div>
            <p className="text-[14px] leading-relaxed text-[var(--ink)]/80">
              Invokes native PowerShell <code className="font-mono text-xs">Parser::ParseInput</code> to enforce a
              strict read-only allowlist for Tier-1 diagnostics and a Hard Catastrophic Denylist for Tier-2 actions.
            </p>
          </div>
        </div>
      </DocSection>

      <DocSection
        id="denylist-rollback"
        index="03"
        title="Protected Process Denylist & Auto-Rollback"
      >
        <p>
          Both local optimization tools and remote Fleet Multi-PC Hub End Task commands enforce a hard-coded{' '}
          <strong>Protected Process Denylist</strong> inside the Rust backend. Critical Windows processes—including{' '}
          <code className="font-mono text-[14px]">svchost.exe</code>,{' '}
          <code className="font-mono text-[14px]">lsass.exe</code>,{' '}
          <code className="font-mono text-[14px]">csrss.exe</code>,{' '}
          <code className="font-mono text-[14px]">wininit.exe</code>,{' '}
          <code className="font-mono text-[14px]">services.exe</code>, and{' '}
          <code className="font-mono text-[14px]">explorer.exe</code>—cannot be terminated by AegisPC or remote lab
          administrators.
        </p>
        <div className="my-5 flex items-start gap-3 border border-[var(--border)] bg-[var(--surface)] p-5">
          <RotateCcw className="mt-0.5 h-4 w-4 shrink-0 text-[#10b981]" strokeWidth={1.5} />
          <p className="m-0 text-[14px] leading-relaxed text-[var(--ink)]/85">
            Before mutating supported settings, AegisPC persists a rollback snapshot in your local SQLite WAL
            database (<code className="font-mono text-xs">%APPDATA%\AegisPC\aegis.db</code>) and optionally marks a
            Windows Restore Point so changes can be inspected and reverted with one click.
          </p>
        </div>
      </DocSection>

      <DocSection
        id="credentials-masking"
        index="04"
        title="Credential Encryption & Privacy Masking"
      >
        <div className="my-4 flex items-start gap-3 border border-[var(--border)] bg-[var(--surface)] p-5">
          <KeyRound className="mt-0.5 h-4 w-4 shrink-0 text-[#10b981]" strokeWidth={1.5} />
          <p className="m-0 text-[14px] leading-relaxed text-[var(--ink)]/85">
            All local authentication tokens and optional BYOK API keys are encrypted at rest with Win32 DPAPI (
            <code className="font-mono text-xs">CryptProtectData</code>), ensuring they cannot be decrypted under a
            different Windows user account or copied raw between machines.
          </p>
        </div>
        <p>
          Before diagnostic payloads leave your machine for AI inference, AegisPC automatically masks user paths as{' '}
          <code className="font-mono text-[14px]">C:\Users\&lt;USER&gt;\...</code>, redacts secret-like patterns as{' '}
          <code className="font-mono text-[14px]">&lt;REDACTED&gt;</code>, and strips hardware{' '}
          <code className="font-mono text-[14px]">Device ID</code> and{' '}
          <code className="font-mono text-[14px]">Product ID</code> identifiers.
        </p>
      </DocSection>

      <DocSection id="signed-updates" index="05" title="Cryptographically Signed Updates">
        <p>
          In-app updates delivered via <code className="font-mono text-[14px]">tauri-plugin-updater</code> from GitHub
          Releases are verified using asymmetric <strong>minisign</strong> cryptographic signatures. If a downloaded
          update payload fails signature validation or appears tampered with, AegisPC immediately aborts installation.
        </p>
      </DocSection>

      <DocSection id="disclosure" index="06" title="Responsible Vulnerability Disclosure">
        <p>
          If you discover a security vulnerability in AegisPC, the PowerShell AST guard, Fleet LAN protocol, or{' '}
          {SITE_CONFIG.apiUrl}, please report it privately so we can patch and ship a fix promptly.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={`mailto:${SITE_CONFIG.securityEmail}?subject=Security%20Report%20-%20AegisPC`} className="btn-editorial btn-editorial-sm">
            <Mail className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>{SITE_CONFIG.securityEmail}</span>
          </a>
          <a
            href={SITE_CONFIG.securityAdvisoriesUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-editorial-ghost"
          >
            GitHub Security Advisory →
          </a>
          <a href="/.well-known/security.txt" className="btn-editorial-ghost">
            /.well-known/security.txt
          </a>
        </div>
      </DocSection>
    </DocLayout>
  )
}
