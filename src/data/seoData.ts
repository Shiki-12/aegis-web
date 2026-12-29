import { SITE_CONFIG } from '../config/site'
import { FAQ_ITEMS } from './faqData'

export interface SeoMeta {
  title: string
  description: string
  canonicalPath: string
  ogType?: 'website' | 'article'
  noindex?: boolean
  jsonLd: Array<Record<string, unknown>>
}

const ORGANIZATION_SCHEMA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_CONFIG.name,
  url: SITE_CONFIG.url,
  logo: `${SITE_CONFIG.url}/logo.png`,
  email: SITE_CONFIG.contactEmail,
  sameAs: [SITE_CONFIG.repoUrl],
}

const SOFTWARE_APP_SCHEMA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: SITE_CONFIG.name,
  url: SITE_CONFIG.url,
  downloadUrl: `${SITE_CONFIG.url}/download`,
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Windows 10, Windows 11',
  softwareVersion: '0.7.0',
  description:
    'Autonomous Windows self-healing and performance agent with native Rust telemetry, plain-language AI diagnostics, Human-in-the-Loop approval, and one-click rollback.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  publisher: {
    '@type': 'Organization',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
  },
}

const FAQ_PAGE_SCHEMA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
}

export const SEO_BY_ROUTE: Record<string, SeoMeta> = {
  '/': {
    title: 'AegisPC — Autonomous Windows Self-Healing & Performance Agent',
    description:
      'Native Rust telemetry, plain-language AI diagnostics, Human-in-the-Loop approval, and one-click rollback for Windows 10/11.',
    canonicalPath: '/',
    ogType: 'website',
    jsonLd: [ORGANIZATION_SCHEMA, SOFTWARE_APP_SCHEMA],
  },
  '/privacy': {
    title: 'Privacy Policy — AegisPC',
    description:
      'How AegisPC protects your privacy with local-first SQLite storage, minimal Google OAuth scopes (openid, email, profile), path sanitization, and transparent data deletion.',
    canonicalPath: '/privacy',
    ogType: 'article',
    jsonLd: [ORGANIZATION_SCHEMA],
  },
  '/terms': {
    title: 'Terms of Service — AegisPC',
    description:
      'Terms governing use of the AegisPC Windows desktop application, Human-in-the-Loop system actions, optional cloud services, BYOK providers, and Fleet Multi-PC Hub.',
    canonicalPath: '/terms',
    ogType: 'article',
    jsonLd: [ORGANIZATION_SCHEMA],
  },
  '/security': {
    title: 'Security & Safety Architecture — AegisPC',
    description:
      'Explore AegisPC’s defense-in-depth engineering: 10-state HITL approval tokens, 2-layer PowerShell AST guard, protected process denylist, Win32 DPAPI, and minisign updates.',
    canonicalPath: '/security',
    ogType: 'article',
    jsonLd: [ORGANIZATION_SCHEMA],
  },
  '/download': {
    title: 'Download AegisPC for Windows — Latest Installer & Guide',
    description:
      'Download the latest AegisPC x64 Windows installer, review system requirements, Windows SmartScreen verification steps, and Standard vs Administrator mode capabilities.',
    canonicalPath: '/download',
    ogType: 'website',
    jsonLd: [ORGANIZATION_SCHEMA, SOFTWARE_APP_SCHEMA],
  },
  '/changelog': {
    title: 'Changelog & Release Notes — AegisPC',
    description:
      'Track AegisPC releases, security hardening milestones, Fleet Multi-PC Hub updates, and desktop performance improvements directly from GitHub Releases.',
    canonicalPath: '/changelog',
    ogType: 'website',
    jsonLd: [ORGANIZATION_SCHEMA],
  },
  '/support': {
    title: 'Support & FAQ — AegisPC Help Center',
    description:
      'Answers to common questions about installing AegisPC, SmartScreen, Google Sign-In, AI quotas, Fleet LAN ports (TCP 19430 / UDP 19431), rollback, and account deletion.',
    canonicalPath: '/support',
    ogType: 'website',
    jsonLd: [ORGANIZATION_SCHEMA, FAQ_PAGE_SCHEMA],
  },
  '/404': {
    title: '404 — Route Not Found | AegisPC',
    description: 'The requested page could not be found on aegispc.web.id.',
    canonicalPath: '/404',
    ogType: 'website',
    noindex: true,
    jsonLd: [ORGANIZATION_SCHEMA],
  },
}

export function getSeoForPath(pathname: string): SeoMeta {
  const normalized = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/'
  return SEO_BY_ROUTE[normalized] ?? SEO_BY_ROUTE['/404']
}
