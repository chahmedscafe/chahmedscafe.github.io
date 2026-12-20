import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import Logo from './Logo'
import { useCafe } from '../../store/useCafe'

export default function Loader() {
  const ready = useCafe((s) => s.ready)
  const [fonts, setFonts] = useState(false)
  const [minTime, setMinTime] = useState(false)
  const [pct, setPct] = useState(0)

  useEffect(() => {
    document.fonts?.ready.then(() => setFonts(true)) ?? setFonts(true)
    const t = setTimeout(() => setMinTime(true), 1400)
    // safety: never block the page for more than 8s
    const s = setTimeout(() => { setFonts(true); useCafe.getState().setReady(true) }, 8000)
    return () => { clearTimeout(t); clearTimeout(s) }
  }, [])

  const done = ready && fonts && minTime
  useEffect(() => {
    const target = (fonts ? 35 : 10) + (ready ? 45 : 0) + (minTime ? 20 : 0)
    const id = setInterval(() => setPct((p) => (p < target ? Math.min(target, p + 2) : p)), 24)
    return () => clearInterval(id)
  }, [fonts, ready, minTime])

  useEffect(() => {
    document.documentElement.classList.toggle('is-loading', !done)
  }, [done])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div className="loader" exit={{ opacity: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }}>
          <motion.div className="loader-logo" animate={{ rotate: [0, 6, -6, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}>
            <Logo size={130} />
          </motion.div>
          <p className="loader-text">Warming the oven…</p>
          <div className="loader-bar"><span style={{ width: `${pct}%` }} /></div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
