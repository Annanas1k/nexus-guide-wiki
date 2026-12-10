'use client'

import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion as Motion, useInView, useReducedMotion } from 'motion/react'
import { Pause, Play } from 'lucide-react'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { getChampSkinSplash } from '@/utils/helpers'
import { useTranslation } from 'react-i18next'

const AUTOPLAY_MS = 5000
const ease = [0.22, 1, 0.36, 1]

function SkinSplash({ src, fallback, label }) {
  const { t } = useTranslation()
  const [status, setStatus] = useState('loading')
  const checkCachedImage = useCallback((image) => {
    if (image?.complete) setStatus(image.naturalWidth ? 'ready' : 'unavailable')
  }, [])

  return (
    <>
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-[position:center_20%]"
        style={{ backgroundImage: `url("${fallback}")` }}
        aria-hidden="true"
      />
      <img
        ref={checkCachedImage}
        src={src}
        alt={label}
        onLoad={() => setStatus('ready')}
        onError={() => setStatus('unavailable')}
        className={`absolute inset-0 h-full w-full object-cover object-[center_20%] ${status === 'ready' ? '' : 'opacity-0'}`}
      />
      {status !== 'ready' && (
        <div role="status" className="absolute top-1/2 left-1/2 z-20 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap border border-[#c8a84b]/40 bg-[#010a13]/90 px-3 py-2 text-sm text-[#f0e6d2]">
          {status === 'loading' && (
            <span aria-hidden="true" className="size-4 rounded-full border-2 border-[#c8a84b]/35 border-t-[#c8a84b] motion-safe:animate-spin" />
          )}
          {t(status === 'loading' ? 'skin_image_loading' : 'skin_image_unavailable')}
        </div>
      )}
    </>
  )
}

