'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useCompactLayout } from '@/hooks/useCompactLayout'
import {
  AnimatePresence,
  MotionConfig,
  animate,
  motion as Motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getChampSplash } from '@/utils/helpers'
import { useTranslation } from 'react-i18next'

/* Campionii din felii (id = id-ul din Data Dragon). Poți schimba lista oricând. */
const CHAMPIONS = [
  { id: 'Ahri', name: 'Ahri', title: 'The Nine-Tailed Fox', focusX: 58 },
  { id: 'Garen', name: 'Garen', title: 'The Might of Demacia', focusX: 77 },
  { id: 'Yasuo', name: 'Yasuo', title: 'The Unforgiven', focusX: 76 },
  { id: 'Jinx', name: 'Jinx', title: 'The Loose Cannon', focusX: 62 },
  { id: 'Thresh', name: 'Thresh', title: 'The Chain Warden', focusX: 61 },
  { id: 'Zed', name: 'Zed', title: 'The Master of Shadows', focusX: 62 },
  { id: 'Viego', name: 'Viego', title: 'The Ruined King', focusX: 73 },
]

const ease = [0.22, 1, 0.36, 1]
const CONTAINER =
  'mx-auto w-full px-3 min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px]'

/* număr care urcă de la 0 când ajunge pe ecran */
function CountUp({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const value = useMotionValue(0)
  const rounded = useTransform(value, (v) => Math.round(v))

  useEffect(() => {
    if (!inView) return
    const controls = animate(value, to, { duration: 1.8, ease })
    return () => controls.stop()
  }, [inView, to, value])

  return (
    <span ref={ref}>
      <Motion.span>{rounded}</Motion.span>
      {suffix}
    </span>
  )
}

export const HeroSection = () => {
  const { t } = useTranslation()
  const reduce = useReducedMotion()
  const hoverTimer = useRef(null)
  const [active, setActive] = useState(0)
  const champ = CHAMPIONS[active]

  /* paralaxă ușoară după mouse */
  const mx = useMotionValue(0)
  const smx = useSpring(mx, { stiffness: 60, damping: 20 })
  const imgX = useTransform(smx, [-0.5, 0.5], ['-2.5%', '2.5%'])
  const handlePointerMove = (e) => {
    if (reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
  }

  useEffect(() => () => clearTimeout(hoverTimer.current), [])

  // hover cu mică întârziere, ca feliile să nu sară când treci mouse-ul peste ele
  const selectSoon = (i) => {
    clearTimeout(hoverTimer.current)
    hoverTimer.current = setTimeout(() => setActive(i), 150)
  }
  const cancelSoon = () => clearTimeout(hoverTimer.current)

  const scrollToMap = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    const hash = event.currentTarget.hash
    const target = document.getElementById(hash.slice(1))
    if (!target) return

    event.preventDefault()
    if (window.location.hash !== hash) window.history.pushState(null, '', hash)
    target.focus({ preventScroll: true })
    target.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth', block: 'start' })
  }

  const compact = useCompactLayout()
  const titleWords = [
    ...t('hero_title_part1').split(' ').map((w) => ({ w, accent: false })),
    ...t('hero_title_accent').split(' ').map((w) => ({ w, accent: true })),
  ]

  const stats = [
    { key: 'stat_champions', node: <CountUp to={160} suffix="+" /> },
    { key: 'stat_team', node: '5v5' },
    { key: 'stat_lanes', node: <CountUp to={3} /> },
    { key: 'stat_strategies', node: '∞' },
  ]

  return (
    <MotionConfig reducedMotion="user">
      <section
        onPointerMove={handlePointerMove}
        className="home-hero relative min-h-svh overflow-hidden bg-[#010a13] text-[#f8f9fa]"
      >
        {/* ===== Felii cu campioni: luminoase, se extind la hover / click ===== */}
        <div
          role="group"
          aria-label={t('hero_slices', { defaultValue: 'Featured champions' })}
          aria-hidden={compact || undefined}
          className="home-hero-slices absolute inset-y-0 -left-[4vw] -right-[4vw] flex"
        >
          {CHAMPIONS.map((c, i) => {
            const isActive = i === active
            const cropShift = ((50 - c.focusX) * 68) / 100
            return (
              <Motion.button
                key={c.id}
                type="button"
                aria-label={c.name}
                tabIndex={compact ? -1 : undefined}
                aria-pressed={isActive}
                onClick={() => setActive(i)}
                onPointerEnter={(e) => e.pointerType === 'mouse' && selectSoon(i)}
                onPointerLeave={cancelSoon}
                className="relative block h-full min-w-0 basis-0 cursor-pointer overflow-hidden [container-type:inline-size] border-r border-[#c8a84b]/20 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#f0e6d2]"
                style={{ skewX: -6 }}
                initial={{ y: '100%', opacity: 0, flexGrow: isActive ? 6 : 1 }}
                animate={{ y: 0, opacity: 1, flexGrow: isActive ? 6 : 1 }}
                transition={{
                  flexGrow: { type: 'spring', stiffness: 110, damping: 20 },
                  y: { duration: 0.9, ease, delay: 0.1 + i * 0.07 },
                  opacity: { duration: 0.6, delay: 0.1 + i * 0.07 },
                }}
              >
                {/* imagine cu lățime fixă, contra-înclinată: felia o dezvăluie, nu o întinde */}
                <Motion.span
                  className="absolute inset-y-0 -ml-[34vw] block w-[68vw]"
                  style={{
                    // Keep enough artwork on the right when the slice expands or the parallax moves left.
                    left: `calc(50% + max(${cropShift}vw, 50cqw - 32vw))`,
                    skewX: 6,
                    x: imgX,
                  }}
                >
                  <Motion.img
                    src={getChampSplash(c.id)}
                    alt=""
                    className="h-full w-full object-cover saturate-[1.1]"
                    style={{ objectPosition: `${c.focusX}% center` }}
                    animate={{ scale: isActive ? 1.08 : 1.2 }}
                    transition={{ duration: 1.2, ease }}
                  />
                </Motion.span>
                {/* doar o umbră foarte ușoară pe feliile inactive, ca cea activă să iasă în față */}
                <Motion.span
                  className="absolute inset-0 bg-[#010a13]"
                  animate={{ opacity: isActive ? 0 : 0.25 }}
                  transition={{ duration: 0.6 }}
                />
              </Motion.button>
            )
          })}
        </div>

        {/* Gradient doar jos (pentru text) și foarte discret sus (pentru header) */}
        <div className="home-hero-scrim pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[62%] bg-gradient-to-t from-[#010a13] via-[#010a13]/65 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28 bg-gradient-to-b from-[#010a13]/60 to-transparent" />

        {/* ===== Conținut: simplu, ancorat jos-stânga ===== */}
        <div className="home-hero-content pointer-events-none relative z-20 flex min-h-svh flex-col justify-end pb-6 pt-[calc(var(--header-height)+1.5rem)] sm:pb-8">
          <div className={CONTAINER}>
            <div className="max-w-[620px]">
              <Motion.div
                className="mb-4 text-[0.75rem] font-bold uppercase tracking-[3px] text-[#c8a84b]"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease, delay: 0.3 }}
              >
                {t('hero_eyebrow')}
              </Motion.div>

              <h1 className="home-hero-title mb-4 text-[clamp(2.25rem,6vw,4.5rem)] font-bold uppercase leading-[1.05] [text-shadow:0_2px_24px_rgba(1,10,19,0.85)]">
                {titleWords.map(({ w, accent }, i) => (
                  <span
                    key={`${w}-${i}`}
                    className="mr-[0.25em] inline-block overflow-hidden pb-[0.08em] align-bottom"
                  >
                    <Motion.span
                      className={`inline-block ${accent ? 'text-[#c8a84b]' : ''}`}
                      initial={{ y: '110%' }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.8, ease, delay: 0.4 + i * 0.08 }}
                    >
                      {w}
                    </Motion.span>
                  </span>
                ))}
              </h1>

              <Motion.p
                className="home-hero-description mb-7 max-w-[520px] text-base font-light text-[#f0e6d2]/85 [text-shadow:0_1px_16px_rgba(1,10,19,0.9)] sm:text-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease, delay: 0.8 }}
              >
                {t('hero_description')}
              </Motion.p>

              <Motion.div
                className="pointer-events-auto inline-block"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease, delay: 0.95 }}
              >
                <Button
                  asChild
                  variant="outline"
                  className="group h-auto rounded-none border-2 border-[#ffc107] bg-[#010a13]/40 px-6 py-3.5 font-bold uppercase text-[#ffc107] hover:bg-[#ffc107] hover:text-black"
                >
                  <a href="#map-section" onClick={scrollToMap}>
                    {t('hero_cta')}
                    <svg
                      data-icon="inline-end"
                      viewBox="0 0 14 14"
                      fill="none"
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-1"
                    >
                      <path
                        d="M3 7h8M7 3l4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                </Button>
              </Motion.div>
            </div>

            {/* Bară subțire jos: statistici (stânga) + campionul curent (dreapta) */}
            <Motion.div
              className="home-hero-summary mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-[#f0e6d2]/15 pt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.1 }}
            >
              <dl className="home-hero-stats flex flex-wrap items-center gap-x-6 gap-y-2">
                {stats.map(({ key, node }, i) => (
                  <div
                    key={key}
                    className={`flex items-baseline gap-2 ${i > 0 ? 'sm:border-l sm:border-[#f0e6d2]/20 sm:pl-6' : ''}`}
                  >
                    <dt className="order-2 text-[0.7rem] uppercase tracking-[2px] text-[#f0e6d2]/60">
                      {t(key)}
                    </dt>
                    <dd className="order-1 text-xl font-bold">{node}</dd>
                  </div>
                ))}
              </dl>

              <div className="home-hero-picker hidden" aria-label={t('hero_slices', { defaultValue: 'Featured champions' })} role="group">
                {CHAMPIONS.map((featured, index) => (
                  <Button
                    key={featured.id}
                    type="button"
                    variant="outline"
                    size="sm"
                    aria-pressed={active === index}
                    onClick={() => setActive(index)}
                  >
                    {featured.name}
                  </Button>
                ))}
              </div>

              <div className="pointer-events-auto min-h-6">
                <AnimatePresence mode="wait" initial={false}>
                  <Motion.div
                    key={champ.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0, transition: { duration: 0.4, ease } }}
                    exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
                  >
                    <Link
                      href={`/champions/${champ.id}`}
                      className="group inline-flex items-center gap-2 text-sm text-[#f0e6d2]/80 transition-colors hover:text-[#c8a84b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f0e6d2]"
                    >
                      <span className="font-extrabold uppercase italic text-[#f0e6d2] group-hover:text-[#c8a84b]">
                        {champ.name}
                      </span>
                      <span className="hidden text-[#a09b8c] sm:inline">{champ.title}</span>
                      <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  </Motion.div>
                </AnimatePresence>
              </div>
            </Motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}