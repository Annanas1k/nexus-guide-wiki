import { createInstance } from 'i18next'
import en from './locales/en.json'
import ro from './locales/ro.json'
import ru from './locales/ru.json'
import es from './locales/es.json'
import ptBR from './locales/pt-BR.json'

export const defaultLocale = 'en'
export const supportedLocales = ['en', 'ro', 'ru', 'es', 'pt-BR']

export function createCatalogI18n() {
  const i18n = createInstance()
  void i18n.init({
    lng: defaultLocale,
    fallbackLng: defaultLocale,
    supportedLngs: supportedLocales,
    resources: {
      en: { translation: en },
      ro: { translation: ro },
      ru: { translation: ru },
      es: { translation: es },
      'pt-BR': { translation: ptBR },
    },
    initAsync: false,
    interpolation: { escapeValue: false },
  })
  return i18n
}
