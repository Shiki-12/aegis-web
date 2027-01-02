import { useEffect } from 'react'
import { SITE_CONFIG } from '../config/site'
import { useLanguage } from '../contexts/LanguageContext'
import { getSeoForPath } from '../data/seoData'

interface SeoHeadProps {
  pathname: string
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setLinkCanonical(href: string) {
  let el = document.querySelector('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export function SeoHead({ pathname }: SeoHeadProps) {
  const { t } = useLanguage()

  useEffect(() => {
    const seo = getSeoForPath(pathname, t)
    const canonicalUrl =
      seo.canonicalPath === '/' ? `${SITE_CONFIG.url}/` : `${SITE_CONFIG.url}${seo.canonicalPath}`

    document.title = seo.title
    setMetaTag('name', 'description', seo.description)
    setMetaTag('name', 'robots', seo.noindex ? 'noindex, follow' : 'index, follow')
    setLinkCanonical(canonicalUrl)

    setMetaTag('property', 'og:type', seo.ogType ?? 'website')
    setMetaTag('property', 'og:url', canonicalUrl)
    setMetaTag('property', 'og:site_name', SITE_CONFIG.name)
    setMetaTag('property', 'og:title', seo.title)
    setMetaTag('property', 'og:description', seo.description)
    setMetaTag('property', 'og:image', SITE_CONFIG.ogImage)

    setMetaTag('name', 'twitter:card', 'summary_large_image')
    setMetaTag('name', 'twitter:url', canonicalUrl)
    setMetaTag('name', 'twitter:title', seo.title)
    setMetaTag('name', 'twitter:description', seo.description)
    setMetaTag('name', 'twitter:image', SITE_CONFIG.ogImage)

    document.querySelectorAll('script[data-aegis-jsonld="true"]').forEach((node) => node.remove())
    seo.jsonLd.forEach((schema) => {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.setAttribute('data-aegis-jsonld', 'true')
      script.textContent = JSON.stringify(schema)
      document.head.appendChild(script)
    })
  }, [pathname, t])

  return null
}
