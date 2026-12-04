import { Suspense } from 'react'
import { ChampionPage } from '../../views/ChampionPages/ChampionPage'
import { LoadingSpinner } from '../../views/NotFound/LoadingSpinner'

export default function Page() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <ChampionPage />
    </Suspense>
  )
}
