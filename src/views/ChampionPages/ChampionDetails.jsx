'use client'

import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useCatalogStore } from '@/stores/catalogStore'
import { defaultLocale } from '@/i18n'
import { fetchChampionDetails, toRiotLocale } from '@/services/api'
import { ChampionSections } from './ChampionSections'

export function ChampionDetails({ initialChampion, initialVersion }) {
  const { i18n } = useTranslation()
  const version = useCatalogStore(state => state.version) ?? initialVersion
  const riotLocale = toRiotLocale(i18n.language)
  const championId = initialChampion.id
  const [result, setResult] = useState(null)

  useEffect(() => {
    if (version === initialVersion && riotLocale === toRiotLocale(defaultLocale)) return

    const controller = new AbortController()
    fetchChampionDetails(version, championId, riotLocale, { signal: controller.signal })
      .then((champion) => {
        if (champion && !controller.signal.aborted) setResult({ champion, version, riotLocale })
      })
      .catch(() => {
        // Keep the server-rendered details when the translation cannot be loaded.
      })

    return () => controller.abort()
  }, [championId, initialVersion, version, riotLocale])

  const localized = result?.version === version && result.riotLocale === riotLocale ? result : null

  return (
    <ChampionSections
      champion={localized?.champion ?? initialChampion}
      version={localized?.version ?? initialVersion}
    />
  )
}
