import { notFound } from 'next/navigation'
import { loadChampion } from '@/lib/serverCatalog'
import { pageMetadata } from '@/lib/seo'
import { ChampionDetails } from '@/views/ChampionPages/ChampionDetails'

async function resolveChampion(params) {
  const { championId } = await params
  if (!/^[a-z0-9]+$/i.test(championId)) notFound()

  const result = await loadChampion(championId)
  if (!result) notFound()
  return result
}

export async function generateMetadata({ params }) {
  const { champion } = await resolveChampion(params)

  return pageMetadata(
    `/champions/${encodeURIComponent(champion.id)}`,
    `${champion.name}, ${champion.title}`,
    `Explore ${champion.name}'s abilities, skins, stats, and lore in League of Legends.`,
  )
}

export default async function Page({ params }) {
  const { champion, version } = await resolveChampion(params)
  return <ChampionDetails key={champion.id} initialChampion={champion} initialVersion={version} />
}
