import { getRunePathSlug, getRuneSlug } from '../views/RunesPage/runeRoutes'
import { pageMetadata } from './seo'

export function runeMetadata(path, rune) {
  const url = `/runes/${getRunePathSlug(path)}`

  if (rune) {
    return pageMetadata(
      `${url}/${getRuneSlug(rune)}`,
      `${rune.name} Rune`,
      `Learn how ${rune.name} works in League of Legends and explore the ${path.name} rune path.`,
    )
  }

  return pageMetadata(url, `${path.name} Runes`, `Explore the keystones and runes in the ${path.name} path for League of Legends.`)
}
