import { useCallback, useSyncExternalStore } from 'react'

const preferenceChange = 'catalog-preference-change'

function subscribe(callback) {
  window.addEventListener('storage', callback)
  window.addEventListener(preferenceChange, callback)
  return () => {
    window.removeEventListener('storage', callback)
    window.removeEventListener(preferenceChange, callback)
  }
}

export function useStoredPreference(key, fallback) {
  const value = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(key) ?? fallback,
    () => fallback,
  )

  const setValue = useCallback((nextValue) => {
    localStorage.setItem(key, nextValue)
    window.dispatchEvent(new Event(preferenceChange))
  }, [key])

  return [value, setValue]
}
