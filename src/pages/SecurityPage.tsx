import { ShieldCheck, Lock, Terminal, RotateCcw, KeyRound, Mail } from 'lucide-react'
import { DocLayout, DocSection } from '../components/DocLayout'
import { SITE_CONFIG } from '../config/site'
import { useLanguage } from '../contexts/LanguageContext'
import { fill } from '../i18n'

export function SecurityPage() {
  const { t } = useLanguage()
  const toc = t.security.toc.map((item, idx) => ({
    id: item.id,
    index: String(idx + 1).padStart(2, '0'),
    title: item.title,
  }))

  const summaryBox = (
    <div className="grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-4">
      {t.security.cards.map((card) => (
        <div key={card.label} className="bg-[var(--surface)] p-5">
          <div className="font-mono-tech text-[9px] text-[var(--ink-muted)]">{card.label}</div>
          <div className="mt-2 tabular-nums text-2xl font-bold tracking-[-0.03em] text-[var(--ink)]">{card.value}</div>
          <div className="mt-1 font-mono-tech text-[10px] text-[#10b981]">{card.sub}</div>
        </div>
      ))}
    </div>
  )

  return (
    <DocLayout
      docCode={t.security.docCode}
      readTime={t.security.readTime}
      eyebrow={t.security.eyebrow}
      title={t.security.title}
      accentWord={t.security.accentWord}
      lead={t.security.lead}
      toc={toc}
      summaryBox={summaryBox}
    >
      <DocSection id="e2ee-relay" index="01" title={t.security.e2eeTitle} plainEnglish={t.security.e2eePlain}>
        <p>{t.security.e2eeP1}</p>
        <p>{t.security.e2eeP2}</p>
      </DocSection>

      <DocSection id="api-gate" index="02" title={t.security.apiTitle} plainEnglish={t.security.apiPlain}>
        <p>{t.security.apiP1}</p>
        <p>{t.security.apiP2}</p>
      </DocSection>

      <DocSection id="hitl-engine" index="03" title={t.security.hitlTitle} plainEnglish={t.security.hitlPlain}>
        <p>{t.security.hitlP1}</p>
        <div className="my-5 overflow-x-auto border border-[var(--border)] bg-[var(--surface)] p-5 font-mono text-[12px] leading-[1.9] text-[var(--ink)]/90">
          <div className="mb-2 flex items-center gap-2 font-mono-tech text-[10px] text-[var(--ink-muted)]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#10b981]" strokeWidth={1.5} />
            <span>HITL</span>
          </div>
          <div>IDLE → INVESTIGATING (Tier-1 RO) → PLAN_DRAFTED → AWAITING_APPROVAL</div>
          <div>→ TOKEN_ISSUED (UUID v4, 1x use) → SNAPSHOTTING → EXECUTING → VERIFYING → COMPLETED / ROLLED_BACK</div>
        </div>
        <p>{t.security.hitlP2}</p>
      </DocSection>

      <DocSection id="powershell-ast" index="04" title={t.security.astTitle} plainEnglish={t.security.astPlain}>
        <p>{t.security.astP1}</p>
        <div className="my-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="mb-2 flex items-center gap-2 font-mono-tech text-[10px] text-[var(--ink)]">
              <Terminal className="h-3.5 w-3.5 text-[#10b981]" strokeWidth={1.5} />
              <span>{t.security.astL1Title}</span>
            </div>
            <p className="text-[14px] leading-relaxed text-[var(--ink)]/80">{t.security.astL1}</p>
          </div>
          <div className="border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="mb-2 flex items-center gap-2 font-mono-tech text-[10px] text-[var(--ink)]">
              <Lock className="h-3.5 w-3.5 text-[#10b981]" strokeWidth={1.5} />
              <span>{t.security.astL2Title}</span>
            </div>
            <p className="text-[14px] leading-relaxed text-[var(--ink)]/80">{t.security.astL2}</p>
          </div>
        </div>
      </DocSection>

      <DocSection id="denylist-rollback" index="05" title={t.security.denyTitle}>
        <p>{t.security.denyP1}</p>
        <div className="my-5 flex items-start gap-3 border border-[var(--border)] bg-[var(--surface)] p-5">
          <RotateCcw className="mt-0.5 h-4 w-4 shrink-0 text-[#10b981]" strokeWidth={1.5} />
          <p className="m-0 text-[14px] leading-relaxed text-[var(--ink)]/85">{t.security.denyP2}</p>
        </div>
      </DocSection>

      <DocSection id="credentials-masking" index="06" title={t.security.credTitle}>
        <div className="my-4 flex items-start gap-3 border border-[var(--border)] bg-[var(--surface)] p-5">
          <KeyRound className="mt-0.5 h-4 w-4 shrink-0 text-[#10b981]" strokeWidth={1.5} />
          <p className="m-0 text-[14px] leading-relaxed text-[var(--ink)]/85">{t.security.credP1}</p>
        </div>
        <p>{t.security.credP2}</p>
      </DocSection>

      <DocSection id="signed-updates" index="07" title={t.security.updateTitle}>
        <p>{t.security.updateP}</p>
      </DocSection>

      <DocSection id="disclosure" index="08" title={t.security.discTitle}>
        <p>{fill(t.security.discP, { api: SITE_CONFIG.apiUrl })}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={`mailto:${SITE_CONFIG.securityEmail}?subject=Security%20Report%20-%20AegisPC`} className="btn-editorial btn-editorial-sm">
            <Mail className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>{SITE_CONFIG.securityEmail}</span>
          </a>
          <a href={SITE_CONFIG.securityAdvisoriesUrl} target="_blank" rel="noreferrer" className="btn-editorial-ghost">
            {t.security.advisory}
          </a>
          <a href="/.well-known/security.txt" className="btn-editorial-ghost">
            /.well-known/security.txt
          </a>
        </div>
      </DocSection>
    </DocLayout>
  )
}
