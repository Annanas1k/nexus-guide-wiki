'use client'

import { useRouter } from 'next/navigation'
import { motion as Motion, useReducedMotion } from 'motion/react'
import { cn } from '@/lib/utils'
import { useCatalogStore } from '@/stores/catalogStore'
import { useTranslation } from 'react-i18next'
import { LoadingSpinner } from '../NotFound/LoadingSpinner'
import { getRunePathSlug } from './runeRoutes'

const PATH_SUBTITLES = {
  8000: 'Become a legend',
  8100: 'Hunt and eliminate prey',
  8200: 'Unleash destruction',
  8400: 'Live forever',
  8300: 'Outwit mere mortals',
}

const PATH_COLORS = {
  8000: '[--rune-accent:#c8a84b]',
  8100: '[--rune-accent:#c0374a]',
  8200: '[--rune-accent:#7b57cc]',
  8400: '[--rune-accent:#4caa6e]',
  8300: '[--rune-accent:#4abfcf]',
}

const PATH_ART = {
  8000: '/runes/Precision_Loading.jpg',
  8100: '/runes/Domination_Loading.jpg',
  8200: '/runes/Sorcery_Loading.jpg',
  8400: '/runes/Resolve_Loading.jpg',
  8300: '/runes/Inspiration_Loading.jpg',
}

const ENTRANCE_EASE = [0.22, 1, 0.36, 1]
const DDRAGON = 'https://ddragon.leagueoflegends.com/cdn/img/'

export const RunesPage = () => {
  const paths = useCatalogStore(state => state.runes)
  const loading = useCatalogStore(state => state.loading)
  const router = useRouter()
  const { t } = useTranslation()
  const reduceMotion = useReducedMotion()

  if (loading) return <LoadingSpinner />

  return (
    <div className="flex h-dvh flex-col bg-[#05070a] font-[Syne,Rajdhani,sans-serif]">
      <div
        className={cn(
          'flex min-h-0 w-full flex-1 flex-col overflow-hidden bg-[#010a13] md:flex-row',
          // cand treci peste un panou, ceilalti se estompeaza usor
          '[&:hover>button:not(:hover)]:brightness-80 [&:hover>button:not(:hover)]:saturate-75',
        )}
      >
        {paths.map((path, index) => {
          const keystones = path.slots[0]?.runes || []
          const art = PATH_ART[path.id]

          return (
            <Motion.button
              key={path.id}
              type="button"
              aria-label={path.name}
              className={cn(
                'group relative isolate min-h-0 min-w-0 flex-1 cursor-pointer overflow-hidden max-md:first:basis-[var(--header-height)]',
                'border border-[#c8a84b]/15 bg-[#06090e] text-left',
                // hover: panoul se largeste (accordion) si primeste un chenar auriu/colorat
                'transition-[flex-grow,filter,border-color,box-shadow] duration-900 ease-[cubic-bezier(0.22,1,0.36,1)]',
                'motion-safe:md:hover:grow-[1.1] motion-safe:md:focus-visible:grow-[1.1]',
                'hover:border-(--rune-accent)/70 hover:shadow-[inset_0_0_40px_var(--rune-glow)]',
                'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--rune-accent)',
                '[--rune-glow:color-mix(in_srgb,var(--rune-accent)_30%,transparent)]',
                PATH_COLORS[path.id] || PATH_COLORS[8000],
              )}
              // O singura intrare orchestrata: panourile se "dezvaluie" de jos in sus, pe rand
              initial={reduceMotion ? false : { clipPath: 'inset(22% 0% 0% 0%)', opacity: 0 }}
              animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
              transition={{ delay: index * 0.12, duration: 1.35, ease: ENTRANCE_EASE }}
              onClick={() => router.push(`/runes/${getRunePathSlug(path)}`)}
            >
              {/* Fundal: artwork daca exista, altfel gradient in culoarea path-ului */}
              {art ? (
                <img
                  src={art}
                  alt=""
                  className="absolute inset-0 -z-30 size-full object-cover object-[center_35%] transition-transform duration-1000 ease-out motion-safe:group-hover:scale-[1.025] md:object-top"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-30 bg-[linear-gradient(to_bottom,color-mix(in_srgb,var(--rune-accent)_18%,#0b1017)_0%,#070a10_70%,#04060a_100%)]"
                />
              )}

              {/* Lumina din spatele simbolului */}
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_38%,color-mix(in_srgb,var(--rune-accent)_42%,transparent)_0%,transparent_62%)] opacity-50 transition-opacity duration-500 group-hover:opacity-100"
              />

              {/* Linie de lumina care urca la hover */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-linear-to-t from-(--rune-accent)/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />

              {/* Degrade jos, pentru lizibilitatea textului */}
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-[5] bg-linear-to-l from-[#010a13]/50 to-transparent md:inset-y-auto md:bottom-0 md:h-1/2 md:bg-linear-to-t"
              />

              {/* Text + iconite keystone */}
              <span
                className={cn(
                  'absolute right-2 bottom-1.5 left-1/3 flex flex-col items-center border border-[#c8a84b]/40 px-2 py-1.5 text-center md:inset-x-2 md:bottom-3 md:px-3 md:py-4 lg:inset-x-4 lg:bottom-5',
                  'bg-linear-to-t from-[#010a13]/65 to-[#162330]/20 shadow-[0_4px_16px_#0005] backdrop-blur-[2px]',
                  'before:absolute before:inset-x-1/4 before:-top-px before:h-px before:bg-linear-to-r before:from-transparent before:via-[#e2c47b] before:to-transparent',
                  '[text-shadow:0_1px_4px_#010a13,0_0_8px_#010a13]',
                )}
              >
                <span className="text-sm leading-tight font-bold tracking-[0.13em] text-[#fcf2d9] uppercase transition-colors duration-300 group-hover:text-[#e2c47b] md:text-base lg:text-xl">
                  {path.name}
                </span>

                <span className="mt-0.5 text-[10px] leading-tight tracking-[0.06em] text-[#dfd3b9] md:mt-1 md:text-xs">
                  {t(`rune_subtitle_${path.id}`, { defaultValue: PATH_SUBTITLES[path.id] || '' })}
                </span>

                <span
                  aria-hidden="true"
                  className="my-3 h-px w-10 bg-linear-to-r from-transparent via-(--rune-accent) to-transparent opacity-75 transition-[opacity,width] duration-500 group-hover:w-24 group-hover:opacity-100 max-md:hidden"
                />

                <span className="mt-1 flex flex-wrap justify-center gap-1 md:mt-0 md:gap-2">
                  {keystones.map((rune, i) => (
                    <img
                      key={rune.id}
                      className={cn(
                        'size-[22px] rounded-full border border-(--rune-accent)/45 bg-black/65 object-cover md:size-[30px] lg:size-9',
                        'transition-[transform,opacity,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
                        'group-hover:border-(--rune-accent) group-hover:shadow-[0_0_10px_var(--rune-glow)]',
                        'motion-safe:group-hover:-translate-y-1',
                      )}
                      style={{ transitionDelay: `${i * 40}ms` }}
                      src={`${DDRAGON}${rune.icon}`}
                      alt={rune.name}
                      title={rune.name}
                    />
                  ))}
                </span>
              </span>
            </Motion.button>
          )
        })}
      </div>
    </div>
  )
}
