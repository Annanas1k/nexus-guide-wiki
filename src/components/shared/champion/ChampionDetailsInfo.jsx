'use client'

import { useRef, useState } from 'react'
import {
  motion as Motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { StatRow } from './StatRow'
import { getChampSplash } from '@/utils/helpers'
import { useTranslation } from 'react-i18next'

const STEPS = [
  { key: 'section_intro', at: 0 },
  { key: 'section_details', at: 0.75 },
]

function StatBox({ label, value }) {
  return (
    <div className="min-w-[150px] border border-[rgba(200,168,75,0.2)] bg-[rgba(1,10,19,0.6)] px-5 py-2.5 text-left">
      <span className="block text-[0.65rem] font-extrabold uppercase tracking-[1px] text-[#777]">
        {label}
      </span>
      <span className="text-[0.9rem] font-extrabold uppercase text-[#c8a84b]">{value}</span>
    </div>
  )
}

export const ChampionDetailsInfo = ({ champion }) => {
  const { t } = useTranslation()
  const reduce = useReducedMotion()
  const sectionRef = useRef(null)
  const [step, setStep] = useState(0)

  const difficultyLabel =
    champion.info.difficulty < 4 ? 'low' : champion.info.difficulty < 8 ? 'medium' : 'high'

  /* ---------- progresul scroll-ului (0 → 1) ---------- */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 })
  const finished = useMotionValue(1)
  // cu "reduce motion" arătăm direct ecranul cu detalii, fără scroll animat
  const p = reduce ? finished : smooth

  useMotionValueEvent(p, 'change', (v) => setStep(v < 0.3 ? 0 : 1))

  /* ---------- fundal ---------- */
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.05])
  const imgOpacity = useTransform(p, [0, 0.3], [1, 0.5])
  const bottomShade = useTransform(p, [0, 0.3], [1, 0.55])
  const sideShade = useTransform(p, [0.08, 0.35], [0, 1])

  const introOpacity = useTransform(p, [0.08, 0.32], [1, 0])
  const introY = useTransform(p, [0.08, 0.32], [0, -36])
  const detailsOpacity = useTransform(p, [0.24, 0.56], [0, 1])
  const detailsY = useTransform(p, [0.24, 0.56], [32, 0])

  const goTo = (at) => {
    const el = sectionRef.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const range = Math.max(0, el.offsetHeight - document.documentElement.clientHeight)
    window.scrollTo({ top: top + range * at, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    // înălțimea mare creează "distanța de scroll"; conținutul rămâne fix (sticky)
    <section
      ref={sectionRef}
      className={`relative bg-[#010a13] ${reduce ? '' : 'min-h-[220svh]'}`}
    >
      <div className={reduce ? 'relative min-h-svh' : 'sticky top-0 h-svh overflow-hidden'}>
        {/* ===== Fundal ===== */}
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
          <Motion.img
            src={getChampSplash(champion.id)}
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-center"
            style={{ opacity: imgOpacity, scale: reduce ? 1 : imgScale }}
          />
          <Motion.div
            className="absolute inset-0"
            style={{
              opacity: bottomShade,
              background:
                'linear-gradient(to top, #010a13 0%, rgba(1,10,19,0.6) 30%, transparent 65%)',
            }}
          />
          <Motion.div
            className="absolute inset-0"
            style={{
              opacity: sideShade,
              background:
                'radial-gradient(circle at 20% 50%, transparent 0%, rgba(1, 10, 19, 0.8) 70%, #010a13 100%)',
            }}
          />
        </div>

        {/* ===== Puncte de navigare (stânga) ===== */}
        {!reduce && (
          <nav
            aria-label="Champion sections"
            className="absolute left-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-5 md:flex lg:left-8"
          >
            {STEPS.map((s, i) => (
              <button
                key={s.key}
                type="button"
                onClick={() => goTo(s.at)}
                aria-label={t(s.key)}
                aria-current={step === i ? 'step' : undefined}
                className={`grid size-6 place-items-center rounded-full border-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8a84b] ${
                  step === i ? 'border-[#c8a84b]' : 'border-[#f0e6d2]/40 hover:border-[#f0e6d2]'
                }`}
              >
                <span
                  className={`size-2 rounded-full bg-[#c8a84b] transition-transform ${
                    step === i ? 'scale-100' : 'scale-0'
                  }`}
                />
              </button>
            ))}
          </nav>
        )}

        {/* ===== Ecranul 1: titlu + nume, centrat jos ===== */}
        <Motion.div
          style={{ opacity: introOpacity, y: introY }}
          className="pointer-events-none absolute inset-x-0 bottom-[12svh] z-20 flex flex-col items-center px-4 text-center"
        >
          <div aria-hidden="true" className="flex items-center gap-4">
            <span className="h-px w-8 bg-[#c8a84b]/60 sm:w-20" />
            <p className="text-sm font-extrabold uppercase italic tracking-[0.3em] text-[#c8a84b] sm:text-lg">
              {champion.title}
            </p>
            <span className="h-px w-8 bg-[#c8a84b]/60 sm:w-20" />
          </div>
          <div className="relative mt-2 max-w-full">
            <p aria-hidden="true" className="wrap-anywhere text-[clamp(3rem,11vw,8.5rem)] font-black uppercase italic leading-[0.9] tracking-[-2px] text-[#f0e6d2] drop-shadow-[0_4px_30px_rgba(0,0,0,0.8)]">
              {champion.name}
            </p>
            {!reduce && step === 0 && (
              <button
                type="button"
                aria-label={t(STEPS[1].key)}
                onClick={() => goTo(STEPS[1].at)}
                className="group pointer-events-auto absolute inset-x-0 top-full flex h-10 items-center text-[#c8a84b] transition-colors hover:text-[#f0e6d2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c8a84b]"
              >
                <span aria-hidden="true" className="relative h-[3px] w-full bg-linear-to-r from-transparent via-current to-transparent">
                  <span className="absolute top-full left-1/2 grid h-6 w-8 -translate-x-1/2 justify-items-center transition-transform group-hover:translate-y-0.5 motion-reduce:transition-none">
                    <span className="absolute top-[-10px] size-5 rotate-45 border-r-2 border-b-2 border-current" />
                    <span className="absolute top-[-2px] size-4 rotate-45 border-r-2 border-b-2 border-current" />
                    <span className="absolute top-[5px] size-3 rotate-45 border-r-2 border-b-2 border-current" />
                  </span>
                </span>
              </button>
            )}
          </div>
        </Motion.div>

        <Motion.div
          className={`z-10 flex items-end ${reduce ? 'relative min-h-svh' : 'absolute inset-0'}`}
          style={{ opacity: detailsOpacity, y: detailsY }}
        >
          <div className="mx-auto w-full px-3 min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px]">
            <div className="-mx-3 flex flex-wrap items-end pb-8 pt-[var(--header-height)] [&>*]:px-3 min-[992px]:pb-12">
              {/* Stânga: titlu, nume, lore, stat boxes */}
              <div className="mb-6 w-full min-[992px]:mb-0 min-[992px]:w-7/12">
                <p
                  className="mb-[5px] text-[1.2rem] font-extrabold uppercase italic tracking-[4px] text-[#c8a84b]"
                >
                  {champion.title}
                </p>

                <h1
                  className="mb-5 text-[clamp(3rem,9vw,6rem)] font-black uppercase italic leading-[0.9] tracking-[-2px] text-[#f0e6d2]"
                >
                  {champion.name}
                </h1>

                <div
                  aria-hidden="true"
                  className="mb-6 h-[3px] w-[100px] bg-[#c8a84b] shadow-[0_0_15px_#c8a84b]"
                />

                <p
                  className="line-clamp-5 max-w-[550px] text-base leading-[1.7] text-[#a09b8c] min-[992px]:line-clamp-none min-[992px]:text-[1.1rem]"
                >
                  {champion.lore}
                </p>

                <div
                  className="mt-6 flex flex-wrap items-center gap-4 min-[992px]:mt-10 min-[992px]:gap-6"
                >
                  <StatBox label={t('role_stats')} value={champion.tags.join(' / ')} />
                  <StatBox
                    label={t('difficulty_stats')}
                    value={t(`difficulty_${difficultyLabel}`, {
                      defaultValue: difficultyLabel.toUpperCase(),
                    })}
                  />
                </div>
              </div>

              {/* Dreapta: panoul cu statistici */}
              <div className="w-full min-[992px]:ml-[8.3333%] min-[992px]:w-4/12">
                <div
                  className="border-t-2 border-[#c8a84b] bg-[rgba(1,10,19,0.8)] p-5 backdrop-blur-[10px] min-[992px]:p-[30px]"
                >
                  <h2 className="mb-5 flex items-center gap-2.5 font-extrabold tracking-[3px] text-[#f0e6d2] min-[992px]:mb-6">
                    <span className="h-[15px] w-1 bg-[#c8a84b]" />
                    {t('champion_stats', { defaultValue: 'CHAMPION STATS' })}
                  </h2>
                  <div>
                    <StatRow
                      label={t('stat_attack', { defaultValue: 'Attack' })}
                      value={champion.info.attack}
                    />
                    <StatRow
                      label={t('stat_defense', { defaultValue: 'Defense' })}
                      value={champion.info.defense}
                    />
                    <StatRow
                      label={t('stat_magic', { defaultValue: 'Magic' })}
                      value={champion.info.magic}
                    />
                    <StatRow
                      label={t('difficulty_label', { defaultValue: 'Difficulty' })}
                      value={champion.info.difficulty}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Motion.div>
      </div>
    </section>
  )
}
