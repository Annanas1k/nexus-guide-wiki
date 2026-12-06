'use client'

import { useParams } from "next/navigation"
import { useCatalogStore } from '@/stores/catalogStore'
import { useEffect, useState } from "react"
import { fetchChampionDetails, toRiotLocale } from "../../services/api"
import { ChampionDetailsInfo } from "@/components/shared/champion/ChampionDetailsInfo"
import { ChampionDetailsAbility } from "@/components/shared/champion/ChampionDetailAbitily"
import { ChampionDetailsSkins } from "@/components/shared/champion/ChampionDetailsSkins"
import { useTranslation } from 'react-i18next'
import { LoadingSpinner } from "../NotFound/LoadingSpinner"

export const ChampionDetails =() =>{

    const  {championId} = useParams()
    const version = useCatalogStore(state => state.version)
    const loading = useCatalogStore(state => state.loading)
    const { i18n, t } = useTranslation()
    const riotLocale = toRiotLocale(i18n.language)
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
    if (!champion) return <p className="pt-[var(--header-height)]">{t('champ_404')}</p>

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
