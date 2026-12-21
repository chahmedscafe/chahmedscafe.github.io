import { useState } from 'react'
import { load, save } from '../../store'
import { ink, TERRA, BLUE, GOLD, Lantern, Rosette } from '../Ornaments'

// The quiet du'a corner. Members enter with the family key.
// NOTE: this is a friendly gate in the browser, not real security: anyone
// who reads the site's code could get in. Real member accounts need a
// sign-in service (see README).
const KEY_HASH = '8a3335bbccb1e48f9fe28ed3798db069153ae8133eccc43eb6f37c87efcc227e' // sha-256 of the key (lower case)

async function sha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text.trim().toLowerCase()))
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

const STARTERS = [
  { id: 'a', text: 'Ya Allah, grant shifa to everyone who is unwell, and ease their families.', by: 'The two of us', ameen: 0 },
  { id: 'b', text: 'Bless everyone who walks through our door, and their homes.', by: "ChAhmed's Café", ameen: 0 },
]

function Arch() {
  return (
    <svg viewBox="0 0 260 300" className="dua-arch" aria-hidden="true">
      <g filter="url(#ink)">
        <path d="M20 296 V120 Q20 40 130 14 Q240 40 240 120 V296 Z" fill="url(#tiles)" {...ink} />
        <path d="M44 296 V128 Q44 62 130 40 Q216 62 216 128 V296 Z" fill="#cfd8c0" {...ink} />
        <path d="M60 296 V136 Q60 80 130 62 Q200 80 200 136 V296" fill="none" stroke={TERRA} strokeWidth="5" />
        <Rosette x={130} y={30} r={10} fill={GOLD} center={BLUE} />
        <path d="M86 296 L174 296 L190 270 L70 270 Z" fill="#7c2f24" {...ink} />
        <rect x="104" y="180" width="52" height="56" rx="10" fill={GOLD} {...ink} />
        <path d="M114 180 v-16 a16 16 0 0 1 32 0 v16" fill="none" {...ink} strokeWidth="5" />
        <circle cx="130" cy="204" r="6" fill="#5a3519" />
        <path d="M130 208 v12" stroke="#5a3519" strokeWidth="4" />
      </g>
      <Lantern x={130} y={60} len={30} s={0.6} />
    </svg>
  )
}

export default function Dua() {
  const [inside, setInside] = useState(() => load('chc-member', false))
  const [key, setKey] = useState('')
  const [wrong, setWrong] = useState(false)
  const [notes, setNotes] = useState(() => load('chc-duas', STARTERS))
  const [text, setText] = useState('')
  const [name, setName] = useState('')

  const tryKey = async (e) => {
    e.preventDefault()
    const ok = (await sha256(key)) === KEY_HASH
    setWrong(!ok)
    if (ok) { setInside(true); save('chc-member', true) }
  }
  const add = (e) => {
    e.preventDefault()
    const t = text.trim(); if (!t) return
    const next = [{ id: `d${Date.now()}`, text: t.slice(0, 180), by: name.trim().slice(0, 24) || 'A member', ameen: 0 }, ...notes].slice(0, 30)
    setNotes(next); save('chc-duas', next); setText('')
  }
  const ameen = (id) => { const next = notes.map((n) => (n.id === id ? { ...n, ameen: n.ameen + 1 } : n)); setNotes(next); save('chc-duas', next) }

  if (!inside) {
    return (
      <div className="spread-pages">
        <div className="pg pg-l center">
          <Arch />
        </div>
        <div className="pg pg-r">
          <p className="kicker">Chapter vii</p>
          <h2>The du'a corner</h2>
          <p className="lede">A quiet place at the back of the café for our members: a small prayer space and a wall of du'as we make for each other.</p>
          <form onSubmit={tryKey} className="member-form">
            <label className="field"><span>Member key</span>
              <input type="password" value={key} onChange={(e) => { setKey(e.target.value); setWrong(false) }} autoComplete="current-password" required />
            </label>
            <button className="btn-label primary" type="submit">Enter quietly</button>
            {wrong && <p className="letter-note">That key doesn't open this door. Ask us at the counter.</p>}
          </form>
          <p className="margin-note">Not a member yet? Ask for a key next time you visit.</p>
        </div>
      </div>
    )
  }
  return (
    <div className="spread-pages">
      <div className="pg pg-l">
        <p className="kicker">Members' corner</p>
        <h2>Assalamu alaikum</h2>
        <p className="lede">Write a du'a and pin it to the wall. When you read someone else's, say ameen.</p>
        <form onSubmit={add} className="dua-form">
          <label className="field"><span>Your du'a</span><textarea rows="3" maxLength={180} value={text} onChange={(e) => setText(e.target.value)} /></label>
          <label className="field"><span>Name (optional)</span><input maxLength={24} value={name} onChange={(e) => setName(e.target.value)} /></label>
          <button className="btn-label primary" type="submit" disabled={!text.trim()}>Pin my du'a</button>
        </form>
        <button className="btn-link" onClick={() => { setInside(false); save('chc-member', false) }}>Leave the corner</button>
      </div>
      <div className="pg pg-r">
        <ul className="dua-wall">
          {notes.map((n, i) => (
            <li key={n.id} style={{ '--r': `${((i * 41) % 5) - 2}deg` }}>
              <p>{n.text}</p>
              <span className="note-by">{n.by}</span>
              <button className="ameen" onClick={() => ameen(n.id)}>Ameen{n.ameen ? ` · ${n.ameen}` : ''}</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
