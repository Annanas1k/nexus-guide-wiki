'use client'

import { useParams } from "next/navigation"
import { useCatalogStore } from '@/stores/catalogStore'
import { useEffect, useState, useMemo } from "react"
import { fetchChampionDetails } from "../../services/api"
import { ChampionDetailsInfo } from "../../components/champion/ChampionDetailsInfo"
import { ChampionDetailsAbility } from "../../components/champion/ChampionDetailAbitily"
import { ChampionDetailsSkins } from "../../components/champion/ChampionDetailsSkins"
import { useTranslation } from 'react-i18next'
import { LoadingSpinner } from "../NotFound/LoadingSpinner"

export const ChampionDetails =() =>{

    const  {championId} = useParams()
    const version = useCatalogStore(state => state.version)
    const loading = useCatalogStore(state => state.loading)
    const { i18n, t } = useTranslation()
    const locale = i18n.language
const riotLocale = useMemo(() => {
  switch (locale) {
    case 'ru':
      return 'ru_RU';
    case 'ro':
      return 'ro_RO';
    default:
      return 'en_US';
  }
}, [locale]);
    const [result, setResult] = useState(null)


    useEffect(() => {
        if (loading || !version) return
        let active = true

        fetchChampionDetails(version, championId, riotLocale).then(
            (details) => {
                if (active) setResult({ champion: details, championId, version, riotLocale })
            },
            () => {
                if (active) setResult({ champion: null, championId, version, riotLocale })
            }
        )

        return () => { active = false }
    }, [championId, version, riotLocale, loading])

    if (loading || (version && (result?.championId !== championId ||
        result.version !== version || result.riotLocale !== riotLocale))) {
        return <LoadingSpinner />
    }
    const champion = result?.champion
    if (!champion) return <p>{t('champ_404')}</p>

    return(
        <>
        <div className="champion-details-wrapper">
             <ChampionDetailsInfo champion={champion} />
             <ChampionDetailsAbility champion={champion} version={version} />
             <ChampionDetailsSkins champion={champion} />
        </div>
        </>
    )
}