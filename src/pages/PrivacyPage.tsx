import { Link } from 'react-router-dom'
import { DocLayout, DocSection, type DocTocItem } from '../components/DocLayout'
import { SITE_CONFIG } from '../config/site'

const TOC: DocTocItem[] = [
  { id: 'scope', index: '01', title: 'Scope & Local-First' },
  { id: 'information-collected', index: '02', title: 'Information We Collect' },
  { id: 'google-limited-use', index: '03', title: 'Google API Limited Use' },
  { id: 'ai-diagnostics', index: '04', title: 'AI Diagnostics & Files' },
  { id: 'local-network', index: '05', title: 'Local Network Features' },
  { id: 'security-storage', index: '06', title: 'Security of Stored Data' },
  { id: 'retention', index: '07', title: 'Data Retention' },
  { id: 'rights-deletion', index: '08', title: 'Your Rights & Deletion' },
  { id: 'third-parties', index: '09', title: 'Third-Party Services' },
  { id: 'children', index: '10', title: "Children's Privacy" },
  { id: 'changes', index: '11', title: 'Policy Changes' },
  { id: 'contact', index: '12', title: 'Contact Information' },
]

export function PrivacyPage() {
  const summaryBox = (
    <div className="border border-[var(--border)] bg-[var(--surface)] p-6">
      <div className="mb-4 flex items-center justify-between border-b border-[var(--border)] pb-3">
        <span className="font-mono-tech text-[11px] text-[var(--ink)]">PRIVACY AT A GLANCE</span>
        <span className="font-mono-tech text-[10px] text-[#10b981]">LOCAL-FIRST BY DEFAULT</span>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <div className="font-mono-tech text-[10px] text-[var(--ink-muted)]">ACCOUNT REQUIREMENT</div>
          <p className="mt-1 text-[14px] text-[var(--ink)]">
            100% optional (Zero Login Wall). Core Windows tools run offline without sign-in.
          </p>
        </div>
        <div>
          <div className="font-mono-tech text-[10px] text-[var(--ink-muted)]">GOOGLE OAUTH SCOPES</div>
          <p className="mt-1 text-[14px] text-[var(--ink)]">
            Minimal only: <code className="font-mono text-xs">openid</code>,{' '}
            <code className="font-mono text-xs">email</code>, <code className="font-mono text-xs">profile</code>.
            Zero access to Gmail or Drive.
          </p>
        </div>
        <div>
          <div className="font-mono-tech text-[10px] text-[var(--ink-muted)]">NO SECRET SYNC</div>
          <p className="mt-1 text-[14px] text-[var(--ink)]">
            Custom API keys (BYOK), local PINs, passwords, and personal files never leave your PC.
          </p>
        </div>
        <div>
          <div className="font-mono-tech text-[10px] text-[var(--ink-muted)]">DATA DELETION</div>
          <p className="mt-1 text-[14px] text-[var(--ink)]">
            Revoke anytime or email{' '}
            <a href={`mailto:${SITE_CONFIG.privacyEmail}`} className="underline underline-offset-4">
              {SITE_CONFIG.privacyEmail}
            </a>{' '}
            (processed within 14 business days).
          </p>
        </div>
      </div>
    </div>
  )

  return (
    <DocLayout
      docCode="DOC // PRIVACY-01"
      readTime="~6 MIN"
      eyebrow="Legal & Privacy"
      title="Privacy Policy"
      accentWord="Policy"
      lead="AegisPC is built on a simple engineering rule: your operating system data belongs on your machine. This policy explains clearly what stays local, what minimal data optional cloud features touch, and how you stay in control."
      toc={TOC}
      summaryBox={summaryBox}
    >
      <DocSection
        id="scope"
        index="01"
        title="Scope & Local-First Principle"
        plainEnglish="Everything essential in AegisPC runs directly on your Windows PC and saves to a local SQLite database. Signing into an account is completely optional."
      >
        <p>
          This Privacy Policy applies to the AegisPC website ({SITE_CONFIG.url}), the AegisPC Windows desktop
          application, and the optional cloud backend services operated at{' '}
          <code className="font-mono text-[14px] text-[var(--ink)]">{SITE_CONFIG.apiUrl}</code> (collectively, the
          &ldquo;Services&rdquo;).
        </p>
        <p>
          AegisPC is architected as a <strong>local-first</strong> desktop application. Real-time system telemetry,
          running process lists, crash event readings, AI chat history, rollback snapshots, and execution audit logs
          are stored strictly on your local drive inside{' '}
          <code className="font-mono text-[14px] text-[var(--ink)]">%APPDATA%\AegisPC\aegis.db</code>.
        </p>
        <p>
          Account sign-in is <strong>100% optional</strong> (Zero Login Wall). You may use the Task Manager
          replacement, Floating Pill HUD, diagnostic engine, rollback manager, and local LAN Fleet Hub without
          providing an email address or creating an account.
        </p>
      </DocSection>

      <DocSection
        id="information-collected"
        index="02"
        title="Information We Collect"
        plainEnglish="We separate data into four strict buckets so you know exactly what stays on your PC and what touches our servers."
      >
        <p>
          Depending on which optional features you enable, the following categories of information may be processed:
        </p>

        <div className="my-6 overflow-x-auto border border-[var(--border)]">
          <table className="w-full border-collapse text-left text-[14px]">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--surface)] font-mono-tech text-[10px] text-[var(--ink-muted)]">
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">Data Elements</th>
                <th className="px-4 py-3 font-medium">Where Stored</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              <tr>
                <td className="px-4 py-3.5 font-medium text-[var(--ink)] align-top">
                  1. Local-Only System Data
                  <div className="mt-1 font-mono-tech text-[9px] text-[#10b981]">NEVER UPLOADED BY DEFAULT</div>
                </td>
                <td className="px-4 py-3.5 text-[var(--ink)]/80 align-top">
                  CPU, RAM, disk, network, and 5-layer thermal telemetry; Windows Event Viewer logs; hardware specs;
                  local SQLite chat history; rollback snapshots; audit logs.
                </td>
                <td className="px-4 py-3.5 font-mono text-[12px] text-[var(--ink-muted)] align-top">
                  Local PC only (%APPDATA%\AegisPC\aegis.db)
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-medium text-[var(--ink)] align-top">
                  2. Optional Google Sign-In
                  <div className="mt-1 font-mono-tech text-[9px] text-[var(--ink-muted)]">MINIMAL OAUTH SCOPES</div>
                </td>
                <td className="px-4 py-3.5 text-[var(--ink)]/80 align-top">
                  Only <code className="font-mono text-xs">openid</code>,{' '}
                  <code className="font-mono text-xs">email</code>, and{' '}
                  <code className="font-mono text-xs">profile</code>: Google User ID (
                  <code className="font-mono text-xs">sub</code>), email address, display name, and profile photo URL.
                  <strong> We do NOT access Gmail, Google Drive, Contacts, Calendar, or any other Google service.</strong>
                </td>
                <td className="px-4 py-3.5 font-mono text-[12px] text-[var(--ink-muted)] align-top">
                  api.aegispc.web.id
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-medium text-[var(--ink)] align-top">
                  3. Optional Cloud Sync &amp; Devices
                  <div className="mt-1 font-mono-tech text-[9px] text-[var(--ink-muted)]">NO SECRETS SYNCED</div>
                </td>
                <td className="px-4 py-3.5 text-[var(--ink)]/80 align-top">
                  UI preferences (theme, language, Floating Pill layout, Fleet watchlist), basic device metadata
                  (device label, OS version, AegisPC version), and sanitized rollback summary entries (with{' '}
                  <code className="font-mono text-xs">&lt;USER&gt;</code> masking).{' '}
                  <strong>
                    Custom API keys (BYOK), local network tokens, passwords, and personal files are NEVER synced to
                    the cloud.
                  </strong>
                </td>
                <td className="px-4 py-3.5 font-mono text-[12px] text-[var(--ink-muted)] align-top">
                  api.aegispc.web.id
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-medium text-[var(--ink)] align-top">
                  4. AI Gateway &amp; Anti-Abuse Logs
                  <div className="mt-1 font-mono-tech text-[9px] text-[var(--ink-muted)]">SHORT-TERM OPERATIONAL</div>
                </td>
                <td className="px-4 py-3.5 text-[var(--ink)]/80 align-top">
                  Account ID or anonymous device ID, token count and daily quota consumption, HTTP status codes,
                  request latency, and temporary in-memory IP address hashes for rate-limiting and abuse prevention.
                </td>
                <td className="px-4 py-3.5 font-mono text-[12px] text-[var(--ink-muted)] align-top">
                  api.aegispc.web.id
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection
        id="google-limited-use"
        index="03"
        title="Google API Services User Data Policy (Limited Use Disclosure)"
        plainEnglish="Data obtained from Google Sign-In is used exclusively to sign you in, sync optional settings, and manage your quota. Never sold, never used for ads, never used to train AI."
      >
        <p>
          AegisPC&apos;s use and transfer to any other app of information received from Google APIs will adhere to the{' '}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            target="_blank"
            rel="noreferrer"
            className="text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent)]"
          >
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Google account information (<code className="font-mono text-[14px]">sub</code>, email, display name, and
            avatar URL) is used solely for authentication, optional cross-device preference synchronization, and fair
            daily quota allocation on the Aegis Managed AI Gateway.
          </li>
          <li>We do not sell Google user data to third parties or data brokers.</li>
          <li>We do not use Google user data for targeted advertising, marketing profiling, or credit decisions.</li>
          <li>We do not use Google user data to train generalized AI or machine learning models.</li>
          <li>
            Human access to Google user data is strictly prohibited except with your explicit consent, for security
            investigation, or as required by applicable law.
          </li>
        </ul>
      </DocSection>

      <DocSection
        id="ai-diagnostics"
        index="04"
        title="How AI Diagnostics, PowerShell Inspection & Attachments Work"
        plainEnglish="Before sending a diagnostic question to an AI model, AegisPC strips your Windows username, masks secret-like strings, and blocks sensitive folders like .ssh and .env."
      >
        <p>
          When you ask AegisPC to diagnose an issue or run an automated investigation, the desktop client performs
          local privacy sanitization before transmitting diagnostic context:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Path Privacy Masking:</strong> Local user profile directories are normalized to{' '}
            <code className="font-mono text-[14px]">C:\Users\&lt;USER&gt;\...</code>.
          </li>
          <li>
            <strong>Secret Redaction:</strong> Patterns resembling API keys, bearer tokens, passwords, or private keys
            are automatically replaced with <code className="font-mono text-[14px]">&lt;REDACTED&gt;</code>.
          </li>
          <li>
            <strong>Hardware Anonymization:</strong> Windows <code className="font-mono text-[14px]">Device ID</code>{' '}
            and <code className="font-mono text-[14px]">Product ID</code> fields are stripped from hardware profiles
            shared with the language model.
          </li>
          <li>
            <strong>Secret Path Guard:</strong> Diagnostic inspection tools explicitly block access to sensitive
            directories and files, including <code className="font-mono text-[14px]">.ssh</code>,{' '}
            <code className="font-mono text-[14px]">.env</code>, and browser credential stores.
          </li>
        </ul>
        <p>
          <strong>Multimodal Attachments:</strong> When you voluntarily attach files to AI chat, documents (
          <code className="font-mono text-[14px]">.pdf</code>, <code className="font-mono text-[14px]">.docx</code>,{' '}
          <code className="font-mono text-[14px]">.xlsx</code>, <code className="font-mono text-[14px]">.md</code>,{' '}
          <code className="font-mono text-[14px]">.txt</code>) have their text extracted locally on your PC; images
          are compressed locally; and videos are sampled locally into a small set of representative keyframes before
          submission.
        </p>
        <p>
          <strong>Upstream Inference Routing:</strong> Sanitized prompts and diagnostic tool outputs are forwarded
          either to the Aegis Managed AI Gateway ({SITE_CONFIG.apiUrl}) and its upstream LLM inference provider, or
          directly to the third-party provider you configure if you enable <strong>Custom AI Provider (BYOK)</strong>.
          Please avoid attaching highly confidential documents, passwords, or regulated personal records to AI chat.
        </p>
      </DocSection>

      <DocSection
        id="local-network"
        index="05"
        title="Local Network Features (Fleet Hub & Remote Phone Monitor)"
        plainEnglish="Fleet Multi-PC Hub and Remote Phone Monitor stay inside your own LAN. Traffic does not route through AegisPC cloud servers."
      >
        <p>
          AegisPC&apos;s Fleet Multi-PC Hub communicates exclusively across your local area network (LAN) using{' '}
          <code className="font-mono text-[14px]">TCP 19430</code> for telemetry and control and{' '}
          <code className="font-mono text-[14px]">UDP 19431</code> for local beacon discovery. Sessions are protected
          by a 6-digit Join Code / PIN and mutual role lock.
        </p>
        <p>
          Remote Phone Monitor likewise runs on your local LAN by default (unless you explicitly choose to expose it
          through your own external tunnel such as Cloudflare Tunnel). Neither feature transmits telemetry through
          AegisPC&apos;s cloud backend.
        </p>
      </DocSection>

      <DocSection
        id="security-storage"
        index="06"
        title="Security of Stored Credentials & Data"
        plainEnglish="Local tokens are locked to your Windows user account via DPAPI, cloud traffic is encrypted via TLS Full Strict, and updates are cryptographically signed."
      >
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Windows DPAPI Encryption:</strong> Local session tokens and sensitive credentials stored on
            Windows are encrypted with Win32 Data Protection API (
            <code className="font-mono text-[14px]">CryptProtectData</code>), binding them to your OS user profile.
          </li>
          <li>
            <strong>Transport Encryption:</strong> All communication with {SITE_CONFIG.url} and {SITE_CONFIG.apiUrl}{' '}
            is protected via HTTPS/TLS (Full Strict mode) through Cloudflare and Let&apos;s Encrypt certificates.
          </li>
          <li>
            <strong>Isolated Local Storage:</strong> Diagnostic history and rollback records remain in a local SQLite
            WAL database under your Windows user profile directory.
          </li>
          <li>
            <strong>Signed In-App Updates:</strong> Automatic desktop updates are verified cryptographically prior to
            installation. See our{' '}
            <Link to="/security" className="text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent)]">
              Security Architecture
            </Link>{' '}
            page for complete engineering details.
          </li>
        </ul>
      </DocSection>

      <DocSection
        id="retention"
        index="07"
        title="Data Retention"
      >
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Local Desktop Data:</strong> Retained on your device until you clear history in Settings, delete{' '}
            <code className="font-mono text-[14px]">%APPDATA%\AegisPC\aegis.db</code>, or uninstall AegisPC.
          </li>
          <li>
            <strong>Cloud Sync &amp; Connected Devices:</strong> Retained while your optional account remains active.
            Individual connected devices can be revoked immediately from Settings.
          </li>
          <li>
            <strong>AI Gateway Usage &amp; Rate-Limit Logs:</strong> Retained for short-term operational periods
            solely to enforce daily quotas, diagnose outages, and prevent service abuse.
          </li>
        </ul>
      </DocSection>

      <DocSection
        id="rights-deletion"
        index="08"
        title="Your Rights & Data Deletion"
        plainEnglish="You can export local data, disconnect devices, revoke Google access, or request full cloud account deletion anytime."
      >
        <p>Depending on your jurisdiction, you have the right to access, export, correct, or delete your data:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Export Local Profile:</strong> Export your local AegisPC configuration and diagnostic summary as
            JSON directly inside the desktop app.
          </li>
          <li>
            <strong>Remove Device / Sign Out:</strong> Revoke active device sessions inside Settings at any time.
          </li>
          <li>
            <strong>Revoke Google OAuth Consent:</strong> Disconnect AegisPC anytime at{' '}
            <a
              href="https://myaccount.google.com/permissions"
              target="_blank"
              rel="noreferrer"
              className="text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent)]"
            >
              myaccount.google.com/permissions
            </a>
            .
          </li>
          <li>
            <strong>Permanent Cloud Account Deletion:</strong> Email{' '}
            <a
              href={`mailto:${SITE_CONFIG.privacyEmail}?subject=Account%20Deletion%20Request`}
              className="text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent)]"
            >
              {SITE_CONFIG.privacyEmail}
            </a>{' '}
            from your registered account address with the subject line &ldquo;Account Deletion Request&rdquo;. Verified
            requests to delete your account record, connected devices, and synced cloud preferences are processed
            within <strong>14 business days</strong>.
          </li>
        </ul>
      </DocSection>

      <DocSection
        id="third-parties"
        index="09"
        title="Third-Party Services & Infrastructure"
      >
        <p>AegisPC relies on the following third-party infrastructure providers to deliver optional services:</p>
        <div className="my-4 overflow-x-auto border border-[var(--border)]">
          <table className="w-full border-collapse text-left text-[14px]">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--surface)] font-mono-tech text-[10px] text-[var(--ink-muted)]">
                <th className="px-4 py-3 font-medium">Provider</th>
                <th className="px-4 py-3 font-medium">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              <tr>
                <td className="px-4 py-3 font-medium text-[var(--ink)]">Google OAuth</td>
                <td className="px-4 py-3 text-[var(--ink)]/80">Optional sign-in authentication (openid, email, profile)</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-[var(--ink)]">Vercel</td>
                <td className="px-4 py-3 text-[var(--ink)]/80">Static hosting and global edge delivery for aegispc.web.id</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-[var(--ink)]">Cloudflare</td>
                <td className="px-4 py-3 text-[var(--ink)]/80">DNS resolution, TLS termination, and network edge protection</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-[var(--ink)]">Cloud Backend ({SITE_CONFIG.apiUrl})</td>
                <td className="px-4 py-3 text-[var(--ink)]/80">Optional account sync, device registry, and AI gateway quota management</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-[var(--ink)]">GitHub Releases</td>
                <td className="px-4 py-3 text-[var(--ink)]/80">Installer hosting and signed auto-update distribution</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-[var(--ink)]">Upstream AI Inference Providers</td>
                <td className="px-4 py-3 text-[var(--ink)]/80">LLM processing for sanitized diagnostic prompts (or your chosen BYOK provider)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection id="children" index="10" title="Children's Privacy">
        <p>
          AegisPC is not directed to children under 13 years of age (or the applicable minimum age of digital consent
          in your country). We do not knowingly collect personal information from children. If you believe a child has
          provided personal data to our cloud services, contact{' '}
          <a
            href={`mailto:${SITE_CONFIG.privacyEmail}`}
            className="text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent)]"
          >
            {SITE_CONFIG.privacyEmail}
          </a>{' '}
          and we will promptly delete it.
        </p>
      </DocSection>

      <DocSection id="changes" index="11" title="Changes to This Policy">
        <p>
          We may update this Privacy Policy as AegisPC evolves or legal requirements change. Whenever we make
          material updates, we will revise the &ldquo;Effective Date&rdquo; and document version at the top of this
          page. Continued use of optional cloud services after an update constitutes acceptance of the revised policy.
        </p>
      </DocSection>

      <DocSection id="contact" index="12" title="Contact Information">
        <p>
          For privacy questions, Google OAuth verification inquiries, or data deletion requests, contact us at{' '}
          <a
            href={`mailto:${SITE_CONFIG.privacyEmail}`}
            className="text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent)]"
          >
            {SITE_CONFIG.privacyEmail}
          </a>{' '}
          or visit our{' '}
          <Link to="/support" className="text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent)]">
            Support &amp; FAQ
          </Link>{' '}
          center.
        </p>
      </DocSection>
    </DocLayout>
  )
}
