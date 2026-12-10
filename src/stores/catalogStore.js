'use client'

import { create } from 'zustand'
import { fetchChampions, fetchItemCatalog, fetchRunes, fetchSummonerSpells, getLatestVersion } from '../services/api'

const maxAge = 60 * 60 * 1000
const loaders = {
  champions: async (version, locale, options) => Object.values(await fetchChampions(version, locale, options)),
  items: fetchItemCatalog,
  runes: fetchRunes,
  spells: fetchSummonerSpells,
}

function requestOptions() {
  return { signal: AbortSignal.timeout(6000) }
}

let versionRequest
let versionExpiresAt = 0

function getCatalogVersion() {
  if (versionRequest && Date.now() < versionExpiresAt) return versionRequest

  versionExpiresAt = Date.now() + maxAge
  versionRequest = getLatestVersion(requestOptions()).then((version) => {
    if (!version) throw new Error('Data Dragon did not return a catalog version')
    return version
  }).catch((error) => {
    versionRequest = undefined
    throw error
  })
  return versionRequest
}

function readCache(key, resource, locale) {
  try {
    const cached = JSON.parse(localStorage.getItem(key))
    if (cached?.version && cached.data) return cached

    const previous = JSON.parse(localStorage.getItem(`riot_catalog_${locale}`))
    const data = resource === 'items' && previous?.items && Array.isArray(previous.itemTree)
      ? { items: previous.items, itemTree: previous.itemTree }
      : previous?.[resource]
    return previous?.version && data ? { version: previous.version, data } : undefined
  } catch {
    return undefined
  }
}

function writeCache(key, catalog) {
  try {
    localStorage.setItem(key, JSON.stringify(catalog))
  } catch {
    // The in-memory catalog remains usable when browser storage is unavailable.
  }
}

export const useCatalogStore = create((set, get) => {
  function update(key, entry) {
    set((state) => ({ entries: { ...state.entries, [key]: entry } }))
  }

  return {
    entries: {},

    async load(resource, locale) {
      const key = `riot_catalog_${locale}_${resource}`
      const existing = get().entries[key]
      if (existing?.loading || existing?.expiresAt > Date.now()) return

      const cached = existing?.data ? existing : readCache(key, resource, locale)
      if (cached?.expiresAt > Date.now()) {
        update(key, cached)
        return
      }

      update(key, { ...cached, loading: true, error: false })
      try {
        const version = await getCatalogVersion()
        const data = cached?.version === version ? cached.data : await loaders[resource](version, locale, requestOptions())
        const entry = { version, data, expiresAt: Date.now() + maxAge }
        update(key, entry)
        writeCache(key, entry)
      } catch (error) {
        console.error(`Failed to load the ${resource} catalog:`, error)
        update(key, { ...cached, loading: false, error: true })
      }
    },
  }
})
