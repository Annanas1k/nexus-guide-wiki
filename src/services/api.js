
const riotLocales = new Map([
  ['en', 'en_US'],
  ['ro', 'ro_RO'],
  ['ru', 'ru_RU'],
  ['es', 'es_MX'],
  ['pt-BR', 'pt_BR'],
])

export function toRiotLocale(locale) {
  return riotLocales.get(locale) ?? 'en_US'
}

const BASE_URL = "https://ddragon.leagueoflegends.com/cdn"

export const getLatestVersion = async (options) =>{
    const res = await fetch("https://ddragon.leagueoflegends.com/api/versions.json", options)
    if (!res.ok) throw new Error(`Data Dragon versions request failed (${res.status})`)
    const versions = await res.json()
    return versions[0]
}

export const fetchChampions = async (version, locale, options) =>{
    const res = await fetch(`${BASE_URL}/${version}/data/${locale}/champion.json`, options)
    if (!res.ok) throw new Error(`Data Dragon champions request failed (${res.status})`)
    const data = await res.json()
    return data.data
}

export const fetchChampionDetails = async (version, id, locale, options) =>{
    const res = await fetch(`${BASE_URL}/${version}/data/${locale}/champion/${encodeURIComponent(id)}.json`, options)
    if (res.status === 404) return null
    if (!res.ok) throw new Error(`Data Dragon champion request failed (${res.status})`)
    const data = await  res.json()
    return data.data[id]
}


export const fetchItems = async (version, locale) => {
  const res = await fetch(`https://ddragon.leagueoflegends.com/cdn/${version}/data/${locale}/item.json`)
  const data = await res.json()
  return data.data
}

export const fetchItemsTree = async (version, locale) => {
  const res = await fetch(`https://ddragon.leagueoflegends.com/cdn/${version}/data/${locale}/item.json`)
  const data = await res.json()
  return data.tree
}


export const fetchRunes = async (version, locale, options) => {
  const res = await fetch(`${BASE_URL}/${version}/data/${locale}/runesReforged.json`, options)
  if (!res.ok) throw new Error(`Data Dragon runes request failed (${res.status})`)
  const data = await res.json()
  return data
}

export const fetchSummonerSpells = async (version, locale) => {
    const riotLocale = toRiotLocale(locale);
    const res = await fetch(`${BASE_URL}/${version}/data/${riotLocale}/summoner.json`);
    const data = await res.json();
    return data.data;
};