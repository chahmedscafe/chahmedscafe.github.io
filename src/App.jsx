import { lazy, Suspense, useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import Loader from './components/ui/Loader'
import Nav from './components/ui/Nav'
import ScrollDirector from './components/ScrollDirector'
import Hero from './components/sections/Hero'
import Bakers from './components/sections/Bakers'
import CoffeeBarSection from './components/sections/CoffeeBar'
import Finale from './components/sections/Finale'
import { useCafe } from './store/useCafe'

const Scene = lazy(() => import('./components/three/Scene'))

export default function App() {
  const setEnv = useCafe((s) => s.setEnv)

  useEffect(() => {
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mob = window.matchMedia('(max-width: 820px), (pointer: coarse)')
    const update = () => setEnv({ reducedMotion: rm.matches, isMobile: mob.matches })
    update()
    rm.addEventListener('change', update)
    mob.addEventListener('change', update)
    return () => { rm.removeEventListener('change', update); mob.removeEventListener('change', update) }
  }, [setEnv])

  return (
    <MotionConfig reducedMotion="user">
      <Loader />
      <div className="scene-wrap" aria-hidden="true">
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </div>
      <div className="grain" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <Bakers />
        <CoffeeBarSection />
        <Finale />
      </main>
      <ScrollDirector />
    </MotionConfig>
  )
}
