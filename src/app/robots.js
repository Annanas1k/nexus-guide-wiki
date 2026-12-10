import { isPreview, siteOrigin } from '../lib/seo'

export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: siteOrigin && !isPreview
      ? new URL('/sitemap.xml', siteOrigin).href
      : undefined,
  }
}
