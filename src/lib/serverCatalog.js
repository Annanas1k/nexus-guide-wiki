import { cache } from 'react'
import { defaultLocale, supportedLocales } from '../i18n'
import { fetchChampionDetails, fetchChampions, fetchRunes, getLatestVersion, toRiotLocale } from '../services/api'
import { getRunePathSlug, getRuneSlug, readRuneSlug, toRuneSlug } from '../views/RunesPage/runeRoutes'

const requestOptions = () => ({ next: { revalidate: 3600 }, signal: AbortSignal.timeout(4000) })
const defaultRiotLocale = toRiotLocale(defaultLocale)

const loadVersion = cache(async () => {
  const version = await getLatestVersion(requestOptions())
  if (!version) throw new Error('Data Dragon did not return a catalog version')
  return version
})

export const loadChampions = cache(async () => {
  const version = await loadVersion()
  const champions = await fetchChampions(version, defaultRiotLocale, requestOptions())
  return { version, champions: Object.values(champions) }
})

export const loadChampion = cache(async (id) => {
  const { version, champions } = await loadChampions()
  if (!champions.some((champion) => champion.id === id)) return null

  const champion = await fetchChampionDetails(version, id, defaultRiotLocale, requestOptions())
  if (!champion) throw new Error('Data Dragon did not return the listed champion')
  return { version, champion }
})

export const loadRunes = cache(async (locale = defaultLocale) => {
  const version = await loadVersion()
  const paths = await fetchRunes(version, toRiotLocale(locale), requestOptions())
  if (!Array.isArray(paths)) throw new Error('Data Dragon returned an invalid rune catalog')
  return paths
})

function findRuneRoute(paths, pathSlug, runeSlug) {
  const path = paths.find((entry) =>
    getRunePathSlug(entry) === pathSlug || String(entry.id) === pathSlug || toRuneSlug(entry.name) === pathSlug,
  )
  if (!path) return null
  if (runeSlug === undefined) return { path, rune: null }

  const rune = path.slots.flatMap((slot) => slot.runes).find((entry) => getRuneSlug(entry) === runeSlug)
  return rune ? { path, rune } : null
}

export const loadRuneRoute = cache(async (pathId, runeName) => {
  const pathSlug = readRuneSlug(pathId)
  const runeSlug = readRuneSlug(runeName)
  if (!pathSlug || (runeName !== undefined && !runeSlug)) return null

  const paths = await loadRunes()
  const route = findRuneRoute(paths, pathSlug, runeSlug)
  if (route) return { paths, ...route }

  // Older links used the translated rune name in the URL.
  const translations = await Promise.allSettled(
    supportedLocales.filter((locale) => locale !== defaultLocale).map((locale) => loadRunes(locale)),
  )

  for (const translation of translations) {
    if (translation.status !== 'fulfilled') continue
    const localized = findRuneRoute(translation.value, pathSlug, runeSlug)
    if (!localized) continue

    const path = paths.find((entry) => entry.id === localized.path.id)
    const rune = path?.slots.flatMap((slot) => slot.runes).find((entry) => entry.id === localized.rune?.id)
    if (path && (!localized.rune || rune)) return { paths, path, rune }
  }

  const failure = translations.find((translation) => translation.status === 'rejected')
  if (failure) throw failure.reason
  return null
})
