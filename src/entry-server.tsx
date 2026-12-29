import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { App } from './App'
import { getSeoForPath, type SeoMeta } from './data/seoData'

export function render(url: string): { html: string; seo: SeoMeta } {
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>
  )
  const seo = getSeoForPath(url)
  return { html, seo }
}
