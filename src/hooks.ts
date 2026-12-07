import { useEffect, useRef, useState } from 'react'

/** True when the OS asks for reduced motion. Live-updates. */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return reduced
}

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(query).matches : false,
  )
  useEffect(() => {
    const mq = window.matchMedia(query)
    const onChange = () => setMatches(mq.matches)
    mq.addEventListener('change', onChange)
    setMatches(mq.matches)
    return () => mq.removeEventListener('change', onChange)
  }, [query])
  return matches
}

export type Pointer = { x: number; y: number }

/**
 * Normalised pointer position in the range [-1, 1] on both axes.
 * Falls back to device orientation (gyroscope) and touch on mobile.
 * Returns a ref — reading it never triggers a React render.
 */
export function usePointer(enabled: boolean) {
  const ref = useRef<Pointer>({ x: 0, y: 0 })

  useEffect(() => {
    if (!enabled) {
      ref.current = { x: 0, y: 0 }
      return
    }

    const fromClient = (cx: number, cy: number) => {
      ref.current = {
        x: (cx / window.innerWidth) * 2 - 1,
        y: (cy / window.innerHeight) * 2 - 1,
      }
    }

    const onMouse = (e: MouseEvent) => fromClient(e.clientX, e.clientY)
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0]
      if (t) fromClient(t.clientX, t.clientY)
    }
    const onOrient = (e: DeviceOrientationEvent) => {
      // gamma: left/right tilt (-90..90), beta: front/back tilt (-180..180)
      const g = e.gamma ?? 0
      const b = e.beta ?? 0
      ref.current = {
        x: clamp(g / 35, -1, 1),
        y: clamp((b - 45) / 35, -1, 1),
      }
    }

    window.addEventListener('mousemove', onMouse, { passive: true })
    window.addEventListener('touchmove', onTouch, { passive: true })
    window.addEventListener('deviceorientation', onOrient, true)
    return () => {
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('touchmove', onTouch)
      window.removeEventListener('deviceorientation', onOrient, true)
    }
  }, [enabled])

  return ref
}

export function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v))
}

/** Tracks which section id is currently on screen, for the vertical nav. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))
    if (!els.length) return
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { threshold: [0.25, 0.5, 0.75], rootMargin: '-10% 0px -10% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ids])
  return active
}
