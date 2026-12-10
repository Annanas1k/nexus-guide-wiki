'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion as Motion, useReducedMotion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { useCatalogResource } from '@/hooks/useCatalogResource'
import { cn } from '@/lib/utils'
import { RuneNode } from '@/components/shared/rune/RuneNode'
import { getRunePathSlug, getRuneSlug, readRuneSlug } from './runeRoutes'

const DDRAGON = 'https://ddragon.leagueoflegends.com/cdn/img/'
const ENTRANCE_EASE = [0.22, 1, 0.36, 1]

const PATH_COLORS = {
  8000: '[--rune-accent:#c8a84b]',
  8100: '[--rune-accent:#d04455]',
  8200: '[--rune-accent:#8f86ff]',
  8400: '[--rune-accent:#4caa6e]',
  8300: '[--rune-accent:#4abfcf]',
}

const PATH_ART = {
  8000: '/runes/Precision_splash_art.webp',
  8100: '/runes/Domination_splash_art.webp',
  8200: '/runes/Sorcery_splash_art.webp',
  8400: '/runes/Resolve_splash_art.webp',
  8300: '/runes/Inspiration_splash_art.webp',
}

/* ------------------------------------------------------------------ */
/*  Text bogat: transforma descrierea din Data Dragon in paragrafe     */
/*  curate, pastrand culorile cuvintelor-cheie (adaptive damage etc.)  */
/* ------------------------------------------------------------------ */
const decode = (s) => s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
const stripTags = (s) => decode(s.replace(/<[^>]*>/g, ''))
const FONT_RE = /<font[^>]*?color=['"]?(#[0-9a-f]{3,8})['"]?[^>]*>([\s\S]*?)<\/font>/gi

const toParagraphs = (html = '') =>
  html
    .replace(/<li[^>]*>/gi, '<br>• ')
    .replace(/<\/(li|ul|ol)>|<(ul|ol)[^>]*>/gi, '')
    .split(/<br\s*\/?>/i)
    .map((s) => s.trim())
    .filter((s) => stripTags(s).trim())

const renderInline = (paragraph) => {
  const out = []
  let last = 0
  let match
  FONT_RE.lastIndex = 0
  while ((match = FONT_RE.exec(paragraph))) {
    if (match.index > last) out.push(stripTags(paragraph.slice(last, match.index)))
    out.push(
      <span key={match.index} style={{ color: match[1] }} className="font-semibold">
        {stripTags(match[2])}
      </span>,
    )
    last = FONT_RE.lastIndex
  }
  if (last < paragraph.length) out.push(stripTags(paragraph.slice(last)))
  return out
}

/** Linie aurie subtire intre randuri, cu cate un mic cerc la capete. */
const SlotDivider = () => (
  <span
    aria-hidden="true"
    className={cn(
      'rune-slot-divider absolute top-0 right-2 left-[76px] h-px bg-linear-to-r from-[#c8a84b]/70 via-[#c8a84b]/30 to-transparent',
      'before:absolute before:top-1/2 before:left-0 before:size-[5px] before:-translate-x-1/2 before:-translate-y-1/2 before:rounded-full before:border before:border-[#c8a84b]/70 before:bg-[#05070a]',
    )}
  />
)

/* ------------------------------------------------------------------ */
/*  Panoul cu informatia despre runa                                   */
/* ------------------------------------------------------------------ */
const RuneInfo = ({ rune, path, slotLabel, reduceMotion }) => {
  const { t } = useTranslation()

  if (!rune) return null

  const shortText = stripTags(rune.shortDesc ?? '').trim()
  const longParagraphs = toParagraphs(rune.longDesc ?? rune.description ?? rune.desc ?? '')
  const longPlain = longParagraphs.map(stripTags).join(' ').replace(/\s+/g, ' ').trim()
  const showLong = longParagraphs.length > 0 && longPlain !== shortText

  return (
    <article
      aria-live="polite"
      className="rune-info relative w-full max-w-[550px] overflow-hidden rounded-lg border border-white/8 bg-[#05070a]/70 p-6 shadow-[0_24px_70px_#000000b0] backdrop-blur-md sm:p-7"
    >
      {/* fir de lumina colorata sus */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-(--rune-accent) to-transparent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 size-64 rounded-full bg-(--rune-accent)/15 blur-3xl"
      />

      <AnimatePresence initial={false}>
        <Motion.div
          key={rune.id}
          initial={reduceMotion ? false : { opacity: 0.65, y: 3 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.22, ease: ENTRANCE_EASE }}
        >
          <header className="rune-info-header relative mb-6 flex items-center gap-5">
            <div className="relative flex size-[92px] shrink-0 items-center justify-center">
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-dashed border-(--rune-accent)/45"
              />
              <span className="flex size-[74px] items-center justify-center rounded-full border border-(--rune-accent)/70 bg-black/60 shadow-[0_0_26px_var(--rune-glow),inset_0_0_14px_#000000a0]">
                <img
                  className="size-[56px] rounded-full object-cover"
                  src={`${DDRAGON}${rune.icon}`}
                  alt=""
                />
              </span>
            </div>

            <div className="min-w-0">
              <div className="mb-1.5 flex flex-wrap items-center gap-2 text-[11px] text-[#c8bea5]/60">
                <span className="rounded-full border border-(--rune-accent)/40 bg-(--rune-accent)/10 px-2.5 py-0.5 text-(--rune-accent)">
                  {slotLabel}
                </span>
                <span>{path.name}</span>
              </div>
              <h2 className="text-[28px] leading-[1.1] font-bold text-[#f1ead6] sm:text-[32px]">{rune.name}</h2>
            </div>
          </header>

          {shortText && (
            <p className="relative mb-5 text-[16px] leading-relaxed text-[#ddd6c1]">{shortText}</p>
          )}

          {showLong && (
            <section className="relative border-l-2 border-(--rune-accent)/50 pl-4">
              <h3 className="mb-2.5 text-[11px] tracking-[0.18em] text-(--rune-accent)/80 uppercase">
                {t('rune_details', { defaultValue: 'Details' })}
              </h3>
              <div className="space-y-3 text-[14px] leading-[1.65] text-[#c8bea5]/85">
                {longParagraphs.map((p, i) => (
                  <p key={i}>{renderInline(p)}</p>
                ))}
              </div>
            </section>
          )}
        </Motion.div>
      </AnimatePresence>
    </article>
  )
}

/* ------------------------------------------------------------------ */
/*  Pagina                                                             */
/* ------------------------------------------------------------------ */
export const RunePathPage = ({ path: initialPath, pathLinks, runeId }) => {
  const { t } = useTranslation()
  const reduceMotion = useReducedMotion()
  const pathname = usePathname()
  const { data: localizedPaths } = useCatalogResource('runes', { localizedOnly: true })
  const localizedById = new Map(localizedPaths?.map((entry) => [entry.id, entry]))
  const localizedPath = localizedById.get(initialPath.id)
  const localizedRunes = new Map(
    localizedPath?.slots.flatMap((slot) => slot.runes).map((rune) => [rune.id, rune]),
  )
  const path = localizedPath ? {
    ...initialPath,
    name: localizedPath.name,
    slots: initialPath.slots.map((slot) => ({
      ...slot,
      runes: slot.runes.map((rune) => localizedRunes.get(rune.id) ?? rune),
    })),
  } : initialPath
  const runeSlugs = new Map(
    initialPath.slots.flatMap((slot) => slot.runes).map((rune) => [rune.id, getRuneSlug(rune)]),
  )
  const runePathUrl = `/runes/${getRunePathSlug(initialPath)}`
  const selectedSlug = readRuneSlug(pathname?.split('/')[3])
  const runes = path.slots.flatMap((slot) => slot.runes)
  const activeRune = runes.find((rune) => runeSlugs.get(rune.id) === selectedSlug)
    ?? runes.find((rune) => rune.id === runeId)
    ?? runes[0]

  const activeSlotIdx = path.slots.findIndex((slot) => slot.runes.some((rune) => rune.id === activeRune?.id))
  const slotLabel = activeSlotIdx <= 0 ? 'Keystone' : `Slot ${activeSlotIdx}`

  const art = PATH_ART[path.id]
  const lastSlot = path.slots.length - 1

  return (
    <div
      className={cn(
        'rune-path-page relative isolate flex min-h-dvh flex-col overflow-hidden bg-black font-[Syne,Rajdhani,sans-serif]',
        '[--rune-glow:color-mix(in_srgb,var(--rune-accent)_35%,transparent)]',
        PATH_COLORS[path.id] || PATH_COLORS[8000],
      )}
    >
      {/* Fundalul se estompează spre margini. */}
      {art && (
        <img
          src={art}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          onError={(e) => { e.currentTarget.style.display = 'none' }}
          className="absolute inset-0 -z-20 size-full object-cover object-[65%_center] opacity-60 lg:opacity-100"
        />
      )}
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,#000_0%,transparent_25%,transparent_65%,#000_100%),radial-gradient(ellipse_at_center,transparent_30%,#000_90%)]"
      />

      {/* ---------- CONTINUT ---------- */}
      <div className="rune-path-content mx-auto grid w-full flex-1 grid-cols-1 content-start justify-items-center gap-8 px-4 pb-8 pt-[calc(var(--header-height)+16px)] sm:px-6 lg:grid-cols-[minmax(0,450px)_minmax(0,450px)] lg:justify-start lg:justify-items-start lg:gap-8 lg:pl-[200px] lg:pt-[max(calc(var(--header-height)+16px),12dvh)]">
        {/* ===== Antet + sina ===== */}
        <div className="flex w-full max-w-[490px] lg:max-w-none flex-col">
          <Link
            href="/runes"
            className="rune-path-back mb-5 w-fit cursor-pointer text-[12px] text-[#c8bea5]/55 transition-colors hover:text-(--rune-accent) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--rune-accent)"
          >
            ← {t('rune_paths', { defaultValue: 'Rune Paths' })}
          </Link>

          {/* Cercul caii + selector de cai */}
          <div className="rune-path-header flex items-center gap-5">
            <div className="rune-path-emblem relative flex size-16 shrink-0 items-center justify-center rounded-full border border-(--rune-accent)/70 bg-black/60 shadow-[0_0_26px_var(--rune-glow),inset_0_0_12px_#000000a0]">
              <span aria-hidden="true" className="absolute -inset-1.5 rounded-full border border-(--rune-accent)/25" />
              <img className="size-9 object-contain drop-shadow-[0_0_8px_var(--rune-accent)]" src={`${DDRAGON}${path.icon}`} alt="" />
            </div>

            <div className="min-w-0">
              <h1 className="mb-1.5 text-[18px] font-bold text-(--rune-accent)">{path.name}</h1>
              <nav aria-label={t('rune_paths', { defaultValue: 'Rune Paths' })} className="flex items-center gap-1.5">
                {pathLinks.map((entry) => {
                  const active = entry.id === path.id
                  const name = localizedById.get(entry.id)?.name ?? entry.name

                  return (
                    <Link
                      key={entry.id}
                      href={`/runes/${getRunePathSlug(entry)}`}
                      title={name}
                      aria-label={name}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'rune-path-choice group flex size-8 cursor-pointer items-center justify-center rounded-full border transition-[border-color,box-shadow,transform] duration-300',
                        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--rune-accent)',
                        active
                          ? 'border-(--rune-accent)/80 shadow-[0_0_12px_var(--rune-glow)]'
                          : 'border-transparent hover:border-white/20 motion-safe:hover:-translate-y-0.5',
                      )}
                    >
                      <img
                        className={cn(
                          'size-5 object-contain transition-[filter,opacity] duration-300',
                          active ? 'opacity-100' : 'opacity-45 saturate-50 group-hover:opacity-90 group-hover:saturate-100',
                        )}
                        src={`${DDRAGON}${entry.icon}`}
                        alt=""
                      />
                    </Link>
                  )
                })}
              </nav>
            </div>
          </div>

          {/* Conector de la cerc spre sina */}
          <span aria-hidden="true" className="ml-8 block h-5 w-px bg-(--rune-accent)/45" />

          {/* Sina cu sloturi */}
          <div className="flex flex-col">
            {path.slots.map((slot, slotIdx) => {
              const isFirst = slotIdx === 0
              const isLast = slotIdx === lastSlot
              const hasActive = slotIdx === activeSlotIdx

              return (
                <Motion.section
                  key={`${path.id}-${slotIdx}`}
                  className={cn('rune-slot relative', isFirst ? 'rune-keystone-slot pt-10 pb-8' : 'py-7')}
                  aria-label={isFirst ? 'Keystone' : `Slot ${slotIdx}`}
                  initial={reduceMotion ? false : { opacity: 0.55, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: slotIdx * 0.045, duration: 0.55, ease: ENTRANCE_EASE }}
                >
                  {/* segmente de sina, la x = 32px (centrul cercului) */}
                  <span aria-hidden="true" className="absolute top-0 bottom-1/2 left-8 w-px bg-(--rune-accent)/45" />
                  {!isLast && (
                    <span aria-hidden="true" className="absolute top-1/2 bottom-0 left-8 w-px bg-(--rune-accent)/45" />
                  )}

                  {!isFirst && <SlotDivider />}

                  {isFirst && (
                    <div className="rune-slot-label absolute top-2.5 right-2 left-[76px] flex items-center gap-3">
                      <span className="text-[11px] tracking-[0.16em] text-(--rune-accent)/85 uppercase">
                        {t('rune_keystones', { defaultValue: 'Keystones' })}
                      </span>
                      <span aria-hidden="true" className="h-px flex-1 bg-linear-to-r from-(--rune-accent)/50 to-transparent" />
                    </div>
                  )}

                  <div className="rune-slot-nodes relative ml-[76px] flex flex-wrap items-center gap-4">
                    {/* nodul de pe sina */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'rune-rail-dot absolute top-1/2 -left-[51px] size-3.5 -translate-y-1/2 rounded-full border-2 transition-[background-color,box-shadow,border-color] duration-300',
                        hasActive
                          ? 'border-(--rune-accent) bg-(--rune-accent) shadow-[0_0_14px_var(--rune-accent)]'
                          : 'border-(--rune-accent)/60 bg-[#0a0d14]',
                      )}
                    />

                    {slot.runes.map((rune) => {
                      const href = `${runePathUrl}/${runeSlugs.get(rune.id)}`

                      return (
                        <RuneNode
                          key={rune.id}
                          rune={rune}
                          isKeystone={isFirst}
                          isSelected={activeRune?.id === rune.id}
                          href={href}
                          onNavigate={(event) => {
                            event.preventDefault()
                            window.history.replaceState(null, '', href)
                          }}
                        />
                      )
                    })}
                  </div>
                </Motion.section>
              )
            })}
          </div>
        </div>

        {/* Panoul de detalii al runei */}
        <div className="w-full max-w-[550px] lg:self-start lg:pt-8">
          <RuneInfo rune={activeRune} path={path} slotLabel={slotLabel} reduceMotion={reduceMotion} />
        </div>
      </div>
    </div>
  )
}
