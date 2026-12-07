import { motion as Motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

const spring = { stiffness: 420, damping: 26 }

export const MagneticCard = ({ children, className }) => {
  const reduceMotion = useReducedMotion()
  const offsetX = useMotionValue(0)
  const offsetY = useMotionValue(0)
  const scaleTarget = useMotionValue(1)
  const scale = useSpring(scaleTarget, spring)
  const x = useSpring(offsetX, spring)
  const y = useSpring(offsetY, spring)

  const followPointer = (event) => {
    if (reduceMotion || event.pointerType !== 'mouse') return

    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    const relativeX = ((event.clientX - left) / width) * 2 - 1
    const relativeY = ((event.clientY - top) / height) * 2 - 1
    offsetX.set(Math.max(-1, Math.min(1, relativeX)) * 18)
    offsetY.set(Math.max(-1, Math.min(1, relativeY)) * 14)
    scaleTarget.set(1.035)
  }

  const reset = () => {
    offsetX.set(0)
    offsetY.set(0)
    scaleTarget.set(1)
  }

  return (
    <li
      className="relative hover:z-10"
      onPointerMove={followPointer}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      <Motion.div className={className} style={reduceMotion ? undefined : { x, y, scale }}>
        {children}
      </Motion.div>
    </li>
  )
}