export const ChampionDetailsSkins = ({ champion, active = true, compact = false }) => {
  const { t } = useTranslation()
  const reduce = useReducedMotion()
  const ringId = useId()
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { amount: 0.5 })

  const skins = champion.skins.filter((skin) => !skin.parentSkin)
  const total = skins.length

  const [selectedIndex, setActiveIndex] = useState(0)
  const [api, setApi] = useState(null)
  const [autoplay, setAutoplay] = useState(null)
  const [paused, setPaused] = useState(false) // pauză temporară la hover / focus pe panoul de jos

  const activeIndex = total ? selectedIndex % total : 0
  const activeSkin = skins[activeIndex]
  const nextSplash = total > 1 ? getChampSkinSplash(champion.id, skins[(activeIndex + 1) % total].num) : undefined
  const skinLabel = (skin) => (skin.name === 'default' ? champion.name : skin.name)
  const playing = autoplay ?? !reduce
  const running = active && playing && !paused && inView && total > 1

  /* autoplay: trece la skin-ul următor; repornește la fiecare schimbare */
  useEffect(() => {
    if (!running) return
    const id = setTimeout(() => setActiveIndex((i) => (i + 1) % total), AUTOPLAY_MS)
    return () => clearTimeout(id)
  }, [running, activeIndex, total])

  /* caruselul de miniaturi urmărește skin-ul activ */
  useEffect(() => {
    api?.scrollTo(activeIndex)
  }, [api, activeIndex])

  /* încarcă din timp imaginea următoare, ca schimbarea să fie curată */
  useEffect(() => {
    if (!active || !nextSplash) return
    const img = new Image()
    img.src = nextSplash
  }, [active, nextSplash])

  if (!activeSkin) return null

  const splash = getChampSkinSplash(champion.id, activeSkin.num)

  return (
    <MotionConfig reducedMotion="user">
      <section
        id={compact ? undefined : 'skins'}
        ref={sectionRef}
        aria-labelledby={`${ringId}-heading`}
        className="champion-skins-section relative flex min-h-[max(100svh,34rem)] flex-col overflow-hidden bg-[#010a13]"
      >
        <h2 id={`${ringId}-heading`} className="sr-only">{t('avaible_skins')}</h2>
        {/* ===== Splash pe tot ecranul ===== */}
        <div className="absolute inset-0">
          <SkinSplash key={splash} src={splash} fallback={getChampSkinSplash(champion.id, 0)} label={skinLabel(activeSkin)} />
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[var(--header-height)] bg-linear-to-b from-[#010a13]/65 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[62%] bg-gradient-to-t from-[#010a13] via-[#010a13]/80 to-transparent" />
        </div>

        {/* ===== Conținut ===== */}
        <div className="relative z-20 flex flex-1 flex-col justify-end pt-[calc(var(--header-height)+0.75rem)] pb-5 sm:pb-8">
          <div className="mx-auto w-full px-3 min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px]">
            {/* Nume skin + control autoplay */}
            <div className="flex items-end justify-between gap-4">
              <div className="min-w-0">
                <p className="mb-1 text-xs font-extrabold tracking-[3px] text-[#c8a84b]">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </p>
                <AnimatePresence mode="wait" initial={false}>
                  <Motion.h3
                    key={activeSkin.id}
                    className="wrap-break-word text-[clamp(1.75rem,5vw,4rem)] font-black uppercase italic leading-[0.95] tracking-[2px] text-[#f0e6d2] [text-shadow:0_0_24px_rgba(0,0,0,0.8)]"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease } }}
                    exit={{ opacity: 0, y: -16, transition: { duration: 0.2 } }}
                  >
                    {skinLabel(activeSkin)}
                  </Motion.h3>
                </AnimatePresence>
              </div>

              {total > 1 && (
                <button
                  type="button"
                  onClick={() => setAutoplay(!playing)}
                  aria-pressed={playing}
                  aria-label={
                    playing
                      ? t('pause_slideshow', { defaultValue: 'Pause slideshow' })
                      : t('play_slideshow', { defaultValue: 'Play slideshow' })
                  }
                  className="grid size-10 shrink-0 place-items-center rounded-full border border-[#c8a84b]/50 bg-[#010a13]/70 text-[#c8a84b] transition-colors hover:bg-[#c8a84b] hover:text-[#010a13] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f0e6d2]"
                >
                  {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
                </button>
              )}
            </div>

            {/* Bara de progres pentru autoplay */}
            <div className="mt-4 h-0.5 w-full bg-[#f0e6d2]/10">
              <Motion.div
                key={`${activeIndex}-${running}`}
                className="h-full origin-left bg-[#c8a84b]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: running ? 1 : 0 }}
                transition={{ duration: running ? AUTOPLAY_MS / 1000 : 0, ease: 'linear' }}
              />
            </div>

            {/* Miniaturi: carusel shadcn, pauză la hover / focus */}
            <div
              className="mt-4 px-1 sm:px-6"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocus={() => setPaused(true)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false)
              }}
            >
              <Carousel
                setApi={setApi}
                opts={{ align: 'start', dragFree: true, containScroll: 'trimSnaps' }}
                aria-label={t('avaible_skins')}
              >
                <CarouselContent className="-ml-3">
                  {skins.map((skin, index) => {
                    const active = index === activeIndex
                    return (
                      <CarouselItem
                        key={skin.id}
                        className="basis-[45%] pl-3 sm:basis-1/3 lg:basis-1/5 xl:basis-1/6"
                      >
                        <button
                          type="button"
                          aria-pressed={active}
                          onClick={() => setActiveIndex(index)}
                          className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f0e6d2]"
                        >
                          <div className="relative aspect-video overflow-hidden border border-[#1e2328]">
                            {active && (
                              <Motion.span
                                layoutId={`${ringId}-skin-ring`}
                                className="absolute inset-0 z-10 border-2 border-[#c8a84b] shadow-[inset_0_0_14px_rgba(200,168,75,0.4)]"
                                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                              />
                            )}
                            <img
                              src={getChampSkinSplash(champion.id, skin.num)}
                              alt=""
                              loading="lazy"
                              className={`h-full w-full object-cover transition duration-300 group-hover:scale-110 group-hover:brightness-100 ${
                                active ? 'scale-110 brightness-100' : 'brightness-[0.6]'
                              }`}
                            />
                          </div>
                          <p
                            title={skin.name === 'default' ? 'Classic' : skin.name}
                            className={`mt-2 truncate text-center text-[0.7rem] font-extrabold uppercase tracking-[1px] transition-colors ${
                              active ? 'text-[#c8a84b]' : 'text-[#a09b8c]'
                            }`}
                          >
                            {skin.name === 'default'
                              ? t('classic_skin', { defaultValue: 'Classic' })
                              : skin.name}
                          </p>
                        </button>
                      </CarouselItem>
                    )
                  })}
                </CarouselContent>

                <CarouselPrevious className="-left-1 hidden size-8 border-[#c8a84b]/50 bg-[#010a13]/90 text-[#c8a84b] hover:bg-[#c8a84b] hover:text-[#010a13] sm:-left-6 sm:inline-flex" />
                <CarouselNext className="-right-1 hidden size-8 border-[#c8a84b]/50 bg-[#010a13]/90 text-[#c8a84b] hover:bg-[#c8a84b] hover:text-[#010a13] sm:-right-6 sm:inline-flex" />
              </Carousel>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
