'use client'

import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion as Motion, useMotionValue, useMotionValueEvent, useInView, useReducedMotion, useScroll } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'
import { useCompactLayout } from '@/hooks/useCompactLayout'
import { ChampionDetailsScene } from '@/components/shared/champion/ChampionDetailsScene'
const ChampionDetailsSkins = lazy(() =>
  import('@/components/shared/champion/ChampionDetailsSkins').then((module) => ({ default: module.ChampionDetailsSkins })),
)

const sections = [
  { id: 'champion-overview', label: 'section_intro' },
  { id: 'champion-details', label: 'section_details' },
  { id: 'abilities', label: 'abilities' },
  { id: 'skins', label: 'avaible_skins' },
]

const transitionDuration = 0.95
const transitionEase = [0.45, 0, 0.25, 1]

function panelFor(section) {
  return section === 'skins' ? 'skins' : 'champion'
}

function updateSectionHash(id, method = 'replaceState') {
  const hash = `#${id}`
  if (window.location.hash !== hash) window.history[method](null, '', hash)
}

function SectionPanel({ active, underneath, children, reduce, compact }) {
  const visible = active || underneath

  return (
    <Motion.div
      inert={!active && !compact}
      className={cn(
        'champion-panel absolute inset-0 overflow-y-auto bg-[#010a13]',
        active ? 'z-20' : 'pointer-events-none',
        underneath && 'z-10',
      )}
      initial={false}
      animate={{ opacity: visible ? 1 : 0, y: visible || reduce ? 0 : 10 }}
      transition={{ duration: reduce ? 0 : transitionDuration, ease: transitionEase }}
    >
      {children}
    </Motion.div>
  )
}

