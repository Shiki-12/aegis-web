import { useState } from 'react'
import {
  Activity,
  AlertTriangle,
  Check,
  Cpu,
  FileText,
  Film,
  HardDrive,
  Image as ImageIcon,
  Laptop,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Wifi,
  Zap,
} from 'lucide-react'
import type { DevlogEntry, ModulePreviewId } from '../data/aegisContent'

/* -------------------------------------------------------------------------- */
/*  1. HERO / DASHBOARD SMOKED GLASS MOCKUP                                   */
/* -------------------------------------------------------------------------- */
export function DashboardMockup({ compact = false }: { compact?: boolean }) {
  const [trimState, setTrimState] = useState<'idle' | 'trimmed'>('idle')
  const ramPct = trimState === 'trimmed' ? 42 : 68
  const healthScore = trimState === 'trimmed' ? 98 : 94

  const processes = [
    { name: 'Code.exe', cpu: '4.2%', mem: trimState === 'trimmed' ? '610 MB' : '1.42 GB', tag: 'ACTIVE' },
    { name: 'chrome.exe', cpu: '8.7%', mem: trimState === 'trimmed' ? '1.12 GB' : '2.84 GB', tag: trimState === 'trimmed' ? 'TRIMMED' : 'IDLE' },
    { name: 'aegis-daemon.exe', cpu: '0.1%', mem: '19.4 MB', tag: 'PROTECTED' },
    { name: 'explorer.exe', cpu: '0.8%', mem: '214 MB', tag: 'SYSTEM' },
  ]

  return (
    <div className={`smoked-glass relative flex h-full w-full flex-col justify-between overflow-hidden ${compact ? 'p-4' : 'p-5 md:p-7'}`}>
      {/* Subtle top specular hairline */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#edeae3]/30 to-transparent" />

      {/* Window Chrome */}
      <div className="flex items-center justify-between border-b border-[#edeae3]/10 pb-3">
        <div className="flex items-center gap-2.5">
          <img src="/logo.png" alt="" className="h-4 w-auto shrink-0 object-contain" />
          <span className="font-mono-tech text-[10px] text-[#edeae3]">AEGIS-DESKTOP · SYSTEM MONITOR</span>
        </div>
        <div className="flex items-center gap-3 font-mono-tech text-[10px] text-[#8c897f]">
          <span>5S LOOP</span>
          <span className="hidden sm:inline">WIN32 DWM</span>
          <span className="border border-[#edeae3]/15 px-1.5 py-0.5 text-[#edeae3]">SQLITE WAL</span>
        </div>
      </div>

      {/* Main Grid */}
      <div className={`grid flex-1 gap-4 pt-4 ${compact ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'}`}>
        {/* Left: Health Radial Score */}
        <div className={`smoked-glass-subtle flex flex-col justify-between p-4 ${compact ? '' : 'lg:col-span-4'}`}>
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-[10px] text-[#8c897f]">PC HEALTH SCORE</span>
            <ShieldCheck className="h-3.5 w-3.5 text-[#10b981]" strokeWidth={1.5} />
          </div>
          <div className="my-3 flex items-center gap-4">
            <svg viewBox="0 0 88 88" className="h-20 w-20 shrink-0 -rotate-90" aria-hidden="true">
              <circle cx="44" cy="44" r="36" fill="none" stroke="rgba(237,234,227,0.1)" strokeWidth="6" />
              <circle
                cx="44"
                cy="44"
                r="36"
                fill="none"
                stroke="#10b981"
                strokeWidth="6"
                strokeDasharray={`${(healthScore / 100) * 226.2} 226.2`}
                strokeLinecap="round"
                className="transition-all duration-700"
              />
            </svg>
            <div>
              <div className="tabular-nums text-4xl font-bold tracking-[-0.04em] text-[#edeae3]">
                {healthScore}
                <span className="text-lg font-normal text-[#8c897f]">/100</span>
              </div>
              <p className="mt-1 font-mono-tech text-[10px] text-[#10b981]">
                {trimState === 'trimmed' ? 'OPTIMIZED · +2.5 GB FREE' : 'NOMINAL · NO CRASHES'}
              </p>
            </div>
          </div>
          {!compact && (
            <button
              type="button"
              onClick={() => setTrimState((s) => (s === 'idle' ? 'trimmed' : 'idle'))}
              className="mt-1 flex w-full items-center justify-center gap-2 border border-[#edeae3]/20 bg-[#edeae3]/5 py-2 font-mono-tech text-[10px] text-[#edeae3] transition hover:border-[#edeae3] hover:bg-[#edeae3] hover:text-[#0b0b0a]"
            >
              <Sparkles className="h-3 w-3" strokeWidth={1.5} />
              {trimState === 'trimmed' ? 'Reset Telemetry Simulation' : 'Simulate Safe RAM Trim'}
            </button>
          )}
        </div>

        {/* Right: Telemetry Metrics + Thermal Curve + Process Table */}
        <div className={`flex flex-col gap-3 ${compact ? '' : 'lg:col-span-8'}`}>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'CPU LOAD', value: '14.2%', sub: '3.9 GHz', icon: Cpu },
              { label: 'MEMORY', value: `${ramPct}%`, sub: trimState === 'trimmed' ? '6.7 / 16 GB' : '10.9 / 16 GB', icon: Activity },
              { label: 'THERMAL', value: '52°C', sub: '5-LAYER OK', icon: HardDrive },
            ].map((m) => (
              <div key={m.label} className="smoked-glass-subtle p-3">
                <div className="flex items-center justify-between text-[#8c897f]">
                  <span className="font-mono-tech text-[9px]">{m.label}</span>
                  <m.icon className="h-3 w-3" strokeWidth={1.5} />
                </div>
                <div className="mt-1.5 tabular-nums text-xl font-semibold tracking-[-0.03em] text-[#edeae3] md:text-2xl">
                  {m.value}
                </div>
                <div className="font-mono-tech text-[9px] text-[#8c897f]">{m.sub}</div>
              </div>
            ))}
          </div>

          {/* 5-Layer Thermal SVG Sparkline */}
          <div className="smoked-glass-subtle px-3.5 py-2.5">
            <div className="mb-1.5 flex items-center justify-between font-mono-tech text-[9px] text-[#8c897f]">
              <span>5-LAYER THERMAL TELEMETRY (CPU / GPU / NVME / VRM / AMBIENT)</span>
              <span className="text-[#edeae3]">STABLE</span>
            </div>
            <svg viewBox="0 0 420 56" className="h-12 w-full overflow-visible" aria-hidden="true">
              <defs>
                <linearGradient id="aegisLineFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                </linearGradient>
              </defs>
              <line x1="0" y1="14" x2="420" y2="14" stroke="rgba(237,234,227,0.06)" strokeDasharray="3 4" />
              <line x1="0" y1="36" x2="420" y2="36" stroke="rgba(237,234,227,0.06)" strokeDasharray="3 4" />
              <path
                d="M0,42 C40,38 70,22 110,28 C150,34 185,18 225,20 C265,22 295,30 340,25 C375,21 395,24 420,19 L420,56 L0,56 Z"
                fill="url(#aegisLineFill)"
              />
              <path
                d="M0,42 C40,38 70,22 110,28 C150,34 185,18 225,20 C265,22 295,30 340,25 C375,21 395,24 420,19"
                fill="none"
                stroke="#10b981"
                strokeWidth="1.5"
              />
              <path
                d="M0,48 C45,46 80,38 120,40 C160,42 200,32 245,35 C290,38 335,34 380,32 L420,33"
                fill="none"
                stroke="rgba(237,234,227,0.35)"
                strokeWidth="1"
              />
            </svg>
          </div>

          {/* Process Table */}
          {!compact && (
            <div className="smoked-glass-subtle overflow-hidden">
              <div className="grid grid-cols-12 border-b border-[#edeae3]/10 px-3 py-1.5 font-mono-tech text-[9px] text-[#8c897f]">
                <span className="col-span-5">PROCESS</span>
                <span className="col-span-2 text-right">CPU</span>
                <span className="col-span-3 text-right">WORKING SET</span>
                <span className="col-span-2 text-right">STATE</span>
              </div>
              {processes.map((proc) => (
                <div
                  key={proc.name}
                  className="grid grid-cols-12 items-center border-b border-[#edeae3]/5 px-3 py-2 font-mono text-[11px] last:border-b-0"
                >
                  <span className="col-span-5 truncate text-[#edeae3]">{proc.name}</span>
                  <span className="col-span-2 text-right tabular-nums text-[#8c897f]">{proc.cpu}</span>
                  <span className="col-span-3 text-right tabular-nums text-[#edeae3]">{proc.mem}</span>
                  <span className="col-span-2 text-right font-mono-tech text-[9px] text-[#8c897f]">
                    {proc.tag === 'TRIMMED' && trimState === 'trimmed' ? (
                      <span className="text-[#10b981]">TRIMMED</span>
                    ) : (
                      proc.tag
                    )}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  2. HITL ACTION PLAN APPROVAL GATE MOCKUP                                  */
/* -------------------------------------------------------------------------- */
export function ActionPlanMockup({ variant = 'hero' }: { variant?: 'hero' | 'card' }) {
  const [status, setStatus] = useState<'pending' | 'approved' | 'rolled-back'>('pending')

  return (
    <div className="smoked-glass relative flex h-full w-full flex-col justify-between overflow-hidden p-5 md:p-7">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ff3b1f]/40 to-transparent" />

      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#edeae3]/10 pb-3">
        <div className="flex items-center gap-2.5">
          <AlertTriangle className="h-3.5 w-3.5 text-[#ff3b1f]" strokeWidth={1.5} />
          <span className="font-mono-tech text-[10px] text-[#edeae3]">
            HITL ACTION PLAN · EVENT ID 1000 (0xc0000005)
          </span>
        </div>
        <span
          className={`font-mono-tech border px-2 py-0.5 text-[9px] ${
            status === 'approved'
              ? 'border-[#10b981]/50 text-[#10b981]'
              : status === 'rolled-back'
                ? 'border-[#f59e0b]/50 text-[#f59e0b]'
                : 'border-[#ff3b1f]/50 text-[#ff3b1f]'
          }`}
        >
          {status === 'approved' ? 'EXECUTED · SNAPSHOT SAVED' : status === 'rolled-back' ? 'ROLLED BACK CLEANLY' : 'AWAITING APPROVAL'}
        </span>
      </div>

      {/* Diagnostic Body */}
      <div className={`grid flex-1 gap-4 py-4 ${variant === 'hero' ? 'lg:grid-cols-12' : 'grid-cols-1'}`}>
        <div className={`flex flex-col gap-3 ${variant === 'hero' ? 'lg:col-span-7' : ''}`}>
          <div className="smoked-glass-subtle p-4">
            <span className="font-mono-tech text-[9px] text-[#8c897f]">PLAIN-LANGUAGE DIAGNOSIS</span>
            <p className="mt-2 text-sm leading-relaxed text-[#edeae3]/90">
              GPU driver module <code className="font-mono text-xs text-[#edeae3]">nvwgf2umx.dll</code> triggered an
              access violation inside the rendering thread. User paths were masked locally before synthesis.
            </p>
          </div>

          <div className="smoked-glass-subtle p-3.5">
            <div className="mb-2 flex items-center justify-between font-mono-tech text-[9px] text-[#8c897f]">
              <span>TIER-1 READ-ONLY EVIDENCE</span>
              <span>ZERO MUTATION</span>
            </div>
            <div className="space-y-1.5 font-mono text-[11px] text-[#edeae3]/80">
              <div className="flex items-center justify-between border-b border-[#edeae3]/5 pb-1">
                <span>read_crash_logs(&quot;Application&quot;, id=1000)</span>
                <span className="text-[#10b981]">OK</span>
              </div>
              <div className="flex items-center justify-between border-b border-[#edeae3]/5 pb-1">
                <span>check_drivers(&quot;DisplayAdapter&quot;)</span>
                <span className="text-[#f59e0b]">STALE</span>
              </div>
              <div className="flex items-center justify-between">
                <span>snapshot_sqlite(&quot;pre_fix_8a4c&quot;)</span>
                <span className="text-[#10b981]">READY</span>
              </div>
            </div>
          </div>
        </div>

        {/* Approval Controls */}
        <div className={`smoked-glass-subtle flex flex-col justify-between p-4 ${variant === 'hero' ? 'lg:col-span-5' : ''}`}>
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[9px] text-[#8c897f]">PROPOSED TIER-2 STEP</span>
              <span className="font-mono-tech border border-[#10b981]/30 px-1.5 py-0.5 text-[9px] text-[#10b981]">
                LOW RISK
              </span>
            </div>
            <h4 className="mt-2.5 text-base font-semibold tracking-[-0.02em] text-[#edeae3]">
              Clear shader cache &amp; restart display host
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-[#8c897f]">
              Protected denylist verified. Creates a Windows restore marker and SQLite audit record before executing.
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setStatus('approved')}
              className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2 font-mono-tech text-[10px] transition ${
                status === 'approved'
                  ? 'bg-[#10b981] text-[#0b0b0a]'
                  : 'bg-[#edeae3] text-[#0b0b0a] hover:bg-[#ff3b1f]'
              }`}
            >
              <Check className="h-3 w-3" strokeWidth={2} />
              {status === 'approved' ? 'Approved' : 'Approve Plan'}
            </button>
            <button
              type="button"
              onClick={() => setStatus(status === 'approved' ? 'rolled-back' : 'pending')}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#edeae3]/20 px-4 py-2 font-mono-tech text-[10px] text-[#edeae3] transition hover:border-[#edeae3]"
            >
              <RotateCcw className="h-3 w-3" strokeWidth={1.5} />
              Rollback
            </button>
          </div>
        </div>
      </div>

      {/* Audit Footer */}
      <div className="flex items-center justify-between border-t border-[#edeae3]/10 pt-2.5 font-mono-tech text-[9px] text-[#8c897f]">
        <span>DENYLIST: SYSTEM · CSRSS · WININIT LOCKED</span>
        <span>TOKEN: HITL-8A4C-2026</span>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  2B. MULTIMODAL AI CHAT & AST HARNESS MOCKUP                               */
/* -------------------------------------------------------------------------- */
export function AiChatMockup() {
  return (
    <div className="smoked-glass relative flex h-full w-full flex-col justify-between overflow-hidden p-5 md:p-7">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#10b981]/35 to-transparent" />

      {/* Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#edeae3]/10 pb-3">
        <div className="flex items-center gap-2.5">
          <img src="/logo.png" alt="" className="h-4 w-auto shrink-0 object-contain" />
          <span className="font-mono-tech text-[10px] text-[#edeae3]">
            AEGIS AI CHAT · V1.0.0 MULTIMODAL
          </span>
        </div>
        <span className="font-mono-tech border border-[#10b981]/35 px-2 py-0.5 text-[9px] text-[#10b981]">
          45 REQ/DAY · VERIFIED
        </span>
      </div>

      {/* Chat Conversation */}
      <div className="my-4 flex flex-1 flex-col justify-center gap-3.5">
        {/* User message with multimodal chips */}
        <div className="ml-auto w-full max-w-xl border border-[#edeae3]/15 bg-[#edeae3]/[0.05] p-4">
          <div className="mb-2 flex flex-wrap gap-1.5 font-mono-tech text-[9px]">
            <span className="inline-flex items-center gap-1 border border-[#edeae3]/15 px-2 py-0.5 text-[#edeae3]">
              <ImageIcon className="h-2.5 w-2.5" strokeWidth={1.5} /> Ctrl+V screenshot.png
            </span>
            <span className="inline-flex items-center gap-1 border border-[#edeae3]/15 px-2 py-0.5 text-[#edeae3]">
              <Film className="h-2.5 w-2.5" strokeWidth={1.5} /> 4 keyframes (no ffmpeg)
            </span>
            <span className="inline-flex items-center gap-1 border border-[#edeae3]/15 px-2 py-0.5 text-[#edeae3]">
              <FileText className="h-2.5 w-2.5" strokeWidth={1.5} /> crash-dump.log
            </span>
          </div>
          <p className="text-[13px] leading-relaxed text-[#edeae3]/90">
            My game keeps freezing right after shader compilation. What is triggering the spike?
          </p>
        </div>

        {/* Agent response with 2-layer AST call */}
        <div className="w-full max-w-2xl border border-[#edeae3]/12 bg-[#0d0d0c]/90 p-4">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[9px]">
            <span className="inline-flex items-center gap-1.5 text-[#10b981]">
              <Terminal className="h-3 w-3" strokeWidth={1.5} />
              SAFE POWERSHELL AST · TIER-1 READ-ONLY
            </span>
            <span className="text-[#8c897f]">MASKED: &lt;USER&gt; · &lt;REDACTED&gt;</span>
          </div>
          <div className="mb-3 border-b border-[#edeae3]/10 pb-2 font-mono text-[11px] text-[#8c897f]">
            Get-WinEvent -LogName Application -MaxEvents 12 | Where-Object Id -eq 1000
          </div>
          <p className="text-[13px] leading-relaxed text-[#edeae3]/90">
            Local doc extraction and keyframe analysis point to a stale GPU shader cache on{' '}
            <code className="font-mono text-xs text-[#edeae3]">nvwgf2umx.dll</code>. A safe, reversible Tier-2 Action
            Plan is ready for your approval — zero silent mutations performed.
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#edeae3]/10 pt-2.5 font-mono-tech text-[9px] text-[#8c897f]">
        <span>DOCS: .PDF · .DOCX · .XLSX · .MD · .LOG</span>
        <span className="text-[#edeae3]">RUST STATIC + PARSER::PARSEINPUT AST</span>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  3. AEGIS FLOATING PILL HUD MOCKUP                                         */
/* -------------------------------------------------------------------------- */
export function FloatingPillMockup({ mode = 'hero' }: { mode?: 'hero' | 'ram' }) {
  const [focusBoost, setFocusBoost] = useState(mode === 'ram')

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden border border-[#edeae3]/12 bg-[#0d0d0c] p-5 md:p-7">
      {/* Subtle architectural horizon background */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 70% 45% at 50% 0%, rgba(237,234,227,0.08), transparent 70%), linear-gradient(to right, rgba(237,234,227,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(237,234,227,0.03) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 48px 48px, 48px 48px',
        }}
      />

      <div className="relative z-10 flex items-center justify-between font-mono-tech text-[10px] text-[#8c897f]">
        <span>WINDOWS 11 DESKTOP · TOP-CENTER NOTCH</span>
        <span>ALWAYS-ON-TOP · &lt;25 MB IDLE</span>
      </div>

      {/* Centered Floating Pill */}
      <div className="relative z-10 my-6 flex flex-col items-center justify-center gap-6">
        <div className="smoked-glass flex flex-wrap items-center gap-4 rounded-full px-5 py-2.5 shadow-[0_20px_60px_rgba(0,0,0,0.65)]">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="" className="h-4 w-auto shrink-0 object-contain" />
            <span className="text-xs font-semibold tracking-[-0.02em] text-[#edeae3]">AegisPC</span>
          </div>
          <span className="h-3.5 w-px bg-[#edeae3]/15" />
          <div className="flex items-center gap-4 font-mono text-[11px] tabular-nums">
            <span className="text-[#8c897f]">
              CPU <strong className="font-medium text-[#edeae3]">{focusBoost ? '9%' : '24%'}</strong>
            </span>
            <span className="text-[#8c897f]">
              RAM{' '}
              <strong className={`font-medium ${focusBoost ? 'text-[#10b981]' : 'text-[#ff3b1f]'}`}>
                {focusBoost ? '46%' : '87%'}
              </strong>
            </span>
            <span className="text-[#8c897f]">
              TEMP <strong className="font-medium text-[#edeae3]">{focusBoost ? '54°C' : '71°C'}</strong>
            </span>
          </div>
          <span className="h-3.5 w-px bg-[#edeae3]/15" />
          <button
            type="button"
            onClick={() => setFocusBoost((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono-tech text-[9px] transition ${
              focusBoost
                ? 'bg-[#10b981] text-[#0b0b0a]'
                : 'border border-[#edeae3]/25 text-[#edeae3] hover:bg-[#edeae3] hover:text-[#0b0b0a]'
            }`}
          >
            <Zap className="h-2.5 w-2.5" strokeWidth={2} />
            {focusBoost ? 'FOCUS BOOST ON' : 'TRIM RAM'}
          </button>
        </div>

        {/* Expanded HUD Dropdown Card */}
        <div className="smoked-glass w-full max-w-md p-4">
          <div className="flex items-center justify-between border-b border-[#edeae3]/10 pb-2 font-mono-tech text-[9px] text-[#8c897f]">
            <span>{focusBoost ? 'RECLAIMED · +3.4 GB WORKING SET' : 'SUSTAINED > 85% RAM THRESHOLD (30S)'}</span>
            <span className={focusBoost ? 'text-[#10b981]' : 'text-[#ff3b1f]'}>
              {focusBoost ? 'HEALTHY' : 'ALERT'}
            </span>
          </div>
          <div className="mt-3 space-y-2">
            {[
              { name: 'Working-Set Trim', val: focusBoost ? 'DONE (-2.8 GB)' : 'READY' },
              { name: 'Background Startup Apps', val: focusBoost ? 'PAUSED (4)' : 'RUNNING (4)' },
              { name: 'Notification Quiet Mode', val: focusBoost ? 'ACTIVE' : 'OFF' },
            ].map((row) => (
              <div key={row.name} className="flex items-center justify-between text-xs">
                <span className="text-[#edeae3]/85">{row.name}</span>
                <span className={`font-mono-tech text-[9px] ${focusBoost ? 'text-[#10b981]' : 'text-[#8c897f]'}`}>
                  {row.val}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between font-mono-tech text-[9px] text-[#8c897f]">
        <span>CLICKABLE PILL · INTERACTIVE</span>
        <span>AUTO-HIDES IN FULLSCREEN</span>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  4. 12-PC LAN FLEET MONITOR GRID MOCKUP                                    */
/* -------------------------------------------------------------------------- */
export function FleetGridMockup() {
  const nodes = [
    { id: 'WS-01', role: 'HOST', cpu: 18, ram: 42, status: 'ok' },
    { id: 'WS-02', role: 'CLIENT', cpu: 22, ram: 48, status: 'ok' },
    { id: 'WS-03', role: 'CLIENT', cpu: 11, ram: 36, status: 'ok' },
    { id: 'WS-04', role: 'CLIENT', cpu: 34, ram: 54, status: 'ok' },
    { id: 'WS-05', role: 'CLIENT', cpu: 15, ram: 39, status: 'ok' },
    { id: 'WS-06', role: 'CLIENT', cpu: 29, ram: 51, status: 'ok' },
    { id: 'WS-07', role: 'WATCH', cpu: 88, ram: 84, status: 'warn' },
    { id: 'WS-08', role: 'CLIENT', cpu: 14, ram: 40, status: 'ok' },
    { id: 'WS-09', role: 'CLIENT', cpu: 21, ram: 45, status: 'ok' },
    { id: 'WS-10', role: 'CLIENT', cpu: 19, ram: 47, status: 'ok' },
    { id: 'WS-11', role: 'CLIENT', cpu: 26, ram: 52, status: 'ok' },
    { id: 'WS-12', role: 'CLIENT', cpu: 12, ram: 33, status: 'ok' },
  ]

  return (
    <div className="smoked-glass relative flex h-full w-full flex-col justify-between overflow-hidden p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#edeae3]/10 pb-3">
        <div className="flex items-center gap-2">
          <Wifi className="h-3.5 w-3.5 text-[#10b981]" strokeWidth={1.5} />
          <span className="font-mono-tech text-[10px] text-[#edeae3]">FLEET HUB · 12/12 ONLINE (LAN)</span>
        </div>
        <span className="font-mono-tech border border-[#edeae3]/15 px-2 py-0.5 text-[9px] text-[#8c897f]">
          UDP BEACON · PIN 482-910
        </span>
      </div>

      <div className="my-4 grid flex-1 grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
        {nodes.map((node) => (
          <div
            key={node.id}
            className={`p-2.5 transition ${
              node.status === 'warn'
                ? 'border border-[#ff3b1f]/60 bg-[#ff3b1f]/10'
                : 'border border-[#edeae3]/10 bg-[#edeae3]/[0.03]'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-medium text-[#edeae3]">{node.id}</span>
              <span className={`h-1.5 w-1.5 rounded-full ${node.status === 'warn' ? 'bg-[#ff3b1f]' : 'bg-[#10b981]'}`} />
            </div>
            <div className="mt-2 flex items-center justify-between font-mono-tech text-[9px] text-[#8c897f]">
              <span>CPU {node.cpu}%</span>
              <span>RAM {node.ram}%</span>
            </div>
            <div className="mt-1.5 h-1 w-full overflow-hidden bg-[#edeae3]/10">
              <div
                className={`h-full ${node.status === 'warn' ? 'bg-[#ff3b1f]' : 'bg-[#10b981]'}`}
                style={{ width: `${node.ram}%` }}
              />
            </div>
            <div className="mt-1.5 font-mono-tech text-[8px] text-[#8c897f]">
              {node.status === 'warn' ? 'BANDWIDTH HOG FLAG' : node.role}
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-[#edeae3]/10 pt-2.5 font-mono-tech text-[9px] text-[#8c897f]">
        <span>DENYLIST PROTECTED · CLIENT TOAST NOTICE</span>
        <span className="text-[#edeae3]">MUTUAL ROLE LOCK</span>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  5. COMPACT 4:3 HOVER PREVIEWS FOR (02) INDEX                              */
/* -------------------------------------------------------------------------- */
export function ModuleMiniPreview({ id }: { id: ModulePreviewId }) {
  return (
    <div className="smoked-glass flex h-full w-full flex-col justify-between p-4 shadow-[0_24px_60px_rgba(0,0,0,0.7)]">
      <div className="flex items-center justify-between border-b border-[#edeae3]/10 pb-2 font-mono-tech text-[9px] text-[#8c897f]">
        <span>AEGIS-PREVIEW</span>
        <span className="text-[#edeae3]">{id.toUpperCase()}</span>
      </div>

      <div className="flex flex-1 items-center justify-center py-3">
        {id === 'glass-shell' && (
          <div className="w-full space-y-2">
            <div className="h-14 border border-[#edeae3]/20 bg-gradient-to-br from-[#edeae3]/12 to-transparent p-2.5 backdrop-blur-md">
              <div className="font-mono-tech text-[9px] text-[#edeae3]">WIN32 DWM ACRYLIC / MICA</div>
              <div className="mt-1 h-1.5 w-2/3 bg-[#edeae3]/20" />
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              <div className="h-9 border border-[#edeae3]/12 bg-[#edeae3]/5" />
              <div className="h-9 border border-[#edeae3]/12 bg-[#edeae3]/5" />
              <div className="h-9 border border-[#10b981]/40 bg-[#10b981]/10" />
            </div>
          </div>
        )}

        {id === 'task-manager' && (
          <div className="w-full space-y-2">
            <div className="grid grid-cols-3 gap-1.5 font-mono text-[10px]">
              <div className="border border-[#edeae3]/10 p-2 text-[#edeae3]">CPU 14%</div>
              <div className="border border-[#edeae3]/10 p-2 text-[#edeae3]">RAM 42%</div>
              <div className="border border-[#10b981]/30 p-2 text-[#10b981]">52°C</div>
            </div>
            <svg viewBox="0 0 240 48" className="h-12 w-full" aria-hidden="true">
              <polyline
                fill="none"
                stroke="#10b981"
                strokeWidth="1.5"
                points="0,38 35,28 70,32 105,18 140,22 175,14 210,19 240,11"
              />
            </svg>
          </div>
        )}

        {id === 'floating-pill' && (
          <div className="flex flex-col items-center gap-3">
            <div className="flex items-center gap-2.5 rounded-full border border-[#edeae3]/25 bg-[#0b0b0a] px-4 py-2 font-mono text-[10px] text-[#edeae3]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" />
              <span>12% · 46% · 54°C</span>
              <span className="rounded-full bg-[#10b981] px-2 py-0.5 font-mono-tech text-[8px] text-[#0b0b0a]">
                BOOST
              </span>
            </div>
            <span className="font-mono-tech text-[9px] text-[#8c897f]">DYNAMIC ISLAND HUD</span>
          </div>
        )}

        {id === 'hitl-gate' && (
          <div className="w-full space-y-2 border border-[#ff3b1f]/35 bg-[#ff3b1f]/5 p-3">
            <div className="flex items-center justify-between font-mono-tech text-[9px]">
              <span className="text-[#ff3b1f]">APPROVAL REQUIRED</span>
              <ShieldCheck className="h-3.5 w-3.5 text-[#10b981]" strokeWidth={1.5} />
            </div>
            <div className="text-xs font-medium text-[#edeae3]">Clear GPU shader cache</div>
            <div className="flex gap-1.5 pt-1">
              <span className="rounded-full bg-[#edeae3] px-2.5 py-0.5 font-mono-tech text-[8px] text-[#0b0b0a]">
                APPROVE
              </span>
              <span className="rounded-full border border-[#edeae3]/20 px-2.5 py-0.5 font-mono-tech text-[8px] text-[#edeae3]">
                ROLLBACK
              </span>
            </div>
          </div>
        )}

        {id === 'remote-monitor' && (
          <div className="flex items-center gap-4">
            <div className="flex h-28 w-16 flex-col justify-between rounded-xl border border-[#edeae3]/25 bg-[#0b0b0a] p-2">
              <div className="mx-auto h-1 w-6 rounded-full bg-[#edeae3]/30" />
              <div className="text-center font-mono text-sm font-bold text-[#10b981]">94</div>
              <Smartphone className="mx-auto h-3 w-3 text-[#8c897f]" strokeWidth={1.5} />
            </div>
            <div className="space-y-1 font-mono-tech text-[9px] text-[#8c897f]">
              <div className="text-[#edeae3]">LAN / TUNNEL</div>
              <div>LIVE SOCKETS</div>
              <div>REMOTE ALERTS</div>
            </div>
          </div>
        )}

        {id === 'fleet-hub' && (
          <div className="grid w-full grid-cols-4 gap-1.5">
            {Array.from({ length: 12 }).map((_, idx) => (
              <div
                key={idx}
                className={`flex h-8 items-center justify-center border font-mono text-[8px] ${
                  idx === 6
                    ? 'border-[#ff3b1f]/70 bg-[#ff3b1f]/15 text-[#ff3b1f]'
                    : 'border-[#edeae3]/12 bg-[#edeae3]/5 text-[#10b981]'
                }`}
              >
                {String(idx + 1).padStart(2, '0')}
              </div>
            ))}
          </div>
        )}

        {id === 'installer' && (
          <div className="w-full space-y-2 border border-[#edeae3]/15 bg-gradient-to-br from-[#1d2220] via-[#0f0f0e] to-[#0b0b0a] p-3">
            <div className="font-mono-tech text-[9px] text-[#10b981]">DARK AURORA NSIS</div>
            <div className="text-xs font-semibold text-[#edeae3]">AegisPC Setup x64</div>
            <div className="h-1.5 w-full overflow-hidden bg-[#edeae3]/10">
              <div className="h-full w-4/5 bg-[#edeae3]" />
            </div>
            <div className="font-mono-tech text-[8px] text-[#8c897f]">SIGNED UPDATE VERIFIED</div>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-[#edeae3]/10 pt-2 font-mono-tech text-[8px] text-[#8c897f]">
        <span>RUST + TAURI V2</span>
        <span>LOCAL FIRST</span>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  6. DEVLOG 3:2 VISUAL FRAMES FOR (06)                                      */
/* -------------------------------------------------------------------------- */
export function DevlogVisual({ id }: { id: DevlogEntry['visualId'] }) {
  return (
    <div className="relative flex aspect-[3/2] w-full flex-col justify-between overflow-hidden bg-[#151513] p-5 text-[#edeae3]">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(237,234,227,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(237,234,227,0.05) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      <div className="relative z-10 flex items-center justify-between font-mono-tech text-[9px] text-[#8c897f]">
        <span>AEGIS-DEVLOG</span>
        <span>2026</span>
      </div>

      <div className="relative z-10 my-auto flex items-center justify-center">
        {id === 'devlog-fleet' && (
          <div className="flex items-center gap-3">
            <Laptop className="h-7 w-7 text-[#edeae3]/80" strokeWidth={1.25} />
            <div className="flex items-center gap-1">
              <span className="h-px w-8 bg-[#edeae3]/30" />
              <span className="h-2 w-2 rounded-full bg-[#10b981]" />
              <span className="h-px w-8 bg-[#edeae3]/30" />
            </div>
            <div className="grid grid-cols-3 gap-1">
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i} className="h-3 w-4 border border-[#edeae3]/25 bg-[#edeae3]/10" />
              ))}
            </div>
          </div>
        )}

        {id === 'devlog-installer' && (
          <div className="w-4/5 border border-[#edeae3]/20 bg-[#0b0b0a]/90 p-3.5">
            <div className="flex items-center justify-between font-mono-tech text-[8px] text-[#8c897f]">
              <span>SETUP.EXE</span>
              <span className="text-[#10b981]">NSIS</span>
            </div>
            <div className="mt-2 h-1 w-full bg-[#edeae3]/10">
              <div className="h-full w-3/4 bg-[#edeae3]" />
            </div>
            <div className="mt-2 font-mono text-[10px] text-[#edeae3]/80">Installing AegisPC...</div>
          </div>
        )}

        {id === 'devlog-core' && (
          <div className="text-center">
            <div className="tabular-nums text-5xl font-bold tracking-[-0.05em] text-[#edeae3]">
              19.4<span className="font-editorial-serif ml-1 text-3xl text-[#8c897f]">MB</span>
            </div>
            <div className="mt-1 font-mono-tech text-[9px] text-[#10b981]">IDLE TRAY FOOTPRINT</div>
          </div>
        )}
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-[#edeae3]/10 pt-2 font-mono-tech text-[9px] text-[#8c897f]">
        <span>{id === 'devlog-fleet' ? 'UDP BEACON' : id === 'devlog-installer' ? 'DARK AURORA' : 'RUST DAEMON'}</span>
        <span>→</span>
      </div>
    </div>
  )
}
