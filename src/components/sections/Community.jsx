import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useCafe } from '../../store/useCafe'

const ease = [0.22, 1, 0.36, 1]
const COLORS = ['#fff6c9', '#f9e0cf', '#e4f0d6', '#fbe9ee', '#e6eef6']

export default function Community() {
  const { notes, addNote, sayAmeen } = useCafe()
  const [name, setName] = useState('')
  const [text, setText] = useState('')
  const [pinned, setPinned] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    if (text.trim().length < 3) return
    addNote(name, text)
    setText('')
    setPinned(true)
    setTimeout(() => setPinned(false), 2400)
  }
  return (
    <section className="chapter chapter-community" id="prayer-room" data-chapter="4">
      <div className="sticky">
        <div className="community">
          <motion.div className="community-intro paper-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ amount: 0.4 }} transition={{ duration: 0.9, ease }}>
            <p className="hand">a quiet corner</p>
            <h2>A small prayer room, <em>and a board for du'a.</em></h2>
            <p className="lede">We have a small prayer room at the back, so you can pray on time and come back to a warm coffee. Next to it is our community du'a board: write a du'a, pin it up, and anyone passing by can say ameen.</p>
            <form className="dua-form" onSubmit={submit}>
              <label htmlFor="dua-text" className="sr-only">Your du'a</label>
              <textarea id="dua-text" value={text} onChange={(e) => setText(e.target.value.slice(0, 140))} placeholder="Write a short du'a…" rows={3} />
              <div className="dua-form-row">
                <label htmlFor="dua-name" className="sr-only">Your name (optional)</label>
                <input id="dua-name" value={name} onChange={(e) => setName(e.target.value.slice(0, 24))} placeholder="Your name (optional)" />
                <button className="btn btn-primary" type="submit" disabled={text.trim().length < 3}>Pin it up</button>
              </div>
              <p className="dua-hint">{pinned ? 'Pinned to the board. JazakAllahu khayran.' : `${140 - text.length} characters left · notes stay in this browser for the demo`}</p>
            </form>
            <div className="dua-list" aria-label="Du'as on the board">
              <AnimatePresence initial={false}>
                {notes.slice(0, 6).map((n, i) => (
                  <motion.div key={n.id} className="dua-item" layout style={{ background: COLORS[i % COLORS.length] }}
                    initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}>
                    <p><span className="note-text">{n.text}</span> <span className="note-name">— {n.name}{n.sample ? ' (sample)' : ''}</span></p>
                    <button className={`ameen ${n.said ? 'said' : ''}`} onClick={() => sayAmeen(n.id)} aria-label={`Say ameen to ${n.name}'s du'a`}>Ameen <b>{n.ameen}</b></button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>

        </div>
        <footer className="footer">
          <span>© {new Date().getFullYear()} ChAhmed's Cafe · Family bakery</span>
          <span>May every bite bring you barakah</span>
          <a href="#cookies">Back to the top ↑</a>
        </footer>
      </div>
    </section>
  )
}
