import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import Logo from './Logo'
import { scroll, useCafe } from '../../store/useCafe'

const LINKS = [
  ['#cookies', 'Cookies'],
  ['#bakers', 'Our bakers'],
  ['#coffee', 'Coffee bar'],
  ['#barakah', 'Barakah'],
  ['#prayer-room', "Du'a board"],
]

export default function Nav() {
  const { bag, clearBag } = useCafe()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const [placed, setPlaced] = useState(null)
  const bar = useRef()

  useEffect(() => {
    let id
    const tick = () => {
      if (bar.current) bar.current.style.transform = `scaleX(${scroll.progress})`
      const a = Math.min(4, Math.floor(scroll.chapter + 0.35))
      setActive((p) => (p === a ? p : a))
      id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const total = bag.reduce((s, i) => s + i.price, 0)
  const grouped = Object.values(bag.reduce((g, i) => {
    g[i.id] ||= { ...i, qty: 0 }
    g[i.id].qty++
    return g
  }, {}))

  return (
    <>
      <header className="nav">
        <a href="#cookies" className="nav-brand" aria-label="ChAhmed's Cafe — back to top">
          <Logo size={42} />
          <span>ChAhmed's <em>Cafe</em></span>
        </a>
        <nav className="nav-links" aria-label="Chapters">
          {LINKS.map(([href, label], i) => (
            <a key={href} href={href} className={active === i ? 'active' : ''}>{label}</a>
          ))}
        </nav>
        <button className="bag-btn" onClick={() => { setOpen(true); setPlaced(false) }} aria-label={`Open your order, ${bag.length} items`}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 8h14l-1.2 12H6.2L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
          <span>Order</span>
          <motion.b key={bag.length} initial={{ scale: 1.6 }} animate={{ scale: 1 }}>{bag.length}</motion.b>
        </button>
        <div className="nav-progress"><span ref={bar} /></div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div className="drawer-scrim" onClick={() => setOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            <motion.aside className="drawer" role="dialog" aria-label="Your order" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 260, damping: 30 }}>
              <div className="drawer-head">
                <h3>Your order</h3>
                <button className="icon-btn" onClick={() => setOpen(false)} aria-label="Close">✕</button>
              </div>
              {placed ? (
                <div className="drawer-empty">
                  <Logo size={90} />
                  <p><strong>JazakAllahu khayran</strong></p>
                  <ul className="drawer-list">
                    {placed.items.map((i) => (
                      <li key={i.id}><span>{i.qty} × {i.name}</span><span>£{(i.qty * i.price).toFixed(2)}</span></li>
                    ))}
                  </ul>
                  <div className="drawer-total"><span>Total</span><strong>£{placed.total.toFixed(2)}</strong></div>
                  <p>Show this list at the counter and we'll pack it fresh for you.</p>
                  <button className="btn btn-ghost wide" onClick={() => setPlaced(null)}>Start a new order</button>
                </div>
              ) : grouped.length === 0 ? (
                <div className="drawer-empty">
                  <p>Your bag is empty.</p>
                  <p>Pack a cookie or pick a coffee to add it here.</p>
                </div>
              ) : (
                <>
                  <ul className="drawer-list">
                    {grouped.map((i) => (
                      <li key={i.id}>
                        <span>{i.qty} × {i.name}</span>
                        <span>£{(i.qty * i.price).toFixed(2)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="drawer-total"><span>Total</span><strong>£{total.toFixed(2)}</strong></div>
                  <button className="btn btn-primary wide" onClick={() => { setPlaced({ items: grouped, total }); clearBag() }}>Finish my order</button>
                  <button className="btn btn-ghost wide" onClick={clearBag}>Clear bag</button>
                </>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
