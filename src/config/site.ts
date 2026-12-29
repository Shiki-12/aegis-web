/**
 * Central site configuration for AegisPC Web.
 * Update contact email, domain, API endpoint, or repository links here in ONE place.
 */

export const SITE_CONTACT_EMAIL = 'support@aegispc.web.id'
export const API_BASE_URL =
  import.meta.env.VITE_AEGIS_API_URL || 'https://api.aegispc.web.id'

export const SITE_CONFIG = {
  name: 'AegisPC',
  version: 'v1.0.0',
  tagline: 'Autonomous Windows Self-Healing & Performance Agent',
  url: 'https://aegispc.web.id',
  apiUrl: API_BASE_URL,
  repoUrl: 'https://github.com/shiki-12/aegis-pc',
  releasesUrl: 'https://github.com/shiki-12/aegis-pc/releases/latest',
  issuesUrl: 'https://github.com/shiki-12/aegis-pc/issues',
  securityAdvisoriesUrl: 'https://github.com/shiki-12/aegis-pc/security/advisories/new',
  ogImage: 'https://aegispc.web.id/og-image.png',

  // Update this single constant (SITE_CONTACT_EMAIL above) to change all contact emails.
  contactEmail: SITE_CONTACT_EMAIL,
  privacyEmail: SITE_CONTACT_EMAIL,
  securityEmail: SITE_CONTACT_EMAIL,

  // Legal document metadata
  effectiveDate: 'December 30, 2026',
  effectiveDateIso: '2026-12-30',
  docVersion: '1.0',
  governingLaw: 'Republic of Indonesia',
} as const

export const SITE_ROUTES = [
  '/',
  '/privacy',
  '/terms',
  '/security',
  '/download',
  '/changelog',
  '/support',
] as const

export type SiteRoutePath = (typeof SITE_ROUTES)[number]
