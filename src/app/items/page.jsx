import { mainPages } from '@/lib/seo'

import { Suspense } from 'react'
import { ItemsPage } from '../../views/ItemsPage/ItemsPage'
import { LoadingSpinner } from '../../views/NotFound/LoadingSpinner'

export default function Page() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <ItemsPage />
    </Suspense>
  )
}

export const metadata = mainPages['/items']
