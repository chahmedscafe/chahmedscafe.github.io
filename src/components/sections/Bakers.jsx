import { motion } from 'framer-motion'
import CookieArt from '../ui/CookieArt'
import PackagingStage from '../ui/PackagingStage'
import { Rail, TiltCard } from '../ui/Carousel'
import { COOKIES } from '../../data/cookies'
import { useCafe } from '../../store/useCafe'

const reveal = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: false, amount: 0.4 }, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }

export default function Bakers() {
  const { cookieId, chooseCookie, packing } = useCafe()
  return (
    <section className="chapter chapter-bakers" id="bakers" data-chapter="1">
      <div className="sticky">
        <div className="split">
          <div className="panel panel-left glass">
            <motion.div {...reveal}>
              <p className="eyebrow">Chapter II · Choose your favourite</p>
              <h2>Eight cookies, <em>one oven.</em></h2>
            </motion.div>
            <PackagingStage />
            <Rail label="Cookie varieties" className="cookie-rail">
              {COOKIES.map((c) => (
                <TiltCard key={c.id} label={c.name} selected={packing > 0 && c.id === cookieId} onSelect={() => chooseCookie(c.id)} className="cookie-card">
                  <div className="cookie-spin"><CookieArt cookie={c} size={104} /></div>
                  <strong>{c.short}</strong>
                  <span className="card-desc">{c.description}</span>
                  <span className="card-cta">{packing > 0 && c.id === cookieId ? 'Selected' : 'Pack this one'}</span>
                </TiltCard>
              ))}
            </Rail>
          </div>
          <div className="panel panel-right">
            <motion.div className="overlay-card" {...reveal}>
              <p className="eyebrow light">The people behind the cookies</p>
              <h2 className="light">Mixed by hand,<br /><em>every single morning.</em></h2>
            </motion.div>
            <div className="quality">
              {[
                ['Baked at dawn', 'Small batches come out of the oven from 7am, so nothing sits on a shelf.'],
                ['Real ingredients', 'Belgian chocolate, cultured butter, free-range eggs. No shortcuts.'],
                ['Rested 48 hours', 'Our dough rests for two days for deeper caramel flavour.'],
              ].map(([t, d], i) => (
                <motion.div key={t} className="quality-item" {...reveal} transition={{ ...reveal.transition, delay: 0.15 * i }}>
                  <span className="q-num">0{i + 1}</span>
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
