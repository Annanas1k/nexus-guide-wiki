'use client'

import { useSyncExternalStore } from 'react'

const query = '(width < 768px), (width < 992px) and (hover: none) and (orientation: landscape)'

function subscribe(callback) {
  const media = window.matchMedia(query)
  media.addEventListener('change', callback)
  return () => media.removeEventListener('change', callback)
}

function getSnapshot() {
  return window.matchMedia(query).matches
}

export function useCompactLayout() {
  return useSyncExternalStore(subscribe, getSnapshot, () => false)
}
