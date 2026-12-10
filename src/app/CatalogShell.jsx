'use client'

import { useEffect, useState } from 'react'
import { I18nextProvider } from 'react-i18next'
import { Footer } from '@/components/shared/Layout/Footer'
import { Header } from '@/components/shared/Layout/Header'
import { QuickActions } from '@/components/shared/Layout/QuickActions'
import { createCatalogI18n } from '../i18n'
import { languagePreferenceKey, useLanguageStore } from '../stores/languageStore'
import { useCatalogStore } from '../stores/catalogStore'
import { Analytics } from "@vercel/analytics/next"

export default function CatalogShell({ children }) {
  const [i18n] = useState(createCatalogI18n)
  const locale = useLanguageStore(state => state.locale)
  const hydrated = useLanguageStore(state => state.hydrated)

  useEffect(() => {
    const { readPreference } = useLanguageStore.getState()
    readPreference()

    function syncPreference(event) {
      if (event.storageArea === localStorage && (event.key === languagePreferenceKey || event.key === null)) {
        readPreference()
      }
    }

    window.addEventListener('storage', syncPreference)
    return () => window.removeEventListener('storage', syncPreference)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    document.documentElement.lang = locale
    if (i18n.language !== locale) void i18n.changeLanguage(locale)
    void useCatalogStore.getState().loadCatalog(locale)
  }, [hydrated, i18n, locale])

  return (
    <I18nextProvider i18n={i18n}>
      <Analytics />
      <div className="main-wrapper">
        <Header />
        <main className="page-content -mt-[var(--header-height)]">{children}</main>
        <Footer />
      </div>
      <QuickActions />
    </I18nextProvider>
  )
}
