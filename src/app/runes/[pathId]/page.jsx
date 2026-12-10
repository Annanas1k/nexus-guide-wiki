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
  const pathLinks = paths.map(({ id, key, name, icon }) => ({ id, key, name, icon }))
  return <RunePathPage path={path} pathLinks={pathLinks} runeId={rune?.id} />
}
