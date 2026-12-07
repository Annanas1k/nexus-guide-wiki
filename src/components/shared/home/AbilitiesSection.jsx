import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useCatalogStore } from '@/stores/catalogStore'
import { fetchSummonerSpells } from '@/services/api'
import { motion as Motion, useReducedMotion } from 'motion/react'
import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { MagneticCard } from './MagneticCard'

const panels = ['summoners', 'items']
const itemStages = [
  { key: 'starter', examples: ['1055', '1056'] },
  { key: 'recall', examples: ['1036', '1001'] },
  { key: 'adapt', examples: ['1029', '1033'] },
]

const cleanDescription = (text = '') => text.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()

export const AbilitiesSection = () => {
  const version = useCatalogStore((state) => state.version)
  const items = useCatalogStore((state) => state.items)
  const loading = useCatalogStore((state) => state.loading)
  const { i18n, t } = useTranslation()
  const locale = i18n.language
  const reduceMotion = useReducedMotion()
  const [activeTab, setActiveTab] = useState('summoners')
  const [spellResult, setSpellResult] = useState(null)

  useEffect(() => {
    if (!version) return
    let active = true

    fetchSummonerSpells(version, locale)
      .then((data) => {
        const spells = Object.values(data).filter((spell) => spell.modes?.includes('CLASSIC'))
        if (active) setSpellResult({ version, locale, spells })
      })
      .catch(() => {
        if (active) setSpellResult({ version, locale, spells: [] })
      })

    return () => { active = false }
  }, [version, locale])

  const currentResult = spellResult?.version === version && spellResult?.locale === locale
    ? spellResult
    : null
  const summoners = currentResult?.spells ?? []
  const pending = version ? !currentResult : loading
  const imageBase = `https://ddragon.leagueoflegends.com/cdn/${version}/img`

  return (
    <section className="abilities-section flex min-h-svh items-center bg-[#010a13] py-16 text-[#f0e6d2] lg:py-24">
      <div className="mx-auto w-full min-w-0 max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <h2 id="abilities-heading" className="mb-8 text-center text-4xl leading-tight font-bold text-[#c8a84b] uppercase italic sm:text-5xl">
          {t('abilities_title')} <span className="text-[#f8f9fa]">{t('abilities_accent')}</span>
        </h2>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="gap-10">
          <TabsList variant="line" aria-labelledby="abilities-heading" className="mx-auto h-auto! max-w-full flex-wrap gap-x-4">
            {panels.map((tab) => (
              <TabsTrigger
                key={tab}
                value={tab}
                className="h-auto flex-none px-4 py-2.5 text-[#f0e6d2]/70! after:bg-[#c8a84b] hover:text-[#f0e6d2]! data-active:text-[#c8a84b]!"
              >
                {t(`tab_${tab}`)}
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="relative overflow-clip">
            {panels.map((tab, index) => {
              const selected = tab === activeTab
              return (
                <TabsContent
                  key={tab}
                  value={tab}
                  forceMount
                  inert={!selected}
                  aria-hidden={!selected}
                  tabIndex={selected ? 0 : -1}
                  className="w-full data-[state=inactive]:absolute data-[state=inactive]:inset-x-0 data-[state=inactive]:top-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#c8a84b]"
                >
                  <Motion.div
                    initial={false}
                    animate={{ opacity: selected ? 1 : 0, x: selected || reduceMotion ? 0 : index === 0 ? -24 : 24 }}
                    transition={{ duration: reduceMotion ? 0 : 0.33, ease: 'easeOut' }}
                    className="p-2 pointer-fine:p-7"
                  >
                    {tab === 'summoners' ? (
                      summoners.length ? (
                        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 xl:grid-cols-3">
                          {summoners.map((spell) => (
                            <MagneticCard key={spell.id} className="flex h-full items-start gap-3 rounded-xl border border-[#c8a84b]/25 bg-[#0a1520] p-3 shadow-lg sm:p-4">
                              <img
                                src={`${imageBase}/spell/${spell.image.full}`}
                                alt=""
                                width="40"
                                height="40"
                                className="shrink-0 rounded-md border border-[#c8a84b]/60"
                              />
                              <div className="min-w-0">
                                <h3 className="mb-1 text-base font-bold text-[#e3c77d]">{spell.name}</h3>
                                <p className="text-sm leading-normal text-[#f0e6d2]/75">{cleanDescription(spell.description)}</p>
                              </div>
                            </MagneticCard>
                          ))}
                        </ul>
                      ) : (
                        <p role="status" className="py-8 text-center text-[#f0e6d2]/75">
                          {t(pending ? 'abilities_spells_loading' : 'abilities_spells_unavailable')}
                        </p>
                      )
                    ) : (
                      <div>
                        <header className="mb-8 max-w-2xl">
                          <h3 className="mb-3 text-2xl font-bold text-[#e3c77d] sm:text-3xl">{t('abilities_items_title')}</h3>
                          <p className="text-base leading-relaxed text-[#f0e6d2]/80">{t('abilities_items_desc')}</p>
                        </header>
                        <ol className="grid gap-7 lg:grid-cols-3">
                          {itemStages.map(({ key, examples }, index) => (
                            <MagneticCard key={key} className="flex h-full flex-col rounded-xl border border-[#c8a84b]/25 border-t-[#c8a84b]/70 bg-[#0a1520] p-3 shadow-lg sm:p-4">
                              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-baseline gap-2">
                                  <span aria-hidden="true" className="text-lg font-light text-[#e3c77d]">{index + 1}</span>
                                  <h4 className="text-base font-bold text-[#e3c77d]">{t(`abilities_items_${key}_title`)}</h4>
                                </div>
                                <div className="flex gap-1.5">
                                  {version && examples.map((id) => {
                                    const item = items[id]
                                    if (!item?.image?.full) return null

                                    return (
                                      <img
                                        key={id}
                                        src={`${imageBase}/item/${item.image.full}`}
                                        alt={item.name}
                                        width="28"
                                        height="28"
                                        className="rounded-md"
                                      />
                                    )
                                  })}
                                </div>
                              </div>
                              <p className="text-sm leading-normal text-[#f0e6d2]/80">{t(`abilities_items_${key}_desc`)}</p>
                            </MagneticCard>
                          ))}
                        </ol>
                      </div>
                    )}
                  </Motion.div>
                </TabsContent>
              )
            })}
          </div>
        </Tabs>
      </div>
    </section>
  )
}
