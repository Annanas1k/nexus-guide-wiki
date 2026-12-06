'use client'

import { useEffect, useRef, useState } from 'react'
import { motion as Motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'
import { ChampionDetailsInfo } from '@/components/shared/champion/ChampionDetailsInfo'
import { ChampionDetailsAbility } from '@/components/shared/champion/ChampionDetailAbitily'
import { ChampionDetailsSkins } from '@/components/shared/champion/ChampionDetailsSkins'

const sections = [
  { id: 'champion-overview', label: 'section_intro' },
  { id: 'champion-details', label: 'section_details' },
  { id: 'abilities', label: 'abilities' },
  { id: 'skins', label: 'avaible_skins' },
]

const transitionDuration = 0.55

function panelFor(section) {
  return section.startsWith('champion-') ? 'champion' : section
}

function SectionPanel({ active, underneath, children, reduce }) {
  const visible = active || underneath

  return (
    <Motion.div
      inert={!active}
      className={cn(
        'absolute inset-0 overflow-y-auto bg-[#010a13]',
        active ? 'z-20' : 'pointer-events-none',
        underneath && 'z-10',
      )}
      initial={false}
      animate={{ opacity: visible ? 1 : 0, y: visible || reduce ? 0 : 10 }}
      transition={{ duration: reduce ? 0 : transitionDuration, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Motion.div>
  )
}

export function ChampionSections({ champion, version }) {
  const { t } = useTranslation()
  const reduce = useReducedMotion()
  const trackRef = useRef(null)
  const viewportRef = useRef(null)
  const hasSkins = champion.skins.some((skin) => !skin.parentSkin)
  const available = sections.slice(reduce ? 1 : 0, hasSkins ? undefined : -1)
  const lastIndex = available.length - 1
  const [{ index: selectedIndex, previous }, setSelection] = useState({ index: 0, previous: null })
  const active = available[Math.min(selectedIndex, lastIndex)].id
  const activePanel = panelFor(active)
  const previousPanel = previous ? panelFor(previous) : null

  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] })
  const introProgress = useMotionValue(0)

  useEffect(() => {
    if (!previous) return
    const timeout = window.setTimeout(() => {
      setSelection((selection) => selection.previous === previous ? { ...selection, previous: null } : selection)
    }, transitionDuration * 1000 + 50)
    return () => window.clearTimeout(timeout)
  }, [activePanel, previous])

  function select(index, progress) {
    const targetPanel = panelFor(available[index].id)
    if (targetPanel === 'champion' && !reduce) {
      introProgress.set(Math.min(1, Math.max(0, (progress * lastIndex - 0.18) / 0.82)))
    }

    setSelection((selection) => {
      if (selection.index === index) return selection
      const current = available[Math.min(selection.index, lastIndex)].id
      const outgoing = panelFor(current) === targetPanel ? selection.previous : current
      return { index, previous: reduce ? null : outgoing }
    })
  }

  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    select(Math.round(progress * lastIndex), progress)
  })

  function goTo(index) {
    const track = trackRef.current
    const viewport = viewportRef.current
    if (!track || !viewport) return

    const distance = track.offsetHeight - viewport.offsetHeight
    select(index, index / lastIndex)
    window.scrollTo({
      top: track.getBoundingClientRect().top + window.scrollY + (distance * index) / lastIndex,
      behavior: 'instant',
    })
  }

  return (
    <div ref={trackRef} className="champion-details-wrapper relative bg-[#010a13]" style={{ minHeight: `${available.length * 100}svh` }}>
      <div ref={viewportRef} className="sticky top-0 isolate h-svh overflow-hidden">
        <SectionPanel active={activePanel === 'champion'} underneath={previousPanel === 'champion'} reduce={reduce}>
          <ChampionDetailsInfo
            champion={champion}
            progress={introProgress}
            showDetails={active === 'champion-details' || (activePanel !== 'champion' && previous === 'champion-details')}
            onDetails={() => goTo(1)}
          />
        </SectionPanel>
        <SectionPanel active={active === 'abilities'} underneath={previousPanel === 'abilities'} reduce={reduce}>
          <ChampionDetailsAbility champion={champion} version={version} active={active === 'abilities'} />
        </SectionPanel>
        {hasSkins && (
          <SectionPanel active={active === 'skins'} underneath={previousPanel === 'skins'} reduce={reduce}>
            <ChampionDetailsSkins champion={champion} active={active === 'skins'} />
          </SectionPanel>
        )}

        <TooltipProvider delayDuration={200}>
          <nav
            aria-label={t('champion_sections', { defaultValue: 'Champion sections' })}
            className="absolute top-[calc(var(--header-height)+3.5rem)] left-1/2 z-30 flex -translate-x-1/2 gap-2 md:top-1/2 md:left-3 md:-translate-y-1/2 md:translate-x-0 md:flex-col md:gap-3 lg:left-5"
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
                      onClick={() => goTo(index)}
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
