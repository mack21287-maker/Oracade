import { Suspense, lazy, useEffect, useState } from 'react'
import Hero from './components/Hero'
import Nav from './components/Nav'
import Companies from './components/Companies'
import Contact from './components/Contact'

// The 3D scene is a separate chunk and only mounts after first paint.
const Scene = lazy(() => import('./three/Scene'))

export default function App() {
  const [showScene, setShowScene] = useState(false)

  useEffect(() => {
    const idle =
      (window as unknown as {
        requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number
      }).requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 300))
    const id = idle(() => setShowScene(true), { timeout: 1200 })
    return () => {
      const cancel = (window as unknown as { cancelIdleCallback?: (h: number) => void })
        .cancelIdleCallback
      if (cancel) cancel(id as number)
      else clearTimeout(id as number)
    }
  }, [])

  return (
    <>
      <a className="skip-link" href="#home">
        Skip to content
      </a>

      {showScene && (
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      )}

      <main className="page">
        <Hero />
        <Companies />
        <Contact />
      </main>
      <Nav />
    </>
  )
}
