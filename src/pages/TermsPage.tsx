import { Link } from 'react-router-dom'
import { DocLayout, DocSection, type DocTocItem } from '../components/DocLayout'
import { SITE_CONFIG } from '../config/site'

const TOC: DocTocItem[] = [
  { id: 'acceptance', index: '01', title: 'Acceptance of Terms' },
  { id: 'license', index: '02', title: 'Software License' },
  { id: 'hitl-responsibility', index: '03', title: 'Privileges & HITL Duty' },
  { id: 'ai-disclaimer', index: '04', title: 'AI Diagnostics Disclaimer' },
  { id: 'accounts-quotas', index: '05', title: 'Accounts, Quotas & Abuse' },
  { id: 'byok', index: '06', title: 'BYOK & Third Parties' },
  { id: 'fleet-hub', index: '07', title: 'Fleet Multi-PC Use' },
  { id: 'updates', index: '08', title: 'Automatic Updates' },
  { id: 'ip', index: '09', title: 'Intellectual Property' },
  { id: 'warranties', index: '10', title: 'Disclaimer of Warranties' },
  { id: 'liability', index: '11', title: 'Limitation of Liability' },
  { id: 'governing-law', index: '12', title: 'Termination & Law' },
]

export function TermsPage() {
  const summaryBox = (
    <div className="border border-[var(--border)] bg-[var(--surface)] p-6">
      <div className="mb-4 flex items-center justify-between border-b border-[var(--border)] pb-3">
        <span className="font-mono-tech text-[11px] text-[var(--ink)]">KEY TERMS SUMMARY</span>
        <span className="font-mono-tech text-[10px] text-[var(--accent)]">READ BEFORE ADMIN ACTIONS</span>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <div className="font-mono-tech text-[10px] text-[var(--ink-muted)]">HUMAN-IN-THE-LOOP</div>
          <p className="mt-1 text-[14px] text-[var(--ink)]">
            You review and explicitly approve every Tier-2 system action before AegisPC executes it.
          </p>
        </div>
        <div>
          <div className="font-mono-tech text-[10px] text-[var(--ink-muted)]">AI ADVISORY ONLY</div>
          <p className="mt-1 text-[14px] text-[var(--ink)]">
            AI explanations are diagnostic assistance, not guaranteed error-free or certified IT advice.
          </p>
        </div>
        <div>
          <div className="font-mono-tech text-[10px] text-[var(--ink-muted)]">FLEET AUTHORIZATION</div>
          <p className="mt-1 text-[14px] text-[var(--ink)]">
            Only connect PCs you own or have explicit authority to administer.
          </p>
        </div>
        <div>
          <div className="font-mono-tech text-[10px] text-[var(--ink-muted)]">GOVERNING LAW</div>
          <p className="mt-1 text-[14px] text-[var(--ink)]">
            {SITE_CONFIG.governingLaw}. Provided &ldquo;AS IS&rdquo; without warranties.
          </p>
        </div>
      </div>
    </div>
  )

  return (
    <DocLayout
      docCode="DOC // TERMS-01"
      readTime="~6 MIN"
      eyebrow="Legal Terms"
      title="Terms of Service"
      accentWord="Service"
      lead="These terms govern your use of the AegisPC website, desktop Windows application, and optional cloud services. Because AegisPC can perform real system optimizations when you approve them, please read Section (03) carefully."
      toc={TOC}
      summaryBox={summaryBox}
    >
      <DocSection id="acceptance" index="01" title="Acceptance of Terms">
        <p>
          By accessing {SITE_CONFIG.url}, installing the AegisPC desktop application for Windows, or connecting to
          optional cloud services at {SITE_CONFIG.apiUrl}, you agree to be bound by these Terms of Service and our{' '}
          <Link to="/privacy" className="text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent)]">
            Privacy Policy
          </Link>
          . If you do not agree, do not install or use the Services.
        </p>
      </DocSection>

      <DocSection id="license" index="02" title="Software License & Open Source">
        <p>
          AegisPC is distributed with publicly available source code at{' '}
          <a
            href={SITE_CONFIG.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent)]"
          >
            {SITE_CONFIG.repoUrl}
          </a>
          . Your rights to inspect, copy, modify, or redistribute the desktop software are governed by the applicable
          open-source license file in that repository. Nothing in these Terms restricts rights granted under the
          applicable license.
        </p>
      </DocSection>

      <DocSection
        id="hitl-responsibility"
        index="03"
        title="System Privileges, Human-in-the-Loop (HITL) & User Responsibility"
        plainEnglish="AegisPC gives you powerful Windows maintenance tools behind strict safety gates—but when you click Approve & Execute, you own the decision. Always review the plan and keep backups of important files."
      >
        <p>
          AegisPC can operate in either <strong>Standard Mode</strong> or <strong>Administrator Mode</strong> and
          provides user-approved system actions, including clearing application caches, terminating processes,
          disabling startup entries, repairing packages via <code className="font-mono text-[14px]">winget</code>,
          adjusting power settings, running validated PowerShell commands, and sending approved remote management
          actions across a connected LAN Fleet Hub.
        </p>
        <p>
          Although AegisPC enforces layered engineering safeguards—including a Human-in-the-Loop single-use{' '}
          <code className="font-mono text-[14px]">approval_token</code>, a Protected Process Denylist, a 2-layer
          PowerShell AST guard, and automatic pre-change snapshots—<strong>you remain solely responsible</strong> for:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Carefully reviewing every Action Plan, proposed PowerShell command, and target process before clicking <strong>Approve &amp; Execute</strong>.</li>
          <li>Confirming whether Administrator Mode is appropriate for the task at hand.</li>
          <li>Maintaining independent backups of critical personal, business, or production data prior to performing system maintenance.</li>
        </ul>
      </DocSection>

      <DocSection
        id="ai-disclaimer"
        index="04"
        title="AI-Generated Diagnostics Disclaimer"
        plainEnglish="AI suggestions can occasionally be inaccurate or incomplete. Double-check critical steps before applying them to important machines."
      >
        <p>
          Diagnostic explanations, root-cause hypotheses, and proposed Action Plans generated by AI models are
          provided solely for informational and advisory purposes. AI output is probabilistic and is{' '}
          <strong>not guaranteed to be 100% accurate, complete, or free of error</strong>.
        </p>
        <p>
          AegisPC is not a substitute for certified enterprise IT engineering on mission-critical infrastructure,
          servers, medical devices, or regulated production systems.
        </p>
      </DocSection>

      <DocSection
        id="accounts-quotas"
        index="05"
        title="Accounts, Quotas & Fair Use"
      >
        <p>
          You may use AegisPC&apos;s desktop tools without an account in <strong>Guest Mode</strong>. When connecting to
          the optional Aegis Managed AI Gateway ({SITE_CONFIG.apiUrl}), Guests and <strong>Verified Accounts</strong>{' '}
          (signed in via Google OAuth) receive distinct daily usage quotas. Quotas, model availability, and rate
          limits may be adjusted at any time to preserve service stability.
        </p>
        <p>You agree <strong>not</strong> to:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Bypass rate limits, spoof credentials, or artificially rotate device identifiers to obtain extra quota.</li>
          <li>Scrape, flood, or launch denial-of-service (DDoS) attacks against {SITE_CONFIG.url} or {SITE_CONFIG.apiUrl}.</li>
          <li>Operate a commercial reverse proxy, reseller endpoint, or automated bot farm on top of the Aegis Managed AI Gateway.</li>
          <li>Use the Fleet Multi-PC Hub or Remote Phone Monitor on devices without the owner&apos;s lawful authorization.</li>
        </ul>
      </DocSection>

      <DocSection id="byok" index="06" title="Bring Your Own Key (BYOK) & Third-Party Providers">
        <p>
          If you configure a custom third-party AI API key (BYOK), requests route directly between your computer and
          that provider. All associated API billing, usage caps, uptime, and data privacy practices are governed
          exclusively by your agreement with that third-party provider.
        </p>
      </DocSection>

      <DocSection id="fleet-hub" index="07" title="Fleet Multi-PC Hub & Administration">
        <p>
          By enabling the Fleet Multi-PC Hub Host role, you represent and warrant that every connected Windows
          computer is either owned by you or falls under your explicit administrative authority (for example, a
          school computer lab, studio, or office fleet with appropriate user notice).
        </p>
        <p>
          Remote process actions should always be conducted transparently; AegisPC displays a mandatory client toast
          notification when remote actions such as End Task are executed.
        </p>
      </DocSection>

      <DocSection id="updates" index="08" title="Automatic Updates">
        <p>
          AegisPC supports automatic checking and installation of cryptographically verified updates delivered from
          GitHub Releases. You may disable automatic update checks at any time inside the application Settings.
        </p>
      </DocSection>

      <DocSection id="ip" index="09" title="Intellectual Property">
        <p>
          The AegisPC name, logo mark, visual identity, editorial documentation, and original website assets are
          protected under applicable copyright and trademark principles. Open-source code rights remain governed by
          the repository license.
        </p>
      </DocSection>

      <DocSection id="warranties" index="10" title='Disclaimer of Warranties ("AS IS")'>
        <p>
          TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THE SOFTWARE, WEBSITE, AND OPTIONAL CLOUD SERVICES ARE
          PROVIDED <strong>&ldquo;AS IS&rdquo;</strong> AND <strong>&ldquo;AS AVAILABLE&rdquo;</strong>, WITHOUT
          WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO MERCHANTABILITY, FITNESS FOR A
          PARTICULAR PURPOSE, NON-INFRINGEMENT, UNINTERRUPTED AVAILABILITY, OR ERROR-FREE OPERATION.
        </p>
      </DocSection>

      <DocSection id="liability" index="11" title="Limitation of Liability">
        <p>
          TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL THE AEGISPC MAINTAINERS OR
          CONTRIBUTORS BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR EXEMPLARY DAMAGES—INCLUDING
          LOSS OF DATA, SYSTEM DOWNTIME, HARDWARE FAILURE, OR BUSINESS INTERRUPTION—ARISING FROM YOUR USE OF THE
          SERVICES OR FROM ANY SYSTEM ACTION YOU REVIEWED AND APPROVED.
        </p>
      </DocSection>

      <DocSection id="governing-law" index="12" title="Termination, Governing Law & Contact">
        <p>
          We reserve the right to suspend or revoke access to optional cloud services ({SITE_CONFIG.apiUrl}) for
          material violations of these Terms or abuse of shared infrastructure. We may update these Terms from time to
          time by revising the Effective Date shown above.
        </p>
        <p>
          These Terms are governed by and construed in accordance with the laws of the{' '}
          <strong>{SITE_CONFIG.governingLaw}</strong>, without regard to conflict-of-law principles.
        </p>
        <p>
          Questions regarding these Terms may be directed to{' '}
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent)]"
          >
            {SITE_CONFIG.contactEmail}
          </a>
          .
        </p>
      </DocSection>
    </DocLayout>
  )
}
