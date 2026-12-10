'use client'

import { useCallback, useEffect } from 'react'
import { defaultLocale } from '@/i18n'
import { toRiotLocale } from '@/services/api'
import { useCatalogStore } from '@/stores/catalogStore'
import { useLanguageStore } from '@/stores/languageStore'

export function useCatalogResource(resource, { localizedOnly = false, enabled = true } = {}) {
  const locale = useLanguageStore(state => state.locale)
  const hydrated = useLanguageStore(state => state.hydrated)
  const riotLocale = toRiotLocale(locale)
  const shouldLoad = enabled && (!localizedOnly || locale !== defaultLocale)
  const entry = useCatalogStore(state => state.entries[`riot_catalog_${riotLocale}_${resource}`])
  const reload = useCallback(() => {
    if (hydrated && shouldLoad) void useCatalogStore.getState().load(resource, riotLocale)
  }, [hydrated, resource, riotLocale, shouldLoad])

  useEffect(reload, [reload])

  return {
    data: shouldLoad ? entry?.data : undefined,
    version: shouldLoad ? entry?.version : undefined,
    loading: shouldLoad && (!entry || entry.loading === true),
    error: shouldLoad && entry?.error === true,
    reload,
  }
}
