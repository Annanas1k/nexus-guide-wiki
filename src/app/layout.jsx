import { env } from 'node:process'
import '../index.css'
import { Inter } from 'next/font/google'
import CatalogShell from './CatalogShell'
import { defaultLocale } from '../i18n'
import { siteName, siteOrigin } from '../lib/seo'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata = {
  metadataBase: siteOrigin ? new URL(siteOrigin) : undefined,
  title: { default: siteName, template: `%s | ${siteName}` },
  icons: { icon: '/icon.png' },
  verification: { google: env.GOOGLE_SITE_VERIFICATION },
}

export default function RootLayout({ children }) {
  return (
    <html lang={defaultLocale} className={`dark ${inter.variable}`}>
      <body>
        <CatalogShell>{children}</CatalogShell>
      </body>
    </html>
  )
}
