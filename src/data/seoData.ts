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

const WEBSITE_SCHEMA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_CONFIG.name,
  url: SITE_CONFIG.url,
  description:
    'Autonomous Windows IT support agent, AI PC diagnostics, Task Manager alternative, and Human-in-the-Loop system repair.',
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
  softwareVersion: '1.0.0',
  description:
    'Autonomous Windows 10/11 diagnostics and AI PC support agent with native Rust telemetry, crash log analyzer, Human-in-the-Loop system repair, and LAN multi-PC fleet monitoring.',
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

function breadcrumb(name: string, path: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL_BASE}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name,
        item: `${SITE_URL_BASE}${path}`,
      },
    ],
  }
}

const SITE_URL_BASE = SITE_CONFIG.url

export const SEO_BY_ROUTE: Record<string, SeoMeta> = {
  '/': {
    title: 'AegisPC — Autonomous Windows IT Support & AI Diagnostics',
    description:
      'Free Windows 10/11 AI PC support agent and Task Manager alternative with native Rust telemetry, crash log analyzer, HITL system repair, and one-click rollback.',
    canonicalPath: '/',
    ogType: 'website',
    jsonLd: [WEBSITE_SCHEMA, ORGANIZATION_SCHEMA, SOFTWARE_APP_SCHEMA],
  },
  '/download': {
    title: 'Download AegisPC for Windows 10/11 — Free Installer',
    description:
      'Download the latest AegisPC x64 installer for Windows 10/11. Review system specs, SmartScreen verification steps, and Standard vs Administrator mode features.',
    canonicalPath: '/download',
    ogType: 'website',
    jsonLd: [ORGANIZATION_SCHEMA, SOFTWARE_APP_SCHEMA, breadcrumb('Download', '/download')],
  },
  '/security': {
    title: 'AegisPC Security — HITL Guardrails & AST Safety Engine',
    description:
      'Learn how AegisPC secures Windows 10/11 diagnostics with 10-state HITL approval tokens, 2-layer PowerShell AST guards, process denylists, DPAPI, and signed updates.',
    canonicalPath: '/security',
    ogType: 'article',
    jsonLd: [ORGANIZATION_SCHEMA, breadcrumb('Security', '/security')],
  },
  '/changelog': {
    title: 'AegisPC Changelog — Windows App Releases & Notes',
    description:
      'Follow AegisPC release notes, crash log analyzer improvements, LAN multi-PC fleet monitoring updates, and security hardening synced live from GitHub Releases.',
    canonicalPath: '/changelog',
    ogType: 'website',
    jsonLd: [ORGANIZATION_SCHEMA, breadcrumb('Changelog', '/changelog')],
  },
  '/support': {
    title: 'AegisPC Support & FAQ — Setup, SmartScreen & Fleet Help',
    description:
      'Find answers on installing AegisPC on Windows, SmartScreen prompts, optional Google Sign-In, AI quotas, LAN multi-PC fleet monitoring ports, and account deletion.',
    canonicalPath: '/support',
    ogType: 'website',
    jsonLd: [ORGANIZATION_SCHEMA, FAQ_PAGE_SCHEMA, breadcrumb('Support', '/support')],
  },
  '/privacy': {
    title: 'AegisPC Privacy Policy — Local-First Windows Data Safety',
    description:
      'Read how AegisPC protects your privacy with local-first SQLite storage, minimal Google OAuth scopes (openid, email, profile), path masking, and easy data deletion.',
    canonicalPath: '/privacy',
    ogType: 'article',
    jsonLd: [ORGANIZATION_SCHEMA, breadcrumb('Privacy Policy', '/privacy')],
  },
  '/terms': {
    title: 'AegisPC Terms of Service — HITL, Admin & Fleet Rules',
    description:
      'Review the Terms of Service for AegisPC Windows diagnostics, Human-in-the-Loop system repair, AI advisory disclaimers, BYOK providers, and LAN multi-PC fleet use.',
    canonicalPath: '/terms',
    ogType: 'article',
    jsonLd: [ORGANIZATION_SCHEMA, breadcrumb('Terms of Service', '/terms')],
  },
  '/account': {
    title: 'Account Portal — AegisPC Cloud & Devices',
    description:
      'Manage your optional AegisPC account, daily Managed AI quota, connected Windows devices, cloud preference backups, and sign-in settings.',
    canonicalPath: '/account',
    ogType: 'website',
    noindex: true,
    jsonLd: [ORGANIZATION_SCHEMA],
  },
  '/404': {
    title: '404 — Page Not Found | AegisPC',
    description:
      'The requested page could not be found on aegispc.web.id. Return to the AegisPC overview or download the latest Windows 10/11 diagnostics installer.',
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
