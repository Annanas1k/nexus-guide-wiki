import { connection } from 'next/server'
import { mainPages } from '@/lib/seo'
import { loadRunes } from '@/lib/serverCatalog'
import { RunesPage } from '@/views/RunesPage/RunesPage'

export default async function Page() {
  await connection()
  return <RunesPage initialPaths={await loadRunes()} />
}

export const metadata = mainPages['/runes']
