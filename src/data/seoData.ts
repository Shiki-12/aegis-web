import { SITE_CONFIG } from '../config/site'
import { dictionaries, type Messages } from '../i18n'

export interface SeoMeta {
  title: string
  description: string
  canonicalPath: string
  ogType?: 'website' | 'article'
  noindex?: boolean
  jsonLd: Array<Record<string, unknown>>
}

const SITE_URL_BASE = SITE_CONFIG.url

function websiteSchema(copy: Messages): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    description: copy.seo.orgDesc,
  }
}

function organizationSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/logo.png`,
    email: SITE_CONFIG.contactEmail,
    sameAs: [SITE_CONFIG.repoUrl],
  }
}

function softwareAppSchema(copy: Messages): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    downloadUrl: `${SITE_CONFIG.url}/download`,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Windows 10, Windows 11, Android',
    softwareVersion: SITE_CONFIG.version.replace(/^v/, ''),
    description: copy.seo.softwareDesc,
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
}

function faqPageSchema(copy: Messages): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: copy.support.faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer.replaceAll('{email}', SITE_CONFIG.contactEmail),
      },
    })),
  }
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

export function getSeoForPath(pathname: string, copy: Messages = dictionaries.en): SeoMeta {
  const normalized = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/'
  const org = organizationSchema()
  const software = softwareAppSchema(copy)

  const routes: Record<string, SeoMeta> = {
    '/': {
      title: copy.seo.homeTitle,
      description: copy.seo.homeDesc,
      canonicalPath: '/',
      ogType: 'website',
      jsonLd: [websiteSchema(copy), org, software],
    },
    '/download': {
      title: copy.seo.downloadTitle,
      description: copy.seo.downloadDesc,
      canonicalPath: '/download',
      ogType: 'website',
      jsonLd: [org, software, breadcrumb(copy.header.nav.download, '/download')],
    },
    '/security': {
      title: copy.seo.securityTitle,
      description: copy.seo.securityDesc,
      canonicalPath: '/security',
      ogType: 'article',
      jsonLd: [org, breadcrumb(copy.header.nav.security, '/security')],
    },
    '/changelog': {
      title: copy.seo.changelogTitle,
      description: copy.seo.changelogDesc,
      canonicalPath: '/changelog',
      ogType: 'website',
      jsonLd: [org, breadcrumb(copy.header.nav.changelog, '/changelog')],
    },
    '/support': {
      title: copy.seo.supportTitle,
      description: copy.seo.supportDesc,
      canonicalPath: '/support',
      ogType: 'website',
      jsonLd: [org, faqPageSchema(copy), breadcrumb(copy.header.nav.support, '/support')],
    },
    '/privacy': {
      title: copy.seo.privacyTitle,
      description: copy.seo.privacyDesc,
      canonicalPath: '/privacy',
      ogType: 'article',
      jsonLd: [org, breadcrumb(copy.header.nav.privacy, '/privacy')],
    },
    '/terms': {
      title: copy.seo.termsTitle,
      description: copy.seo.termsDesc,
      canonicalPath: '/terms',
      ogType: 'article',
      jsonLd: [org, breadcrumb(copy.header.nav.terms, '/terms')],
    },
    '/account': {
      title: copy.seo.accountTitle,
      description: copy.seo.accountDesc,
      canonicalPath: '/account',
      ogType: 'website',
      noindex: true,
      jsonLd: [org],
    },
    '/404': {
      title: copy.seo.notFoundTitle,
      description: copy.seo.notFoundDesc,
      canonicalPath: '/404',
      ogType: 'website',
      noindex: true,
      jsonLd: [org],
    },
  }

  return routes[normalized] ?? routes['/404']
}

export const SEO_BY_ROUTE: Record<string, SeoMeta> = {
  '/': getSeoForPath('/'),
  '/download': getSeoForPath('/download'),
  '/security': getSeoForPath('/security'),
  '/changelog': getSeoForPath('/changelog'),
  '/support': getSeoForPath('/support'),
  '/privacy': getSeoForPath('/privacy'),
  '/terms': getSeoForPath('/terms'),
  '/account': getSeoForPath('/account'),
  '/404': getSeoForPath('/404'),
}
