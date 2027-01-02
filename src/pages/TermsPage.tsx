import { Link } from 'react-router-dom'
import { DocLayout, DocSection } from '../components/DocLayout'
import { SITE_CONFIG } from '../config/site'
import { useLanguage } from '../contexts/LanguageContext'
import { fill } from '../i18n'

export function TermsPage() {
  const { t } = useLanguage()
  const toc = t.terms.toc.map((item, idx) => ({
    id: item.id,
    index: String(idx + 1).padStart(2, '0'),
    title: item.title,
  }))
  const vars = {
    url: SITE_CONFIG.url,
    api: SITE_CONFIG.apiUrl,
    repo: SITE_CONFIG.repoUrl,
    email: SITE_CONFIG.contactEmail,
    law: SITE_CONFIG.governingLaw,
  }

  const summaryBox = (
    <div className="border border-[var(--border)] bg-[var(--surface)] p-6">
      <div className="mb-4 flex items-center justify-between border-b border-[var(--border)] pb-3">
        <span className="font-mono-tech text-[11px] text-[var(--ink)]">{t.terms.summary}</span>
        <span className="font-mono-tech text-[10px] text-[var(--accent)]">{t.terms.readAdmin}</span>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <div className="font-mono-tech text-[10px] text-[var(--ink-muted)]">{t.terms.hitl}</div>
          <p className="mt-1 text-[14px] text-[var(--ink)]">{t.terms.hitlVal}</p>
        </div>
        <div>
          <div className="font-mono-tech text-[10px] text-[var(--ink-muted)]">{t.terms.ai}</div>
          <p className="mt-1 text-[14px] text-[var(--ink)]">{t.terms.aiVal}</p>
        </div>
        <div>
          <div className="font-mono-tech text-[10px] text-[var(--ink-muted)]">{t.terms.fleet}</div>
          <p className="mt-1 text-[14px] text-[var(--ink)]">{t.terms.fleetVal}</p>
        </div>
        <div>
          <div className="font-mono-tech text-[10px] text-[var(--ink-muted)]">{t.terms.law}</div>
          <p className="mt-1 text-[14px] text-[var(--ink)]">{fill(t.terms.lawVal, vars)}</p>
        </div>
      </div>
    </div>
  )

  return (
    <DocLayout
      docCode={t.terms.docCode}
      readTime={t.terms.readTime}
      eyebrow={t.terms.eyebrow}
      title={t.terms.title}
      accentWord={t.terms.accentWord}
      lead={t.terms.lead}
      toc={toc}
      summaryBox={summaryBox}
    >
      <DocSection id="acceptance" index="01" title={t.terms.acceptTitle}>
        <p>
          {fill(t.terms.acceptP, vars)}{' '}
          <Link to="/privacy" className="text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent)]">
            {t.footer.privacy}
          </Link>
        </p>
      </DocSection>
      <DocSection id="license" index="02" title={t.terms.licenseTitle}>
        <p>
          {fill(t.terms.licenseP, vars)}{' '}
          <a href={SITE_CONFIG.repoUrl} target="_blank" rel="noreferrer" className="underline underline-offset-4">
            {SITE_CONFIG.repoUrl}
          </a>
        </p>
      </DocSection>
      <DocSection id="hitl-responsibility" index="03" title={t.terms.hitlTitle} plainEnglish={t.terms.hitlPlain}>
        <p>{t.terms.hitlP1}</p>
        <p>{t.terms.hitlP2}</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>{t.terms.hitlLi1}</li>
          <li>{t.terms.hitlLi2}</li>
          <li>{t.terms.hitlLi3}</li>
        </ul>
      </DocSection>
      <DocSection id="ai-disclaimer" index="04" title={t.terms.aiTitle} plainEnglish={t.terms.aiPlain}>
        <p>{t.terms.aiP1}</p>
        <p>{t.terms.aiP2}</p>
      </DocSection>
      <DocSection id="accounts-quotas" index="05" title={t.terms.accTitle}>
        <p>{fill(t.terms.accP1, vars)}</p>
        <p>{t.terms.accP2}</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>{t.terms.accLi1}</li>
          <li>{fill(t.terms.accLi2, vars)}</li>
          <li>{t.terms.accLi3}</li>
          <li>{t.terms.accLi4}</li>
        </ul>
      </DocSection>
      <DocSection id="android-remote" index="06" title={t.terms.remoteTitle}>
        <p>{t.terms.remoteP1}</p>
        <p>{t.terms.remoteP2}</p>
      </DocSection>
      <DocSection id="byok" index="07" title={t.terms.byokTitle}>
        <p>{t.terms.byokP}</p>
      </DocSection>
      <DocSection id="fleet-hub" index="08" title={t.terms.fleetTitle}>
        <p>{t.terms.fleetP1}</p>
        <p>{t.terms.fleetP2}</p>
      </DocSection>
      <DocSection id="updates" index="09" title={t.terms.updatesTitle}>
        <p>{t.terms.updatesP}</p>
      </DocSection>
      <DocSection id="ip" index="10" title={t.terms.ipTitle}>
        <p>{t.terms.ipP}</p>
      </DocSection>
      <DocSection id="warranties" index="11" title={t.terms.warTitle}>
        <p>{t.terms.warP}</p>
      </DocSection>
      <DocSection id="liability" index="12" title={t.terms.liaTitle}>
        <p>{t.terms.liaP}</p>
      </DocSection>
      <DocSection id="governing-law" index="13" title={t.terms.govTitle}>
        <p>{fill(t.terms.govP1, vars)}</p>
        <p>{fill(t.terms.govP2, vars)}</p>
        <p>
          {fill(t.terms.govP3, vars)}{' '}
          <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="underline underline-offset-4">
            {SITE_CONFIG.contactEmail}
          </a>
        </p>
      </DocSection>
    </DocLayout>
  )
}
