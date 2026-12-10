'use client'

import { motion as Motion, useReducedMotion } from 'motion/react'
import Image from 'next/image'
import Link from 'next/link'
import { useTranslation } from 'react-i18next'

const destinations = ['champions', 'items', 'runes']
const ease = [0.22, 1, 0.36, 1]

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.4 } },
}

const cardVariants = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.45, ease } },
}

export default function NotFound() {
  const reduce = useReducedMotion()
  const { t, i18n } = useTranslation()

  return (
    <section
      lang="en"
      aria-labelledby="not-found-title"
      className="not-found-page relative flex min-h-svh flex-col justify-end overflow-hidden bg-[radial-gradient(ellipse_at_70%_35%,#6657ff_0%,#4a3cf0_45%,#3a2fcf_100%)] pt-[60svh]"
    >
      <h1
        id="not-found-title"
        className="not-found-heading @container pointer-events-none absolute inset-x-[20px] top-[40px] grid h-[70svh] select-none grid-cols-1 grid-rows-2 place-items-center overflow-hidden text-center font-black uppercase text-transparent"
        style={{ WebkitTextStroke: '2px rgba(255,255,255,0.72)' }}
      >
        <span className="block scale-y-[calc(40svh/19cqw)] whitespace-nowrap text-[19cqw] leading-none">404PAGE</span>
        <span className="block scale-y-[calc(40svh/16cqw)] whitespace-nowrap text-[16cqw] leading-none">
          NOTFOUND
        </span>
      </h1>

      <Motion.div
        className="not-found-art pointer-events-none absolute -top-[3svh] -right-[34%] z-[999] h-[96svh] sm:-right-[12%] lg:right-0 lg:h-[112svh]"
        initial={reduce ? false : { x: 100 }}
        animate={{ x: 0 }}
        transition={{ type: 'spring', stiffness: 70, damping: 16 }}
      >
        <Motion.div
          className="h-full"
          animate={reduce ? undefined : { y: [0, -12, 0] }}
          transition={{ duration: 5, ease: 'easeInOut', repeat: Infinity }}
        >
          <Image
            src="/images/404-character.png"
            alt=""
            width={1086}
            height={1448}
            sizes="(min-width: 1024px) 84svh, 72svh"
            loading="eager"
            className="h-full w-auto max-w-none object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.35)]"
          />
        </Motion.div>
      </Motion.div>

      <div lang={i18n.resolvedLanguage} className="relative z-[1000] flex w-full flex-col items-start gap-4 px-4 pb-6 sm:gap-5 sm:px-8 lg:px-12 lg:pb-8">
        <Motion.div
          whileHover={reduce ? undefined : { x: 3, y: 3 }}
          whileTap={reduce ? undefined : { x: 5, y: 5 }}
          className="not-found-home ml-[18%] border-2 border-[#101014] bg-[#4a3cf0] p-1 shadow-[5px_5px_0_#101014] sm:ml-[24%]"
        >
          <Link
            href="/"
            className="block border-2 border-[#101014] bg-white px-4 py-2 text-sm font-extrabold uppercase tracking-wide text-[#101014] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300"
          >
            {t('not_found_home')}
          </Link>
        </Motion.div>

        <nav aria-label="Explore Nexus Guide" lang="en" className="w-full max-w-7xl lg:w-[90%]">
          <Motion.ul
            lang={i18n.resolvedLanguage}
            variants={listVariants}
            initial={reduce ? false : 'hidden'}
            animate="show"
            className="not-found-links grid grid-cols-3 gap-2 sm:gap-4 lg:gap-6"
          >
            {destinations.map((destination) => {
              const label = t(`nav_${destination}`)
              return (
                <Motion.li
                  key={destination}
                  variants={cardVariants}
                  whileHover={reduce ? undefined : { x: 3 }}
                  className="border-2 border-[#101014] bg-white shadow-[4px_4px_0_#101014]"
                >
                  <Link
                    href={`/${destination}`}
                    className="flex h-full min-h-32 flex-col items-start justify-center gap-2 p-2 text-[#101014] hover:bg-indigo-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300 sm:flex-row sm:items-center sm:justify-start sm:gap-3 sm:p-3 lg:min-h-36 lg:gap-5 lg:p-5"
                  >
                    <Image
                      src={`/images/404-${destination}.png`}
                      alt=""
                      width={64}
                      height={64}
                      className="size-10 shrink-0 border border-[#101014] bg-[#101014] object-contain sm:size-12 lg:size-16"
                    />
                    <span className="min-w-0 wrap-break-word">
                      <span className="block text-sm font-bold leading-tight sm:text-base lg:text-lg">{label}</span>
                      <span className="block text-xs leading-tight text-neutral-600 lg:text-sm">
                        {t(`not_found_${destination}_description`)}
                      </span>
                    </span>
                  </Link>
                </Motion.li>
              )
            })}
          </Motion.ul>
        </nav>
      </div>
    </section>
  )
}
