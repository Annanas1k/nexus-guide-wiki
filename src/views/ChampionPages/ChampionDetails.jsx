'use client'

import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { defaultLocale } from '@/i18n'
import { fetchChampionDetails, toRiotLocale } from '@/services/api'
import { ChampionSections } from './ChampionSections'

export function ChampionDetails({ initialChampion, initialVersion }) {
  const { i18n } = useTranslation()
  const riotLocale = toRiotLocale(i18n.language)
  const championId = initialChampion.id
  const [result, setResult] = useState(null)

  useEffect(() => {
    if (riotLocale === toRiotLocale(defaultLocale)) return

    const controller = new AbortController()
    fetchChampionDetails(initialVersion, championId, riotLocale, {
      signal: AbortSignal.any([controller.signal, AbortSignal.timeout(6000)]),
    })
      .then((champion) => {
        if (champion && !controller.signal.aborted) setResult({ champion, version: initialVersion, riotLocale })
      })
      .catch(() => {
        // Keep the server-rendered details when the translation cannot be loaded.
      })

    return () => controller.abort()
  }, [championId, initialVersion, riotLocale])

  const localized = result?.version === initialVersion && result.riotLocale === riotLocale ? result : null

  return (
    <ChampionSections
      champion={localized?.champion ?? initialChampion}
      version={localized?.version ?? initialVersion}
    />
  )
}
