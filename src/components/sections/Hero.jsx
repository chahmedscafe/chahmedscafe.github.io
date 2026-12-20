import { motion } from 'framer-motion'
import Logo from '../ui/Logo'

export default function Hero() {
  return (
    <section className="chapter chapter-hero" id="cookies" data-chapter="0">
      <div className="sticky">
        <div className="hero-vignette" />
        <motion.div className="hero-copy" data-parallax="-0.25"
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}>
          <motion.div initial={{ scale: 0.6, rotate: -25, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} transition={{ delay: 0.6, type: 'spring', stiffness: 120, damping: 14 }}>
            <Logo size={116} className="hero-logo" />
          </motion.div>
          <p className="eyebrow light">Artisan bakery &amp; coffee bar</p>
          <h1>
            Baked slowly.<br />
            <em>Shared warmly.</em>
          </h1>
          <p className="lede light">Brown butter, real chocolate and a little patience. Every cookie at ChAhmed's is mixed by hand and baked fresh each morning.</p>
        </motion.div>
        <div className="hero-detail" data-parallax="0.3">
          <span>Crisp edges</span><span>Molten centres</span><span>Real chocolate</span>
        </div>
        <a href="#bakers" className="scroll-cue" aria-label="Scroll to meet the bakers">
          <span>Scroll to step inside</span>
          <i />
        </a>
      </div>
    </section>
  )
}
