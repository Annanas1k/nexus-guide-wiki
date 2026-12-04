'use client'

import { create } from 'zustand'
import { defaultLocale, supportedLocales } from '../i18n'

export const languagePreferenceKey = 'app_lang'

export const useLanguageStore = create((set) => ({
  locale: defaultLocale,
  hydrated: false,

  readPreference() {
    let preference = null
    try {
      preference = localStorage.getItem(languagePreferenceKey)
    } catch {
      // Use the default language if browser storage is unavailable.
    }

    set({
      locale: supportedLocales.includes(preference) ? preference : defaultLocale,
      hydrated: true,
    })
  },

  setLocale(locale) {
    if (!supportedLocales.includes(locale)) return

    try {
      localStorage.setItem(languagePreferenceKey, locale)
    } catch {
      // Language changes still work for the current page without browser storage.
    }

    set({ locale, hydrated: true })
  },
}))
