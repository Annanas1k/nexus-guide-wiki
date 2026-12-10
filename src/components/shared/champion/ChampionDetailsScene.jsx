'use client'

import { useRef } from 'react'
import { motion as Motion, useInView, useMotionValue, useSpring, useTransform } from 'motion/react'
import { getChampSplash } from '@/utils/helpers'
import { ChampionDetailsInfo } from './ChampionDetailsInfo'
import { ChampionDetailsAbility } from './ChampionDetailAbitily'

export function ChampionDetailsScene({ champion, version, section, active, progress, reduce, compact, transition, onDetails }) {
  const abilitiesVisible = section === 'abilities'
  const abilitiesRef = useRef(null)
  const abilitiesInView = useInView(abilitiesRef, { amount: 0.35 })
  const smooth = useSpring(progress, { stiffness: 64, damping: 22, mass: 1 })
  const still = useMotionValue(1)
  const animation = reduce ? still : smooth
  const imageScale = useTransform(animation, [0, 1], [1, reduce ? 1 : 1.05])
  const imageOpacity = useTransform(animation, [0, 0.3], [1, 0.5])
  const bottomShade = useTransform(animation, [0, 0.3], [1, 0.55])
  const sideShade = useTransform(animation, [0.08, 0.35], [0, 1])

  return (
    <div className="champion-scene relative isolate h-svh overflow-hidden bg-[#010a13]">
      <div aria-hidden="true" className="champion-scene-art pointer-events-none absolute inset-0 overflow-hidden">
        <Motion.img
          src={getChampSplash(champion.id)}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center"
          style={{ opacity: imageOpacity, scale: imageScale }}
          initial={false}
          animate={{ x: abilitiesVisible && !reduce ? '14%' : '0%' }}
          transition={transition}
        />
        <Motion.div
          className="absolute inset-0 bg-[linear-gradient(to_top,#010a13,rgba(1,10,19,0.6)_30%,transparent_65%)]"
          style={{ opacity: bottomShade }}
        />
        <Motion.div
          className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,transparent_0%,rgba(1,10,19,0.8)_70%,#010a13_100%)]"
          style={{ opacity: sideShade }}
        />
      </div>

      <Motion.div
        inert={!compact && (abilitiesVisible || !active)}
        className="champion-scene-section absolute inset-0 overflow-y-auto"
        initial={false}
        animate={{ opacity: abilitiesVisible ? 0 : 1 }}
        transition={transition}
      >
        <ChampionDetailsInfo
          champion={champion}
          progress={animation}
          showDetails={section !== 'champion-overview'}
          onDetails={onDetails}
        />
      </Motion.div>

      <Motion.div
        ref={abilitiesRef}
        inert={!compact && (!abilitiesVisible || !active)}
        className="champion-scene-section absolute inset-0 overflow-y-auto"
        initial={false}
        animate={{ opacity: abilitiesVisible ? 1 : 0 }}
        transition={transition}
      >
        <ChampionDetailsAbility
          champion={champion}
          version={version}
          active={compact ? abilitiesInView : active && abilitiesVisible}
          transition={transition}
        />
      </Motion.div>
    </div>
  )
}
