import { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import Loader from './components/ui/Loader'
import Nav from './components/ui/Nav'
import ScrollDirector from './components/ScrollDirector'
import Hero from './components/sections/Hero'
import Bakers from './components/sections/Bakers'
import CoffeeBarSection from './components/sections/CoffeeBar'
import Finale from './components/sections/Finale'
import Community from './components/sections/Community'
import World from './components/world/World'
import { useCafe } from './store/useCafe'

export default function App() {
  const setEnv = useCafe((s) => s.setEnv)

  useEffect(() => {
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mob = window.matchMedia('(max-width: 820px), (pointer: coarse)')
    const short = window.matchMedia('(max-height: 780px)')
    const update = () => setEnv({ reducedMotion: rm.matches, isMobile: mob.matches, isShort: short.matches })
    update()
    const qs = [rm, mob, short]
    qs.forEach((q) => q.addEventListener('change', update))
    return () => qs.forEach((q) => q.removeEventListener('change', update))
  }, [setEnv])

  return (
    <MotionConfig reducedMotion="user">
      <Loader />
      <World />
      <div className="grain" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <Bakers />
        <CoffeeBarSection />
        <Finale />
        <Community />
      </main>
      <ScrollDirector />
    </MotionConfig>
  )
}
