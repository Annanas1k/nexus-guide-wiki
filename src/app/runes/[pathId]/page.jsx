import { notFound } from 'next/navigation'
import { runeMetadata } from '@/lib/catalogSeo'
import { loadRuneRoute } from '@/lib/serverCatalog'
import { RunePathPage } from '@/views/RunesPage/RunesPathPage'

async function resolveRoute(params) {
  const { pathId, runeName } = await params
  const route = await loadRuneRoute(pathId, runeName)
  if (!route) notFound()
  return route
}

export async function generateMetadata({ params }) {
  const { path, rune } = await resolveRoute(params)
  return runeMetadata(path, rune)
}

export default async function Page({ params }) {
  const { paths, path, rune } = await resolveRoute(params)
  return <RunePathPage initialPaths={paths} pathId={path.id} runeId={rune?.id} />
}
