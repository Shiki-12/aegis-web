import { Link } from 'react-router-dom'
import { DocLayout, DocSection } from '../components/DocLayout'
import { SITE_CONFIG } from '../config/site'
import { useLanguage } from '../contexts/LanguageContext'
import { fill } from '../i18n'

export function PrivacyPage() {
  const { t } = useLanguage()
  const toc = t.privacy.toc.map((item, idx) => ({
    id: item.id,
    index: String(idx + 1).padStart(2, '0'),
    title: item.title,
  }))
  const vars = { url: SITE_CONFIG.url, api: SITE_CONFIG.apiUrl, email: SITE_CONFIG.privacyEmail }

  const summaryBox = (
    <div className="border border-[var(--border)] bg-[var(--surface)] p-6">
      <div className="mb-4 flex items-center justify-between border-b border-[var(--border)] pb-3">
        <span className="font-mono-tech text-[11px] text-[var(--ink)]">{t.privacy.glance}</span>
        <span className="font-mono-tech text-[10px] text-[#10b981]">{t.privacy.localFirst}</span>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <div className="font-mono-tech text-[10px] text-[var(--ink-muted)]">{t.privacy.accountReq}</div>
          <p className="mt-1 text-[14px] text-[var(--ink)]">{t.privacy.accountReqVal}</p>
        </div>
        <div>
          <div className="font-mono-tech text-[10px] text-[var(--ink-muted)]">{t.privacy.googleScopes}</div>
          <p className="mt-1 text-[14px] text-[var(--ink)]">{t.privacy.googleScopesVal}</p>
        </div>
        <div>
          <div className="font-mono-tech text-[10px] text-[var(--ink-muted)]">{t.privacy.noSecret}</div>
          <p className="mt-1 text-[14px] text-[var(--ink)]">{t.privacy.noSecretVal}</p>
        </div>
        <div>
          <div className="font-mono-tech text-[10px] text-[var(--ink-muted)]">{t.privacy.deletion}</div>
          <p className="mt-1 text-[14px] text-[var(--ink)]">{fill(t.privacy.deletionVal, vars)}</p>
        </div>
      </div>
    </div>
  )

  return (
    <DocLayout
      docCode={t.privacy.docCode}
      readTime={t.privacy.readTime}
      eyebrow={t.privacy.eyebrow}
      title={t.privacy.title}
      accentWord={t.privacy.accentWord}
      lead={t.privacy.lead}
      toc={toc}
      summaryBox={summaryBox}
    >
      <DocSection id="scope" index="01" title={t.privacy.scopeTitle} plainEnglish={t.privacy.scopePlain}>
        <p>{fill(t.privacy.scopeP1, vars)}</p>
        <p>{t.privacy.scopeP2}</p>
        <p>{t.privacy.scopeP3}</p>
      </DocSection>

      <DocSection id="information-collected" index="02" title={t.privacy.infoTitle} plainEnglish={t.privacy.infoPlain}>
        <p>{t.privacy.infoP1}</p>
        <div className="my-6 overflow-x-auto border border-[var(--border)]">
          <table className="w-full border-collapse text-left text-[14px]">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--surface)] font-mono-tech text-[10px] text-[var(--ink-muted)]">
                <th className="px-4 py-3 font-medium">{t.privacy.tableCategory}</th>
                <th className="px-4 py-3 font-medium">{t.privacy.tableData}</th>
                <th className="px-4 py-3 font-medium">{t.privacy.tableWhere}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {[
                [t.privacy.cat1, t.privacy.cat1Tag, t.privacy.cat1Data, t.privacy.cat1Where],
                [t.privacy.cat2, t.privacy.cat2Tag, t.privacy.cat2Data, t.privacy.cat2Where],
                [t.privacy.cat3, t.privacy.cat3Tag, t.privacy.cat3Data, t.privacy.cat3Where],
                [t.privacy.cat4, t.privacy.cat4Tag, t.privacy.cat4Data, t.privacy.cat4Where],
              ].map(([title, tag, data, where]) => (
                <tr key={title}>
                  <td className="px-4 py-3.5 align-top font-medium text-[var(--ink)]">
                    {title}
                    <div className="mt-1 font-mono-tech text-[9px] text-[#10b981]">{tag}</div>
                  </td>
                  <td className="px-4 py-3.5 align-top text-[var(--ink)]/80">{data}</td>
                  <td className="px-4 py-3.5 align-top font-mono text-[12px] text-[var(--ink-muted)]">{where}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection id="android-companion" index="03" title={t.privacy.androidTitle} plainEnglish={t.privacy.androidPlain}>
        <p>{t.privacy.androidP1}</p>
      </DocSection>

      <DocSection id="cloud-remote" index="04" title={t.privacy.relayTitle} plainEnglish={t.privacy.relayPlain}>
        <p>{t.privacy.relayP1}</p>
      </DocSection>

      <DocSection id="google-limited-use" index="05" title={t.privacy.googleTitle} plainEnglish={t.privacy.googlePlain}>
        <p>
          {t.privacy.googleP1}{' '}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            target="_blank"
            rel="noreferrer"
            className="text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent)]"
          >
            Google API Services User Data Policy
          </a>
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>{t.privacy.googleLi1}</li>
          <li>{t.privacy.googleLi2}</li>
          <li>{t.privacy.googleLi3}</li>
          <li>{t.privacy.googleLi4}</li>
          <li>{t.privacy.googleLi5}</li>
        </ul>
      </DocSection>

      <DocSection id="ai-diagnostics" index="06" title={t.privacy.aiTitle} plainEnglish={t.privacy.aiPlain}>
        <p>{t.privacy.aiP1}</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>{t.privacy.aiLi1}</li>
          <li>{t.privacy.aiLi2}</li>
          <li>{t.privacy.aiLi3}</li>
          <li>{t.privacy.aiLi4}</li>
        </ul>
        <p>{t.privacy.aiP2}</p>
        <p>{fill(t.privacy.aiP3, vars)}</p>
      </DocSection>

      <DocSection id="local-network" index="07" title={t.privacy.lanTitle} plainEnglish={t.privacy.lanPlain}>
        <p>{t.privacy.lanP1}</p>
        <p>{t.privacy.lanP2}</p>
      </DocSection>

      <DocSection id="security-storage" index="08" title={t.privacy.secTitle} plainEnglish={t.privacy.secPlain}>
        <ul className="list-disc space-y-2 pl-5">
          <li>{t.privacy.secLi1}</li>
          <li>{t.privacy.secLi2}</li>
          <li>{fill(t.privacy.secLi3, vars)}</li>
          <li>{t.privacy.secLi4}</li>
          <li>
            {t.privacy.secLi5}{' '}
            <Link to="/security" className="text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent)]">
              {t.header.nav.security}
            </Link>
          </li>
        </ul>
      </DocSection>

      <DocSection id="retention" index="09" title={t.privacy.retTitle}>
        <ul className="list-disc space-y-2 pl-5">
          <li>{t.privacy.retLi1}</li>
          <li>{t.privacy.retLi2}</li>
          <li>{t.privacy.retLi3}</li>
          <li>{t.privacy.retLi4}</li>
        </ul>
      </DocSection>

      <DocSection id="rights-deletion" index="10" title={t.privacy.rightsTitle} plainEnglish={t.privacy.rightsPlain}>
        <p>{t.privacy.rightsP1}</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>{t.privacy.rightsLi1}</li>
          <li>{t.privacy.rightsLi2}</li>
          <li>
            {t.privacy.rightsLi3}{' '}
            <a href="https://myaccount.google.com/permissions" target="_blank" rel="noreferrer" className="underline underline-offset-4">
              myaccount.google.com/permissions
            </a>
          </li>
          <li>{fill(t.privacy.rightsLi4, vars)}</li>
        </ul>
      </DocSection>

      <DocSection id="third-parties" index="11" title={t.privacy.thirdTitle}>
        <p>{t.privacy.thirdP1}</p>
        <div className="my-4 overflow-x-auto border border-[var(--border)]">
          <table className="w-full border-collapse text-left text-[14px]">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--surface)] font-mono-tech text-[10px] text-[var(--ink-muted)]">
                <th className="px-4 py-3 font-medium">{t.privacy.thirdProvider}</th>
                <th className="px-4 py-3 font-medium">{t.privacy.thirdRole}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {[
                [t.privacy.thirdGoogle, t.privacy.thirdGoogleRole],
                [t.privacy.thirdVercel, t.privacy.thirdVercelRole],
                [t.privacy.thirdCf, t.privacy.thirdCfRole],
                [fill(t.privacy.thirdApi, vars), t.privacy.thirdApiRole],
                [t.privacy.thirdGh, t.privacy.thirdGhRole],
                [t.privacy.thirdLlm, t.privacy.thirdLlmRole],
              ].map(([provider, role]) => (
                <tr key={provider}>
                  <td className="px-4 py-3 font-medium text-[var(--ink)]">{provider}</td>
                  <td className="px-4 py-3 text-[var(--ink)]/80">{role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection id="children" index="12" title={t.privacy.childrenTitle}>
        <p>{fill(t.privacy.childrenP, vars)}</p>
      </DocSection>
      <DocSection id="changes" index="13" title={t.privacy.changesTitle}>
        <p>{t.privacy.changesP}</p>
      </DocSection>
      <DocSection id="contact" index="14" title={t.privacy.contactTitle}>
        <p>
          {fill(t.privacy.contactP, vars)}{' '}
          <Link to="/support" className="text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent)]">
            {t.footer.supportFaq}
          </Link>
        </p>
      </DocSection>
    </DocLayout>
  )
}
