import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import Logo from '../ui/Logo'
import CookieArt from '../ui/CookieArt'
import { Her, Him } from '../world/Characters'
import { MiniCookie } from '../world/Props'
import { COOKIES } from '../../data/cookies'
import { scroll } from '../../store/useCafe'

const ease = [0.22, 1, 0.36, 1]

// First screen: our logo, the two of us holding a cookie, and a big
// close-up cookie. As you scroll, it all shrinks away into the café.
export default function Hero() {
  const stage = useRef()
  useEffect(() => {
    let id
    const tick = () => {
      const h = Math.min(1, Math.max(0, scroll.chapter / 0.8))
      if (stage.current) {
        stage.current.style.transform = `scale(${(1 - h * 0.45).toFixed(4)}) translateY(${(h * 8).toFixed(2)}vh)`
        stage.current.style.opacity = (1 - Math.pow(h, 1.6)).toFixed(3)
        stage.current.style.visibility = h >= 1 ? 'hidden' : 'visible'
      }
      id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [])

  return (
    <section className="chapter chapter-hero" id="cookies" data-chapter="0">
      <div className="sticky">
        <div className="hero-stage" ref={stage}>
          <div className="hero-paper" />
          <div className="hero-copy">
            <motion.div initial={{ scale: 0.6, rotate: -20, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} transition={{ delay: 0.3, type: 'spring', stiffness: 110, damping: 14 }}>
              <Logo size={200} className="hero-logo" />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 1, ease }}>
              <p className="hand">a family bakery, est. 2026</p>
              <h1>Homemade cookies,<br /><em>made with love.</em></h1>
              <p className="lede">Hand-mixed dough, real chocolate and a lot of patience. Every cookie at ChAhmed's is baked fresh by the two of us.</p>
            </motion.div>
          </div>
          <div className="hero-art">
            <div className="hero-cookie" data-parallax="0.12">
              <CookieArt cookie={COOKIES[0]} size={760} />
            </div>
            <svg className="hero-couple" viewBox="0 0 520 470" aria-label="The two of us holding a cookie">
              <Her x={200} y={470} scale={0.98} pose="hold-her" apron={null} />
              <Him x={322} y={470} scale={1.02} pose="hold-him" apron={null} />
              <g className="hero-shared-cookie"><MiniCookie x={256} y={322} r={32} /></g>
            </svg>
            {[[12, 82, 10], [20, 90, 6], [76, 94, 8], [86, 86, 5], [60, 96, 7], [6, 70, 5]].map(([l, t, s], i) => (
              <span key={i} className="crumb" style={{ left: `${l}%`, top: `${t}%`, width: s * 2, height: s * 1.6 }} />
            ))}
          </div>
          <a href="#bakers" className="scroll-cue" aria-label="Scroll to step inside the bakery">
            <span>Scroll to step inside</span>
            <i />
          </a>
        </div>
      </div>
    </section>
  )
}
