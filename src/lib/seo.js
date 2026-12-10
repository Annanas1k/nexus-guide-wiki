import { env } from 'node:process'

export const siteName = 'Nexus Guide'

export const siteOrigin = env.SITE_URL || 'https://nexusguide.vercel.app'

export const isPreview = env.VERCEL_ENV === 'preview'

export function pageMetadata(path, title, description) {
  const socialTitle = `${title} | ${siteName}`
  const url = siteOrigin && new URL(path, siteOrigin).href
  const image = siteOrigin && new URL('/icon.png', siteOrigin).href

  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    robots: isPreview ? { index: false } : undefined,
    openGraph: {
      type: 'website',
      siteName,
      locale: 'en_US',
      title: socialTitle,
      description,
      url,
      images: image ? [{ url: image, width: 1254, height: 1254, alt: siteName }] : undefined,
    },
    twitter: { card: 'summary', title: socialTitle, description, images: image ? [image] : undefined },
  }
}

export const mainPages = {
  '/': pageMetadata(
    '/',
    'League of Legends Wiki',
    'Explore League of Legends champions, abilities, skins, items, and rune paths in Nexus Guide, an independent fan wiki.',
  ),
  '/champions': pageMetadata(
    '/champions',
    'League of Legends Champions',
    'Browse League of Legends champions and explore their abilities, skins, stats, and lore.',
  ),
  '/items': pageMetadata(
    '/items',
    'League of Legends Items',
    'Browse League of Legends items by category, compare gold costs, and explore item recipes and components.',
  ),
  '/runes': pageMetadata(
    '/runes',
    'League of Legends Runes',
    'Explore the five League of Legends rune paths, their keystones, and the effects of individual runes.',
  ),
}
