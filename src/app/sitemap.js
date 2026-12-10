import { loadChampions, loadRunes } from '../lib/serverCatalog'
import { isPreview, mainPages, siteOrigin } from '../lib/seo'
import { getRunePathSlug, getRuneSlug } from '../views/RunesPage/runeRoutes'

export const dynamic = 'force-dynamic'

export default async function sitemap() {
  if (!siteOrigin || isPreview) return []

  const [champions, runes] = await Promise.allSettled([loadChampions(), loadRunes()])
  const paths = new Set(Object.keys(mainPages))

  for (const champion of champions.status === 'fulfilled' ? champions.value.champions : []) {
    paths.add(`/champions/${encodeURIComponent(champion.id)}`)
  }

  for (const path of runes.status === 'fulfilled' ? runes.value : []) {
    const url = `/runes/${getRunePathSlug(path)}`
    paths.add(url)

    for (const rune of path.slots.flatMap((slot) => slot.runes)) {
      paths.add(`${url}/${getRuneSlug(rune)}`)
    }
  }

  return [...paths].map((path) => ({ url: new URL(path, siteOrigin).href }))
}
