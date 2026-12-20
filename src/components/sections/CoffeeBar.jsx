import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import CoffeeArt from '../ui/CoffeeArt'
import { Rail, TiltCard } from '../ui/Carousel'
import { COFFEES } from '../../data/coffees'
import { useCafe } from '../../store/useCafe'

const ease = [0.22, 1, 0.36, 1]
const PRICES = { espresso: 2.6, americano: 3.1, cappuccino: 3.6, latte: 3.8, flatwhite: 3.7, mocha: 4.2, iced: 4.0, macchiato: 4.4 }

function Meter({ label, value }) {
  return (
    <div className="meter">
      <span>{label}</span>
      <div className="meter-dots">{[1, 2, 3, 4, 5].map((i) => <i key={i} className={i <= value ? 'on' : ''} />)}</div>
    </div>
  )
}

export default function CoffeeBarSection() {
  const { coffeeId, chooseCoffee, addToBag, reducedMotion } = useCafe()
  const coffee = COFFEES.find((c) => c.id === coffeeId) || COFFEES[0]
  const [added, setAdded] = useState(null)
  return (
    <section className="chapter chapter-coffee" id="coffee" data-chapter="2">
      <div className="sticky">
        <div className="coffee-layout">
          <motion.div className="coffee-head" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ amount: 0.4 }} transition={{ duration: 0.9, ease }}>
            <p className="eyebrow light">Chapter III · The coffee bar</p>
            <h2 className="light">Pulled with <em>precision.</em></h2>
            <p className="lede light">Single-origin beans roasted in small lots, dialled in every morning. Watch the crema bloom and the milk fold into silk.</p>
          </motion.div>

          <div className="featured glass">
            <AnimatePresence mode="wait">
              <motion.div key={coffee.id} className="featured-inner"
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 40, rotateY: -25 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -40, rotateY: 25 }}
                transition={{ duration: 0.55, ease }}>
                <div className="featured-art"><CoffeeArt coffee={coffee} size={190} animate={!reducedMotion} /></div>
                <div className="featured-text">
                  <p className="eyebrow">{coffee.volume} · {coffee.temp === 'iced' ? 'Served iced' : 'Served hot'}</p>
                  <h3>{coffee.name}</h3>
                  <p>{coffee.description}</p>
                  <Meter label="Strength" value={coffee.stats.strength} />
                  <Meter label="Milk" value={coffee.stats.milk} />
                  <Meter label="Sweetness" value={coffee.stats.sweet} />
                  <div className="featured-buy">
                    <span className="price">£{PRICES[coffee.id].toFixed(2)}</span>
                    <button className="btn btn-primary" onClick={() => { addToBag({ type: 'coffee', id: coffee.id, name: coffee.name, price: PRICES[coffee.id] }); setAdded(coffee.id) }}>
                      {added === coffee.id ? 'Added ✓ Add another' : 'Add to order'}
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <Rail label="Coffee menu" className="coffee-rail">
            {COFFEES.map((c) => (
              <TiltCard key={c.id} label={c.name} selected={c.id === coffeeId} onSelect={() => chooseCoffee(c.id)} className="coffee-card">
                <div className="coffee-thumb"><CoffeeArt coffee={c} size={78} animate={false} /></div>
                <strong>{c.name}</strong>
                <span className="card-desc">{c.volume}</span>
              </TiltCard>
            ))}
          </Rail>
        </div>
      </div>
    </section>
  )
}
