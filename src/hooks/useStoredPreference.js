import { useCallback, useSyncExternalStore } from 'react'

const memoryPreferences = new Map()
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
    () => {
      if (memoryPreferences.has(key)) return memoryPreferences.get(key)
      try {
        return localStorage.getItem(key) ?? fallback
      } catch {
        return fallback
      }
    },
    () => fallback,
  )

  const setValue = useCallback((nextValue) => {
    try {
      localStorage.setItem(key, nextValue)
      memoryPreferences.delete(key)
    } catch {
      memoryPreferences.set(key, nextValue)
    }
    window.dispatchEvent(new Event(preferenceChange))
  }, [key])

  return [value, setValue]
}
