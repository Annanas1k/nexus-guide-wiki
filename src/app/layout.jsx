import 'bootstrap/dist/css/bootstrap.min.css'
import '../index.css'
import { MainLayout } from '../components/Layout/MainLayout'
import Providers from './providers'

export const metadata = {
  title: 'Nexus Guide',
  description: 'Explore League of Legends champions, items and runes.',
  icons: { icon: '/favicon.svg' },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <MainLayout>{children}</MainLayout>
        </Providers>
      </body>
    </html>
  )
}
