import { connection } from 'next/server'
import { mainPages } from '@/lib/seo'
import { loadChampions } from '@/lib/serverCatalog'
import { ChampionPage } from '@/views/ChampionPages/ChampionPage'

export default async function Page() {
  await connection()
  const { champions, version } = await loadChampions()
  return <ChampionPage initialChampions={champions} initialVersion={version} />
}

export const metadata = mainPages['/champions']
