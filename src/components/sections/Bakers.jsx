import { useState } from 'react'
import { motion } from 'framer-motion'
import Cookie3DThumb from '../ui/Cookie3DThumb'
import PackagingStage from '../ui/PackagingStage'
import { Rail, TiltCard } from '../ui/Carousel'
import { COOKIES } from '../../data/cookies'
import { useCafe } from '../../store/useCafe'

const reveal = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: false, amount: 0.4 }, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }

function CookieCard({ cookie, selected, onSelect, thumb }) {
  const [hover, setHover] = useState(false)
  return (
    <div className="card-hover" onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)} onFocus={() => setHover(true)} onBlur={() => setHover(false)}>
      <TiltCard label={cookie.name} selected={selected} onSelect={onSelect} className="cookie-card">
        <Cookie3DThumb cookie={cookie} hover={hover} selected={selected} size={thumb} />
        <strong>{cookie.short}</strong>
        <span className="card-desc">{cookie.description}</span>
        <span className="card-cta">{selected ? 'Selected' : 'Pack this one'}</span>
      </TiltCard>
    </div>
  )
}

export default function Bakers() {
  const { cookieId, chooseCookie, packing, isShort } = useCafe()
  return (
    <section className="chapter chapter-bakers" id="bakers" data-chapter="1">
      <div className="sticky">
        <div className="split">
          <div className="panel panel-left glass">
            <motion.div {...reveal}>
              <p className="hand">choose your favourite</p>
              <h2>Eight cookies, one oven</h2>
            </motion.div>
            <PackagingStage />
            <Rail label="Cookie varieties" className="cookie-rail">
              {COOKIES.map((c) => (
                <CookieCard key={c.id} cookie={c} selected={packing > 0 && c.id === cookieId} onSelect={() => chooseCookie(c.id)} thumb={isShort ? 84 : 104} />
              ))}
            </Rail>
          </div>
          <div className="panel panel-right">
            <motion.div className="overlay-card" {...reveal}>
              <p className="hand light">the two of us, behind every cookie</p>
              <h2 className="light">Mixed by hand, every morning</h2>
            </motion.div>
            <div className="quality">
              {[
                ['Small batches', 'We bake a little at a time through the day, so cookies are always fresh.'],
                ['Real ingredients', 'Real butter, real chocolate, free-range eggs. No shortcuts.'],
                ['Family recipes', 'Recipes we tested at home, at our own kitchen table, many times over.'],
              ].map(([t, d], i) => (
                <motion.div key={t} className="quality-item" {...reveal} transition={{ ...reveal.transition, delay: 0.15 * i }}>
                  <span className="q-num">✦</span>
                  <div><strong>{t}</strong><p>{d}</p></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
