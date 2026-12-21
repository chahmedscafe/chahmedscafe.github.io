import { useState } from 'react'
import { load, save } from '../../store'

// "Vote for the next bake": pinned paper notes. One vote per visitor,
// and visitors can pin their own suggestion.
const IDEAS = [
  { id: 'saffron-buns', text: 'Saffron & cardamom buns', color: '#fff3b0' },
  { id: 'date-tahini', text: 'Date & tahini cookies', color: '#f6d6d0' },
  { id: 'kunafa', text: 'Kunafa cheesecake', color: '#d9ecd1' },
  { id: 'rose-loaf', text: 'Pistachio rose loaf', color: '#e3e9f6' },
  { id: 'blondies', text: 'Brown butter blondies', color: '#fbe3c8' },
]
const COLORS = ['#fff3b0', '#f6d6d0', '#d9ecd1', '#e3e9f6', '#fbe3c8']

export default function Board() {
  const [mine, setMine] = useState(() => load('chc-vote', null))
  const [extra, setExtra] = useState(() => load('chc-ideas', []))
  const [text, setText] = useState('')
  const vote = (id) => { const v = mine === id ? null : id; setMine(v); save('chc-vote', v) }
  const pin = (e) => {
    e.preventDefault()
    const t = text.trim(); if (!t) return
    const next = [...extra, { id: `u${Date.now()}`, text: t.slice(0, 40), color: COLORS[extra.length % COLORS.length], yours: true }].slice(-6)
    setExtra(next); save('chc-ideas', next); setText('')
  }
  const notes = [...IDEAS, ...extra]
  return (
    <div className="spread-pages">
      <div className="pg pg-l">
        <p className="kicker">Chapter v</p>
        <h2>The noticeboard</h2>
        <p className="lede">What should we bake next? Tap a note to give it your vote. Tap again to take it back.</p>
        <form className="suggest" onSubmit={pin}>
          <label htmlFor="idea" className="small-label">Pin your own idea</label>
          <div className="row">
            <input id="idea" value={text} maxLength={40} onChange={(e) => setText(e.target.value)} placeholder="Cardamom cinnamon rolls…" />
            <button className="btn-label" type="submit" disabled={!text.trim()}>Pin it</button>
          </div>
        </form>
        <p className="margin-note">{mine ? `Your vote: ${notes.find((n) => n.id === mine)?.text}. JazakAllahu khayran.` : 'You haven’t voted yet.'}</p>
      </div>
      <div className="pg pg-r">
        <div className="cork">
          {notes.map((n, i) => (
            <button key={n.id} className={`cork-note ${mine === n.id ? 'voted' : ''}`} style={{ '--bg': n.color, '--r': `${((i * 53) % 9) - 4}deg` }}
              onClick={() => vote(n.id)} aria-pressed={mine === n.id}>
              <span className="pin" />
              <span className="note-text">{n.text}</span>
              {n.yours && <span className="note-by">your idea</span>}
              {mine === n.id && <span className="voted-stamp">voted</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
