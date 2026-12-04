'use client'

import { create } from 'zustand'
import { fetchChampions, fetchItems, fetchItemsTree, fetchRunes, getLatestVersion } from '../services/api'

const emptyCatalog = { champions: [], items: {}, itemTree: [], runes: [], version: null }
const riotLocales = { en: 'en_US', ro: 'ro_RO', ru: 'ru_RU' }

function readCache(locale, version) {
  try {
    const cached = JSON.parse(localStorage.getItem(`riot_catalog_${locale}`))
    if (cached?.version === version) return cached

    if (localStorage.getItem('riot_version') !== version) return null
    const champions = JSON.parse(localStorage.getItem(`champions_data_${locale}`))
    const items = JSON.parse(localStorage.getItem(`items_data_${locale}`))
    const itemTree = JSON.parse(localStorage.getItem(`items_tree_data_${locale}`))
    const runes = JSON.parse(localStorage.getItem(`runes_data_${locale}`))

    return Array.isArray(champions) && items && Array.isArray(itemTree) && Array.isArray(runes)
      ? { champions, items, itemTree, runes, version }
      : null
  } catch {
    return null
  }
}

function writeCache(locale, catalog) {
  try {
    localStorage.setItem(`riot_catalog_${locale}`, JSON.stringify(catalog))
  } catch {
    // The fetched catalog remains available when browser storage is full or disabled.
  }
}

export const useCatalogStore = create((set) => {
  let activeRequest = null

  return {
    ...emptyCatalog,
    loading: true,

    async loadCatalog(locale) {
      const riotLocale = riotLocales[locale] ?? riotLocales.en
      if (activeRequest?.locale === riotLocale) return

      const request = { locale: riotLocale }
      activeRequest = request
      set({ loading: true })

      try {
        const version = await getLatestVersion()
        if (activeRequest !== request) return
        if (!version) throw new Error('Data Dragon did not return a catalog version')

        let catalog = readCache(riotLocale, version)
        if (!catalog) {
          const [champions, items, itemTree, runes] = await Promise.all([
            fetchChampions(version, riotLocale),
            fetchItems(version, riotLocale),
            fetchItemsTree(version, riotLocale),
            fetchRunes(version, riotLocale),
          ])

          if (activeRequest !== request) return
          catalog = { champions: Object.values(champions), items, itemTree, runes, version }
        }

        writeCache(riotLocale, catalog)
        set({ ...catalog, loading: false })
      } catch (error) {
        if (activeRequest !== request) return
        console.error('Failed to load the catalog:', error)
        set({ ...emptyCatalog, loading: false })
      } finally {
        if (activeRequest === request) activeRequest = null
      }
    },
  }
})
