import { useEffect, type ReactNode } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { usePointer, useReducedMotion, clamp } from '../hooks'

type Props = {
  children: ReactNode
  className?: string
  /** Max rotation in degrees. */
  strength?: number
  /** 'global' follows the whole window (hero photo); 'local' follows hover over the card. */
  mode?: 'global' | 'local'
  lift?: number
}

/**
 * 3D tilt wrapper. In 'global' mode it follows the pointer anywhere on the page
 * (and the phone gyroscope / touch). In 'local' mode it only reacts on hover.
 */
export default function Tilt({
  children,
  className,
  strength = 10,
  mode = 'global',
  lift = 0,
}: Props) {
  const reduced = useReducedMotion()
  const pointer = usePointer(mode === 'global' && !reduced)

  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const spring = { stiffness: 110, damping: 18, mass: 0.6 }
  const sx = useSpring(px, spring)
  const sy = useSpring(py, spring)

  const rotateY = useTransform(sx, [-1, 1], [-strength, strength])
  const rotateX = useTransform(sy, [-1, 1], [strength, -strength])
  const translateZ = useTransform(sx, [-1, 1], [lift, lift])

  useEffect(() => {
    if (mode !== 'global' || reduced) return
    let raf = 0
    const tick = () => {
      px.set(pointer.current.x)
      py.set(pointer.current.y)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [mode, reduced, pointer, px, py])

  const localHandlers =
    mode === 'local' && !reduced
      ? {
          onPointerMove: (e: React.PointerEvent<HTMLDivElement>) => {
            const r = e.currentTarget.getBoundingClientRect()
            px.set(clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1))
            py.set(clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1))
          },
          onPointerLeave: () => {
            px.set(0)
            py.set(0)
          },
        }
      : {}

  if (reduced) return <div className={className}>{children}</div>

  return (
    <motion.div
      className={className}
      style={{ rotateX, rotateY, translateZ, transformPerspective: 1100 }}
      {...localHandlers}
    >
      {children}
    </motion.div>
  )
}
