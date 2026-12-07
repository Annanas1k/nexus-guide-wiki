import { motion as Motion, useReducedMotion } from 'motion/react'

const visible = { opacity: 1, x: 0, y: 0 }
const transition = { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
const viewport = { once: true, amount: 'some', margin: '0px 0px -10% 0px' }

export const HomeSectionContent = ({ children, className = '', fromX = 0, fromY = 24, onLoad = false }) => {
  const reduceMotion = useReducedMotion()
  const target = reduceMotion ? undefined : visible

  return (
    <Motion.div
      className={`mx-auto w-full px-3 min-[576px]:max-w-[540px] min-[768px]:max-w-[720px] min-[992px]:max-w-[960px] min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px] motion-reduce:opacity-100! motion-reduce:transform-none! ${className}`}
      initial={reduceMotion ? false : { opacity: 0, x: fromX, y: fromY }}
      animate={onLoad ? target : undefined}
      whileInView={onLoad ? undefined : target}
      viewport={viewport}
      transition={transition}
    >
      {children}
    </Motion.div>
  )
}
