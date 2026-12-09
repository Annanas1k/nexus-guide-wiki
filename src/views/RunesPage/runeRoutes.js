export const toRuneSlug = (name) =>
  name?.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export const getRunePathSlug = (path) => toRuneSlug(path.key || path.name) || String(path.id)

export const getRuneSlug = (rune) => toRuneSlug(rune.name) || toRuneSlug(rune.key) || String(rune.id)

export const readRuneSlug = (segment) => {
  if (!segment) return undefined

  try {
    return toRuneSlug(decodeURIComponent(segment))
  } catch {
    return undefined
  }
}
