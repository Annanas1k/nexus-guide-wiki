'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion as Motion } from 'motion/react'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { getAbilityVideoUrl } from '@/utils/helpers'
import { useTranslation } from 'react-i18next'
import { ChampionSectionTitle } from './ChampionSectionTitle'

const ease = [0.22, 1, 0.36, 1]
const splashHoldMs = 350

// direcția (+1 / -1) decide dacă textul urcă sau coboară la schimbare
const textVariants = {
  enter: (dir) => ({ opacity: 0, y: dir * 28 }),
  center: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
  exit: (dir) => ({ opacity: 0, y: dir * -28, transition: { duration: 0.2 } }),
}

function AbilityVideo({ src, active, canPlay }) {
  const { t } = useTranslation()
  const [status, setStatus] = useState('loading')
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    if (canPlay) void video.play().catch(() => {})
    else video.pause()
  }, [canPlay])

  return (
    <>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 right-0 w-full transition-opacity duration-700 motion-reduce:transition-none lg:w-[72%] ${canPlay && status === 'ready' ? 'opacity-40 lg:opacity-100' : 'opacity-0'}`}
      >
        <video
          ref={videoRef}
          src={src}
          preload={active ? 'auto' : 'none'}
          muted
          loop
          playsInline
          tabIndex={-1}
          onLoadedData={() => setStatus('ready')}
          onError={() => setStatus('unavailable')}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#010a13] via-[#010a13]/30 via-40% to-transparent to-75%" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(1,10,19,0.7),transparent_32%,transparent_68%,rgba(1,10,19,0.7))]" />
      </div>

      {canPlay && status !== 'ready' && (
        <div role="status" className="absolute right-4 bottom-4 z-20 flex items-center gap-2 border border-[#c8a84b]/40 bg-[#010a13]/90 px-3 py-2 text-sm text-[#f0e6d2] sm:right-8">
          {status === 'loading' && (
            <span aria-hidden="true" className="size-4 rounded-full border-2 border-[#c8a84b]/35 border-t-[#c8a84b] motion-safe:animate-spin" />
          )}
          {t(status === 'loading' ? 'ability_video_loading' : 'ability_video_unavailable')}
        </div>
      )}
    </>
  )
}

export const ChampionDetailsAbility = ({ champion, version, active, transition }) => {
  const { t } = useTranslation()
  const ringId = useId()
  const [[selectedIndex, direction], setSelection] = useState([0, 0])
  const [splashHoldEnded, setSplashHoldEnded] = useState(false)
  const transitionMs = transition.duration * 1000

  useEffect(() => {
    if (!active) return

    const timeout = window.setTimeout(() => setSplashHoldEnded(true), transitionMs + splashHoldMs)
    return () => {
      window.clearTimeout(timeout)
      setSplashHoldEnded(false)
    }
  }, [active, transitionMs])

  const allAbilities = [
    { ...champion.passive, type: 'P' },
    ...champion.spells.map((spell, i) => ({ ...spell, type: ['Q', 'W', 'E', 'R'][i] })),
  ]

  const currentAbility = allAbilities[selectedIndex]
  const videoUrl = getAbilityVideoUrl(champion.key, selectedIndex)

  const handleChange = (value) => {
    if (!value) return
    const next = Number(value)
    setSelection([next, next >= selectedIndex ? 1 : -1])
  }

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="abilities"
        className="relative flex min-h-svh flex-col overflow-hidden pt-[calc(var(--header-height)+0.75rem)] pb-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-r from-[#010a13] from-[70%] to-transparent lg:from-[53%] lg:to-[76%]"
        />
        <AbilityVideo key={videoUrl} src={videoUrl} active={active} canPlay={active && splashHoldEnded} />

        <Motion.div
          initial={false}
          animate={{ y: active ? 0 : 64 }}
          transition={transition}
          className="champion-ability-content relative z-10 mx-auto flex w-full flex-1 flex-col px-3 min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px]"
        >
          <ChampionSectionTitle>{t('abilities')}</ChampionSectionTitle>

          <div className="my-auto w-full max-w-[520px]">
            {/* Selector: inelul auriu alunecă de la o abilitate la alta */}
            <ToggleGroup
              type="single"
              value={String(selectedIndex)}
              onValueChange={handleChange}
              aria-label={t('abilities')}
              className="flex w-full flex-wrap justify-start gap-2 sm:gap-5"
            >
              {allAbilities.map((ability, index) => {
                const active = index === selectedIndex
                return (
                  <ToggleGroupItem
                    key={ability.type}
                    value={String(index)}
                    aria-label={ability.name}
                    className="group h-auto min-w-0 flex-col rounded-none bg-transparent p-0 hover:bg-transparent data-[state=on]:bg-transparent"
                  >
                    <Motion.span
                      className="relative block size-11 border-2 border-[#3c3c41] p-[3px] sm:size-16"
                      whileHover={{ y: -4 }}
                      whileTap={{ scale: 0.92 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                    >
                      {active && (
                        <Motion.span
                          layoutId={`${ringId}-ring`}
                          className="absolute -inset-0.5 border-2 border-[#c8a84b] shadow-[0_0_18px_rgba(200,168,75,0.45)]"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                      <img
                        src={`https://ddragon.leagueoflegends.com/cdn/${version}/img/${index === 0 ? 'passive' : 'spell'}/${ability.image.full}`}
                        alt=""
                        className="relative h-full w-full object-cover grayscale transition duration-300 group-hover:grayscale-0 group-data-[state=on]:grayscale-0"
                      />
                    </Motion.span>
                    <span className="mt-1.5 block text-[0.7rem] font-extrabold text-[#a09b8c] transition-colors group-data-[state=on]:text-[#c8a84b]">
                      {ability.type}
                    </span>
                  </ToggleGroupItem>
                )
              })}
            </ToggleGroup>

            {/* Text: înălțime minimă fixă, ca să nu sară pagina la schimbare */}
            <div className="champion-ability-copy relative mt-8 min-h-64 sm:mt-10">
              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <Motion.div
                  key={currentAbility.type}
                  custom={direction}
                  variants={textVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                >
                  <span className="relative text-[0.8rem] font-extrabold uppercase tracking-[2px] text-[#c8a84b]">
                    {currentAbility.type === 'P'
                      ? t('passive', { defaultValue: 'Passive' })
                      : `${t('ability', { defaultValue: 'Ability' })} ${currentAbility.type}`}
                  </span>

                  <h3 className="relative my-2.5 mb-6 text-[2rem] font-extrabold italic text-[#f0e6d2]">
                    {currentAbility.name}
                  </h3>

                  <div className="champion-ability-description relative max-h-[300px] overflow-y-auto pr-4 [scrollbar-color:#c8a84b_#010a13] [scrollbar-width:thin] [&::-webkit-scrollbar-thumb]:bg-[#c8a84b] [&::-webkit-scrollbar-track]:bg-[#010a13] [&::-webkit-scrollbar]:w-1">
                    <div
                      className="text-base leading-[1.6] text-[#a09b8c] [&_font]:!text-[#f0e6d2] [&_span]:!text-[#f0e6d2]"
                      dangerouslySetInnerHTML={{ __html: currentAbility.description }}
                    />
                  </div>
                </Motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Motion.div>
      </section>
    </MotionConfig>
  )
}
