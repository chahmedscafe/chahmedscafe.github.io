import { useEffect, useRef, useState } from 'react'
import Doorway from './Doorway'
import { ink, inkThin, TERRA, BLUE, GOLD, SAGE, Vine, Rosette } from './Ornaments'
import { LOGO_SMALL } from '../../../src/data/brand'

const CONTENTS = [
  ['cookies', 'Cookies', 'i'], ['chai', 'Chai & warm drinks', 'ii'], ['bakes', 'Banana bread & cupcakes', 'iii'],
  ['library', 'All recipes', 'iv'], ['board', 'The noticeboard', 'v'], ['letter', 'The letterbox', 'vi'], ['dua', "The du'a corner", 'vii'],
]

// Little botanical sketches for the inside pages
export function Botanicals() {
  return (
    <svg className="botanicals" viewBox="0 0 300 140" aria-hidden="true">
      <g filter="url(#ink)">
        {/* cinnamon sticks */}
        <g transform="translate(40 80) rotate(-20)">
          <rect x="-34" y="-7" width="68" height="14" rx="7" {...inkThin} fill="#b0683a" strokeWidth="1.4" />
          <rect x="-30" y="6" width="64" height="12" rx="6" {...inkThin} fill="#9a5a2c" strokeWidth="1.4" />
        </g>
        {/* cardamom pods */}
        {[[120, 70, 20], [140, 92, -30], [104, 98, 60]].map(([x, y, r], i) => (
          <path key={i} transform={`translate(${x} ${y}) rotate(${r})`} d="M-12 0 q12 -10 24 0 q-12 10 -24 0 z" {...inkThin} fill="#a8b77a" strokeWidth="1.3" />
        ))}
        {/* mint sprig */}
        <Vine d="M200 130 C204 100 196 70 214 30" leaves={[[204, 110, -40], [200, 86, 200], [208, 62, -30], [204, 44, 210]]} color="#8fb27a" />
        {/* wheat */}
        <path d="M262 132 C262 100 266 60 270 20" {...inkThin} strokeWidth="1.6" />
        {[30, 44, 58, 72, 86].map((y, i) => (
          <g key={y}><ellipse cx={266 - 7} cy={y} rx="4" ry="8" transform={`rotate(-30 ${259} ${y})`} {...inkThin} fill={GOLD} strokeWidth="1" />
          <ellipse cx={266 + 7} cy={y + 4} rx="4" ry="8" transform={`rotate(30 ${273} ${y + 4})`} {...inkThin} fill={GOLD} strokeWidth="1" /></g>
        ))}
      </g>
    </svg>
  )
}

function CornerPattern({ flip }) {
  return (
    <svg className={`corner ${flip ? 'flip' : ''}`} viewBox="0 0 80 80" aria-hidden="true">
      <path d="M4 76 V20 Q4 4 20 4 H76" fill="none" stroke={TERRA} strokeWidth="2" />
      <path d="M12 76 V24 Q12 12 24 12 H76" fill="none" stroke={BLUE} strokeWidth="1.4" opacity="0.7" />
      <Rosette x={22} y={22} r={8} />
    </svg>
  )
}

export function Cover({ returning, onEnter, onSkip }) {
  return (
    <div className="cover-scene">
      <div className="book-closed" aria-label="A closed recipe book: ChAhmed's Café">
        <div className="cover-cloth">
          <div className="cover-frame">
            <img src={LOGO_SMALL} alt="" className="cover-logo" width="128" height="128" />
            <h1>ChAhmed’s Café</h1>
            <p className="cover-line">“A little warmth, a little sweetness, and a whole lot of barakah.”</p>
            <p className="cover-arabic" lang="ar">بِسْمِ اللَّهِ</p>
          </div>
        </div>
        <div className="cover-spine" />
      </div>
      <div className="cover-actions">
        <button className="btn-label primary" onClick={onEnter} autoFocus>
          {returning ? 'Open the book again' : 'Bismillah, let’s enter'}
        </button>
        <button className="btn-link" onClick={onSkip}>
          {returning ? 'Welcome back. Straight to the café →' : 'Skip to the café →'}
        </button>
      </div>
    </div>
  )
}

export function OpenBook({ onDoor, onJump, onSkip, reduced }) {
  const [phase, setPhase] = useState(reduced ? 'open' : 'turning')
  const door = useRef()
  useEffect(() => {
    if (reduced) return
    const t = setTimeout(() => setPhase('open'), 420)
    return () => clearTimeout(t)
  }, [reduced])
  const enter = () => {
    const r = door.current?.getBoundingClientRect()
    onDoor(r)
  }
  return (
    <div className={`book-scene ${phase}`}>
      <div className="spread">
        <section className="page page-left" aria-label="Inside cover">
          <CornerPattern />
          <p className="page-arabic" lang="ar">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
          <h2 className="hand-title">Our little recipe journal</h2>
          <p className="hand-note">Baked by the two of us, est. 2026. Every recipe here was tested at our own kitchen table, usually twice.</p>
          <Botanicals />
          <nav className="contents" aria-label="Contents">
            <p className="contents-title">Contents</p>
            {CONTENTS.map(([id, label, n]) => (
              <button key={id} onClick={() => onJump(id)} className="contents-row">
                <span>{label}</span><i /><em>{n}</em>
              </button>
            ))}
          </nav>
          <span className="stain" aria-hidden="true" />
        </section>
        <section className="page page-right" aria-label="The café doorway">
          <CornerPattern flip />
          <p className="door-greeting">Assalamu alaikum, welcome inside.</p>
          <button ref={door} className="door-btn" onClick={enter} aria-label="Step through the doorway into the café">
            <Doorway />
          </button>
          <p className="door-hint">Tap the door to step inside</p>
        </section>
        <div className="cover-flip" aria-hidden="true"><div className="cover-cloth small" /></div>
      </div>
      <button className="btn-link skip-corner" onClick={onSkip}>Skip to the café →</button>
    </div>
  )
}
