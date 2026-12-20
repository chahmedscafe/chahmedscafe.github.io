import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import CookieArt from './CookieArt'
import Logo from './Logo'
import { COOKIES } from '../../data/cookies'
import { useCafe } from '../../store/useCafe'

const PHASES = ['idle', 'focus', 'drop', 'wrap', 'fold', 'seal', 'done']
const TIMING = { focus: 0, drop: 900, wrap: 1750, fold: 2550, seal: 3350, done: 4100 }
const ease = [0.22, 1, 0.36, 1]
const at = (phase, name) => PHASES.indexOf(phase) >= PHASES.indexOf(name)

export default function PackagingStage() {
  const { cookieId, packing, reducedMotion, chooseCookie, addToBag } = useCafe()
  const cookie = COOKIES.find((c) => c.id === cookieId) || COOKIES[0]
  const [phase, setPhase] = useState('idle')
  const [added, setAdded] = useState(false)

  useEffect(() => {
    if (!packing) return
    setAdded(false)
    if (reducedMotion) { setPhase('done'); return }
    const timers = Object.entries(TIMING).map(([p, ms]) => setTimeout(() => setPhase(p), ms))
    return () => timers.forEach(clearTimeout)
  }, [packing, reducedMotion])

  const cookieAnim =
    phase === 'idle' ? { y: -10, scale: 1, rotate: 0, opacity: 1 }
      : phase === 'focus' ? { y: -78, scale: 1.2, rotate: 200, opacity: 1 }
        : { y: 118, scale: 0.82, rotate: 380, opacity: at(phase, 'fold') ? 0 : 1 }

  return (
    <div className="pack">
      <div className="pack-stage" aria-live="polite">
        <motion.div
          className="bag"
          initial={false}
          animate={
            phase === 'idle' ? { y: 30, opacity: 0.35, rotateY: 0, scale: 0.92 }
              : phase === 'fold' ? { y: 0, opacity: 1, scaleY: [1, 0.97, 1], rotateY: 0, scale: 1 }
                : phase === 'seal' ? { y: [0, 4, 0], opacity: 1, rotateY: 0, scale: 1 }
                  : phase === 'done' ? { y: 0, opacity: 1, rotateY: [-14, 10, -14], scale: 1 }
                    : { y: 0, opacity: 1, rotateY: 0, scale: 1 }
          }
          transition={phase === 'done' ? { rotateY: { duration: 7, repeat: Infinity, ease: 'easeInOut' }, default: { duration: 0.6, ease } } : { duration: 0.5, ease }}
        >
          <div className="bag-back" />
          {/* the cookie travels from centre stage into the bag */}
          <motion.div className="pack-cookie" initial={false} animate={cookieAnim}
            transition={{ duration: phase === 'drop' ? 0.85 : 0.75, ease: phase === 'drop' ? [0.55, 0, 0.75, 0.2] : ease, opacity: { duration: 0.2 } }}>
            <CookieArt cookie={cookie} size={130} />
          </motion.div>
          <div className="bag-front">
            <div className="bag-gusset left" />
            <div className="bag-gusset right" />
            <div className="bag-print">
              <span className="bag-print-top">Freshly baked by</span>
              <span className="bag-print-name">ChAhmed's</span>
              <span className="bag-print-line" />
              <span className="bag-print-variety">{cookie.name}</span>
            </div>
          </div>
          {/* transparent wrapping layer */}
          <motion.div className="cello" initial={false}
            animate={at(phase, 'wrap') ? { y: 0, opacity: 1 } : { y: -170, opacity: 0 }}
            transition={{ duration: 0.75, ease }}>
            <span className="cello-sheen" />
          </motion.div>
          {/* folding top flap */}
          <motion.div className="bag-flap" initial={false}
            animate={{ rotateX: at(phase, 'fold') ? -180 : 0 }}
            transition={{ duration: 0.75, ease: [0.65, 0, 0.35, 1] }}>
            <div className="flap-face front"><span className="cello-on-flap" style={{ opacity: at(phase, 'wrap') ? 1 : 0 }} /></div>
            <div className="flap-face back" />
          </motion.div>
          {/* round brand sticker seals the bag */}
          <AnimatePresence>
            {at(phase, 'seal') && (
              <motion.div className="sticker" key={`s${packing}`}
                initial={reducedMotion ? { opacity: 0 } : { scale: 2.6, rotate: -50, opacity: 0, y: -60 }}
                animate={{ scale: 1, rotate: -8, opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ type: 'spring', stiffness: 380, damping: 18, mass: 0.7 }}>
                <Logo size={66} />
              </motion.div>
            )}
          </AnimatePresence>
          {phase === 'done' && <span className="bag-shine" />}
        </motion.div>
        <div className="pack-floor" />
      </div>

      <AnimatePresence mode="wait">
        {phase === 'done' ? (
          <motion.div key={`done${packing}`} className="pack-info" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.5, ease }}>
            <p className="eyebrow">Packed fresh for you</p>
            <h3>{cookie.name}</h3>
            <p className="price">£{cookie.price.toFixed(2)}</p>
            <div className="pack-actions">
              <button className="btn btn-primary" onClick={() => { addToBag({ type: 'cookie', id: cookie.id, name: cookie.name, price: cookie.price }); setAdded(true) }}>
                {added ? 'Added ✓ Add another' : 'Add to order'}
              </button>
              <button className="btn btn-ghost" onClick={() => chooseCookie(cookie.id)}>Pack again</button>
            </div>
          </motion.div>
        ) : phase === 'idle' ? (
          <motion.div key="idle" className="pack-info" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <p className="eyebrow">Freshly packed to order</p>
            <h3>Pick a cookie below</h3>
            <p className="pack-hint">We'll drop it into a kraft bag, wrap it, fold it and seal it with our sticker.</p>
          </motion.div>
        ) : phase !== 'idle' ? (
          <motion.div key="working" className="pack-info" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <p className="eyebrow">{{ focus: 'Choosing the best one…', drop: 'Into the kraft bag…', wrap: 'Wrapping it up…', fold: 'Folding it closed…', seal: 'Sealing with our sticker…' }[phase]}</p>
            <h3>{cookie.name}</h3>
            <div className="pack-steps">
              {['focus', 'drop', 'wrap', 'fold', 'seal'].map((p) => <span key={p} className={at(phase, p) ? 'on' : ''} />)}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
