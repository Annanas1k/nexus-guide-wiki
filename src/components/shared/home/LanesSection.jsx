import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { useState } from 'react'
import lanesData from '@/data/lanesData.json'
import { useTranslation } from 'react-i18next'
import { motion as Motion, useReducedMotion } from 'motion/react'

export const LanesSection = () => {
  const { t } = useTranslation()
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState('top')
  const lane = lanesData.lanes.find((l) => l.id === active)

  return (
    <section className="home-lanes flex min-h-svh items-center py-12" style={{ background: '#010a13', color: '#f0e6d2', overflow: 'hidden' }}>
      <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">
        <div className="home-lanes-content flex flex-wrap -mx-3 [&>*]:px-3 items-center min-h-[75vh]">
          {/* COLOANA STÂNGA: Control Panel */}
          <div className="w-full min-[992px]:w-5/12 text-center min-[992px]:text-start">
            <h2
              className="text-[calc(1.575rem+3.3vw)] min-[1200px]:text-[4rem] leading-[1.2] font-bold uppercase mb-4 italic-style"
              style={{ letterSpacing: '2px' }}
            >
              {t('lanes_header')}
            </h2>
            <p className="mx-auto mb-12 max-w-lg text-base leading-relaxed font-light opacity-75 min-[992px]:mx-0">
              {t('lane_info')}
            </p>

            <ToggleGroup
              type="single"
              value={active}
              onValueChange={(value) => {
                if (value) setActive(value)
              }}
              aria-label={t('lanes_header')}
              className="home-lane-controls w-full flex-wrap justify-center gap-4 min-[992px]:justify-start"
            >
              {lanesData.lanes.map((l) => (
                <ToggleGroupItem
                  key={l.id}
                  value={l.id}
                  className="h-auto w-[75px] flex-col gap-0 rounded-none p-0 text-center hover:bg-transparent data-[state=on]:bg-transparent"
                >
                  <div
                    className={`relative inline-block p-1 rounded-full mb-2 ${active === l.id ? 'active-ring' : 'inactive-ring'}`}
                  >
                    <img
                      src={l.icon}
                      alt={l.id}
                      width="75"
                      height="75"
                      style={{ filter: active === l.id ? 'none' : 'brightness(0.4) grayscale(100%)' }}
                    />
                  </div>
                  <div
                    className="font-bold uppercase"
                    style={{
                      fontSize: '0.65rem',
                      color: active === l.id ? '#c8a84b' : '#555',
                      letterSpacing: '1px',
                    }}
                  >
                    {t(`lane_${l.id}_name`)}
                  </div>
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>

          <div className="home-lanes-map w-full min-[992px]:w-7/12 relative text-center mt-12 min-[992px]:mt-0">
            <Motion.div
              className="relative mx-auto aspect-[3288/2100] w-full max-w-[832px] motion-reduce:[clip-path:none]!"
              style={{ maskImage: 'radial-gradient(circle, black 70%, transparent 100%)' }}
              initial={reduceMotion ? false : { clipPath: 'inset(0 100% 0 0)' }}
              whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: reduceMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              {lanesData.lanes.map((mapLane) => (
                <Motion.img
                  key={mapLane.id}
                  src={mapLane.photo}
                  alt={active === mapLane.id ? t(`lane_${mapLane.id}_name`) : ''}
                  aria-hidden={active !== mapLane.id}
                  width={736}
                  height={470}
                  className="pointer-events-none absolute inset-0 size-full object-contain"
                  initial={false}
                  animate={{ opacity: active === mapLane.id ? 1 : 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.45, ease: 'easeInOut' }}
                />
              ))}
            </Motion.div>

            <div className="mt-6">
              <h3 className="text-[calc(1.275rem+0.3vw)] min-[1200px]:text-[1.5rem] leading-[1.2] font-bold uppercase italic-style mb-2">
                {t(`lane_${lane.id}_name`)}
              </h3>
              <p className="mx-auto max-w-xl text-base leading-relaxed opacity-75">
                {t(`lane_${lane.id}_desc`)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
