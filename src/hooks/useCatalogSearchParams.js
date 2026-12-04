import { useSearchParams } from 'next/navigation'

function setSearchParams(update) {
  const url = new URL(window.location.href)
  const params = typeof update === 'function' ? update(url.searchParams) : update
  url.search = params.toString()
  window.history.pushState(null, '', url)
}

export function useCatalogSearchParams() {
  return [useSearchParams(), setSearchParams]
}
