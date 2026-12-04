'use client'

import { ChampProvider } from '../context/ChampContext'
import { LanguageProvider } from '../context/LanguageContext'

export default function Providers({ children }) {
  return (
    <LanguageProvider>
      <ChampProvider>{children}</ChampProvider>
    </LanguageProvider>
  )
}
