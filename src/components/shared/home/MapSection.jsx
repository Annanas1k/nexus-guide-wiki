import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import mapData from '@/data/mapData.json'
import { motion as Motion, useReducedMotion } from 'motion/react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

const { zones } = mapData
const slideTransition = { duration: 0.48, ease: [0.22, 1, 0.36, 1] }

export const MapSection = () => {
  const { t } = useTranslation()
  const [activeZone, setActiveZone] = useState(zones[0].id)
  const reduceMotion = useReducedMotion()
  const activeIndex = zones.findIndex((zone) => zone.id === activeZone)

  return (
    <section
      id="map-section"
      tabIndex={-1}
      aria-labelledby="map-heading"
      className="home-map flex min-h-svh items-center bg-[#010a13] py-16 text-[#f0e6d2] lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1600px] min-w-0 px-5 sm:px-8 lg:px-12">
        <header className="mb-8 text-center">
          <p className="mb-2 text-xs font-bold tracking-[0.3em] text-[#c8a84b] uppercase">
            {t('map_eyebrow')}
          </p>
          <h2 id="map-heading" className="text-4xl leading-tight font-bold uppercase sm:text-5xl lg:text-6xl">
            {t('map_title')} <span className="text-[#c8a84b]">{t('map_accent')}</span>
          </h2>
        </header>

        <Tabs value={activeZone} onValueChange={setActiveZone} className="gap-8 lg:gap-12">
          <TabsList
            variant="line"
            aria-labelledby="map-heading"
            className="home-map-tabs mx-auto h-auto! max-w-full flex-wrap gap-x-3 gap-y-2"
          >
            {zones.map((zone) => (
              <TabsTrigger
                key={zone.id}
                value={zone.id}
                className="h-auto flex-none gap-2 px-3 py-2.5 text-[#f0e6d2]/70! after:bg-[#c8a84b] hover:text-[#f0e6d2]! data-active:text-[#c8a84b]!"
              >
                <img src={zone.icon} alt="" width="24" height="24" />
                {t(`map_zone_${zone.id}_label`, { defaultValue: zone.label })}
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="overflow-clip">
            <Motion.div
              className="flex"
              initial={false}
              animate={{ x: `${-activeIndex * 100}%` }}
              transition={reduceMotion ? { duration: 0 } : slideTransition}
            >
              {zones.map((zone) => {
                const selected = activeZone === zone.id
                const label = t(`map_zone_${zone.id}_label`, { defaultValue: zone.label })

                return (
                  <TabsContent
                    key={zone.id}
                    value={zone.id}
                    forceMount
                    inert={!selected}
                    aria-hidden={!selected}
                    tabIndex={selected ? 0 : -1}
                    className="grid w-full min-w-0 flex-none items-center gap-6 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#c8a84b] lg:grid-cols-[3fr_2fr] lg:gap-14"
                  >
                    <img
                      src={zone.photo}
                      alt=""
                      width="736"
                      height="470"
                      className="aspect-[3288/2100] w-full object-cover [mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_76%)]"
                    />
                    <div className="max-w-lg pb-4 sm:px-4 lg:px-0">
                      <h3 className="mb-4 text-3xl leading-tight font-bold uppercase sm:text-5xl">{label}</h3>
                      <p className="text-base leading-relaxed text-[#f0e6d2]/80 sm:text-lg">
                        {t(`map_zone_${zone.id}_desc`, { defaultValue: zone.desc })}
                      </p>
                      <p className="mt-5 text-base leading-relaxed text-[#e3c77d]">
                        {t(`map_zone_${zone.id}_tip`, { defaultValue: zone.tip })}
                      </p>
                    </div>
                  </TabsContent>
                )
              })}
            </Motion.div>
          </div>
        </Tabs>
      </div>
    </section>
  )
}