export function ChampionSections({ champion, version }) {
  const { t } = useTranslation()
  const reduce = useReducedMotion()
  const compact = useCompactLayout()
  const trackRef = useRef(null)
  const viewportRef = useRef(null)
  const skinsRef = useRef(null)
  const skinsNearby = useInView(skinsRef, { once: true, margin: '160px' })
  const currentSection = useRef(null)
  const hasSkins = champion.skins.some((skin) => !skin.parentSkin)
  const available = useMemo(() => sections.slice(reduce ? 1 : 0, hasSkins ? undefined : -1), [hasSkins, reduce])
  const lastIndex = available.length - 1
  const [{ index: selectedIndex, previous, skinsVisited }, setSelection] = useState({ index: 0, previous: null, skinsVisited: false })
  const active = available[Math.min(selectedIndex, lastIndex)].id
  const activePanel = panelFor(active)
  const previousPanel = previous ? panelFor(previous) : null
  const sceneSection = activePanel === 'champion' ? active : previousPanel === 'champion' ? previous : available[0].id

  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] })
  const introProgress = useMotionValue(0)

  useEffect(() => {
    if (!previous) return
    const timeout = window.setTimeout(() => {
      setSelection((selection) => selection.previous === previous ? { ...selection, previous: null } : selection)
    }, transitionDuration * 1000 + 50)
    return () => window.clearTimeout(timeout)
  }, [activePanel, previous])

  const select = useCallback((index, progress) => {
    const id = available[index].id
    const targetPanel = panelFor(id)
    currentSection.current = id
    if (targetPanel === 'champion' && !reduce) {
      introProgress.set(Math.min(1, Math.max(0, (progress * lastIndex - 0.18) / 0.82)))
    }

    setSelection((selection) => {
      if (selection.index === index) return selection
      const current = available[Math.min(selection.index, lastIndex)].id
      const outgoing = panelFor(current) === targetPanel ? selection.previous : current
      return { index, previous: reduce ? null : outgoing, skinsVisited: selection.skinsVisited || targetPanel === 'skins' }
    })
  }, [available, introProgress, lastIndex, reduce])

  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    if (compact || !currentSection.current) return

    const index = Math.round(progress * lastIndex)
    const id = available[index].id
    if (id !== currentSection.current) updateSectionHash(id)
    select(index, progress)
  })

  const goTo = useCallback((index, updateHistory = false) => {
    const track = trackRef.current
    const viewport = viewportRef.current
    if (!track || !viewport) return

    const distance = track.offsetHeight - viewport.offsetHeight
    select(index, index / lastIndex)
    if (updateHistory) updateSectionHash(available[index].id, 'pushState')
    window.scrollTo({
      top: track.getBoundingClientRect().top + window.scrollY + (distance * index) / lastIndex,
      behavior: 'instant',
    })
  }, [available, lastIndex, select])

  useEffect(() => {
    if (compact) return

    function syncFromHash() {
      const requested = window.location.hash.slice(1)
      const index = available.findIndex(({ id }) => id === requested)

      if (index !== -1) {
        goTo(index)
      } else if (!requested || (reduce && requested === 'champion-overview')) {
        goTo(0)
        updateSectionHash(available[0].id)
      } else if (!currentSection.current) {
        currentSection.current = available[0].id
      }
    }

    syncFromHash()
    window.addEventListener('hashchange', syncFromHash)
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [available, compact, goTo, reduce])

  return (
    <div ref={trackRef} className="champion-details-wrapper relative bg-[#010a13]" style={{ minHeight: `${available.length * 100}svh` }}>
      <div ref={viewportRef} className="champion-viewport sticky top-0 isolate h-svh overflow-hidden">
        <nav aria-label={t('champion_sections', { defaultValue: 'Champion sections' })} className="champion-mobile-nav hidden">
          {sections.slice(1, hasSkins ? undefined : -1).map(({ id, label }) => (
            <a key={id} href={`#${id}`}>{t(label)}</a>
          ))}
        </nav>
        <SectionPanel active={activePanel === 'champion'} underneath={previousPanel === 'champion'} reduce={reduce} compact={compact}>
          <ChampionDetailsScene
            champion={champion}
            version={version}
            section={sceneSection}
            active={activePanel === 'champion'}
            progress={introProgress}
            reduce={reduce}
            compact={compact}
            transition={{ duration: reduce ? 0 : transitionDuration, ease: transitionEase }}
            onDetails={() => goTo(1, true)}
          />
        </SectionPanel>
        {hasSkins && (
          <div ref={skinsRef} id={compact || !skinsVisited ? 'skins' : undefined} className="champion-skins-anchor">
            {(compact ? skinsNearby : skinsVisited) && (
              <SectionPanel active={active === 'skins'} underneath={previousPanel === 'skins'} reduce={reduce} compact={compact}>
                <Suspense fallback={
                  <p role="status" className="grid min-h-32 place-items-center text-[#f0e6d2]">
                    {t('skin_image_loading')}
                  </p>
                }>
                  <ChampionDetailsSkins champion={champion} active={compact || active === 'skins'} compact={compact} />
                </Suspense>
              </SectionPanel>
            )}
          </div>
        )}

        <TooltipProvider delayDuration={200}>
          <nav
            aria-label={t('champion_sections', { defaultValue: 'Champion sections' })}
            className="champion-desktop-nav absolute top-[calc(var(--header-height)+3.5rem)] left-1/2 z-30 flex -translate-x-1/2 gap-2 md:top-1/2 md:left-3 md:-translate-y-1/2 md:translate-x-0 md:flex-col md:gap-3 lg:left-5"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-5 top-1/2 h-px bg-[#c8a84b]/75 shadow-[0_0_6px_#c8a84b] md:inset-x-auto md:inset-y-5 md:left-1/2 md:h-auto md:w-px"
            />
            {available.map(({ id, label }, index) => {
              const selected = active === id
              return (
                <Tooltip key={id}>
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      aria-current={selected ? 'step' : undefined}
                      aria-label={t(label)}
                      onClick={() => goTo(index, true)}
                      className="group relative grid size-10 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f0e6d2] md:size-11"
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          'grid size-6 place-items-center rounded-full border-2 bg-[#010a13] text-[#c8a84b] transition-[scale,border-color,box-shadow] motion-reduce:transition-none md:size-7',
                          selected
                            ? 'scale-125 border-[#f0d98b] shadow-[0_0_12px_#c8a84b80] group-hover:scale-[1.35]'
                            : 'border-[#c8a84b] group-hover:scale-110 group-hover:border-[#f0d98b]',
                        )}
                      >
                        <span className={cn('size-2 rounded-full border border-current', selected && 'bg-current')} />
                      </span>
                    </button>
                  </TooltipTrigger>
                  <TooltipContent
                    side="right"
                    sideOffset={8}
                    className="rounded-none border border-[#c8a84b] bg-[#010a13] font-bold tracking-widest text-[#f0e6d2] uppercase shadow-[0_0_12px_#c8a84b35] [&_svg]:bg-[#010a13] [&_svg]:fill-[#010a13]"
                  >
                    {t(label)}
                  </TooltipContent>
                </Tooltip>
              )
            })}
          </nav>
        </TooltipProvider>
      </div>
    </div>
  )
}
