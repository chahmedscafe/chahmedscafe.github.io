import { useState } from 'react'
import { Her, Him, SketchFilters } from '../../../src/components/world/Characters'
import { MiniCookie, Plant } from '../../../src/components/world/Props'
import { ink, inkThin, INK, BLUE, TERRA, GOLD, SAGE, Lantern, Vine, Rosette } from './Ornaments'
import { SPICES } from '../data/recipes'
import Guests from './Guests'

// The café interior, drawn as one big storybook illustration (viewBox 1600×900).
// Every object you can use is a <Hot> spot: click, tap, or Tab + Enter.
function Hot({ id, label, onOpen, tagX, tagY, children, className = '', tag = true }) {
  const hw = Math.max(56, label.length * 4.7 + 20)
  return (
    <g
      className={`hot hot-${id} ${className}`}
      role="button"
      tabIndex={0}
      aria-label={label}
      onClick={(e) => onOpen(id, e)}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen(id, e) } }}
    >
      {children}
      {tag && (
        <g className="tag" transform={`translate(${tagX} ${tagY})`}>
          <path d={`M0 -14 L-6 -22`} {...inkThin} />
          <path d={`M${-hw} -22 h${hw * 2} l6 4 v28 l-6 4 h${-hw * 2} l-6 -4 v-28 z`} fill="#fbf1dc" {...ink} strokeWidth="1.6" />
          <circle cx={-hw + 7} cy="-4" r="3" {...inkThin} fill="none" />
          <text x="4" y="4" textAnchor="middle" className="tag-text">{label}</text>
        </g>
      )}
    </g>
  )
}

export default function CafeRoom({ onOpen, reduced }) {
  const [catAwake, setCatAwake] = useState(0)
  const open = (id, e) => {
    const el = e.currentTarget
    el.classList.remove('poke'); void el.getBBox(); el.classList.add('poke')
    onOpen(id)
  }
  return (
    <svg className="room-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="group" aria-label="Inside ChAhmed's Café. Choose something to explore.">
      <SketchFilters still />
      {/* ── wall, beams, tiles, floor ── */}
      <g filter="url(#paint)">
        <rect width="1600" height="650" fill="#f1e1c2" />
        <rect y="0" width="1600" height="40" fill="#6e4322" />
        {[120, 520, 920, 1320].map((x) => <rect key={x} x={x} y="0" width="34" height="56" fill="#5a3519" />)}
        <rect x="0" y="472" width="1600" height="168" fill="url(#tiles)" />
        <rect x="0" y="462" width="1600" height="12" fill={TERRA} />
        <rect x="0" y="638" width="1600" height="14" fill={TERRA} />
        <rect x="0" y="650" width="1600" height="250" fill="#c98b5e" />
        {Array.from({ length: 17 }, (_, i) => <path key={i} d={`M${i * 100 - 40} 650 L${i * 100 - 260} 900 M${i * 100 + 40} 650 L${i * 100 + 260} 900`} stroke="#a96f45" strokeWidth="2" />)}
        <path d="M0 740 H1600 M0 830 H1600" stroke="#a96f45" strokeWidth="2" />
      </g>
      {/* plaster marks */}
      <g opacity="0.25" {...inkThin}>
        <path d="M60 120 q20 8 40 0 M1180 90 q24 10 48 0 M560 300 q14 6 28 0 M980 430 q20 -6 40 0" />
      </g>

      {/* ── arched window ── */}
      <g filter="url(#ink)">
        <path d="M640 440 V230 Q640 120 760 96 Q880 120 880 230 V440 Z" fill="#cfe3e8" {...ink} strokeWidth="5" />
        <path d="M640 380 Q700 330 760 360 Q820 390 880 340 V440 H640 Z" fill="#a9c08a" />
        <circle cx="820" cy="190" r="22" fill="#fbe7a9" />
        <path d="M760 100 V440 M640 270 H880 M640 360 H880" stroke="#7a4a26" strokeWidth="6" />
        {[[700, 210], [820, 300], [700, 400], [820, 400]].map(([x, y], i) => <Rosette key={i} x={x} y={y} r={8} fill="#f1e1c2" center={BLUE} />)}
        <rect x="620" y="440" width="280" height="18" rx="4" fill="#8f5a2e" {...ink} />
      </g>
      <Plant x={690} y={440} s={0.7} />
      <Vine d="M640 440 C620 380 650 320 630 250 C620 200 650 150 700 116" leaves={[[630, 400, -30], [640, 330, 20], [628, 270, -40], [650, 190, 20], [680, 140, -30]]} />

      <Lantern x={430} y={40} len={110} />
      <Lantern x={760} y={40} len={40} s={0.9} className="lantern-b" />
      <Lantern x={1180} y={40} len={70} className="lantern-c" />

      {/* ── spice shelf ── */}
      <g filter="url(#ink)">
        <rect x="70" y="326" width="470" height="16" rx="3" fill="url(#woodgrain)" {...ink} />
        {[110, 500].map((x) => <path key={x} d={`M${x} 342 l-14 30 h28 z`} fill="#8f5a2e" {...ink} strokeWidth="1.6" />)}
      </g>
      {SPICES.map((s, i) => (
        <Hot key={s.id} id={`spice:${s.id}`} label={s.name} onOpen={open} tag={false} className="jar">
          <g transform={`translate(${104 + i * 56} 326)`} filter="url(#ink)">
            <title>{s.name}</title>
            <rect x="-20" y="-62" width="40" height="62" rx="8" fill="#eef3f0" fillOpacity="0.55" {...ink} strokeWidth="1.8" />
            <rect x="-17" y="-34" width="34" height="32" rx="6" fill={s.color} opacity="0.9" />
            <rect x="-14" y="-72" width="28" height="12" rx="3" fill="#8f5a2e" {...ink} strokeWidth="1.6" />
            <rect x="-16" y="-52" width="32" height="15" rx="2" {...inkThin} fill="#fbf1dc" />
            <text x="0" y="-41" textAnchor="middle" className="jar-text">{s.name}</text>
          </g>
        </Hot>
      ))}
      <text x="305" y="230" textAnchor="middle" className="wall-note">the spice shelf: pick a jar</text>
      <path d="M380 236 q30 10 40 34" {...inkThin} markerEnd="" />

      {/* ── letterbox ── */}
      <Hot id="letter" label="Letterbox" onOpen={open} tagX={592} tagY={500}>
        <g transform="translate(592 410)" filter="url(#ink)">
          <rect x="-34" y="-52" width="68" height="90" rx="10" fill={TERRA} {...ink} />
          <path d="M-34 -30 Q0 -64 34 -30" fill="#a9512d" {...ink} strokeWidth="1.8" />
          <g className="flap" style={{ transformOrigin: '0px -8px' }}>
            <rect x="-22" y="-12" width="44" height="10" rx="3" fill={GOLD} {...ink} strokeWidth="1.6" />
          </g>
          <g className="envelope">
            <path d="M-16 -20 h32 v18 h-32 z" {...inkThin} fill="#fbf1dc" />
            <path d="M-16 -20 l16 10 l16 -10" {...inkThin} />
          </g>
          <text x="0" y="22" textAnchor="middle" className="tiny-ink">letters</text>
        </g>
      </Hot>

      {/* ── her, at the chai counter ── */}
      <Her x={250} y={706} scale={0.86} pose="pour" apron="#e2cfaa" />

      {/* ── chai counter ── */}
      <Hot id="chai" label="Chai counter" onOpen={open} tagX={300} tagY={792}>
        <g filter="url(#ink)">
          <rect x="60" y="600" width="490" height="22" rx="4" fill="url(#woodgrain)" {...ink} />
          <rect x="72" y="622" width="466" height="150" fill="url(#tiles)" {...ink} />
          <rect x="72" y="622" width="466" height="10" fill={TERRA} opacity="0.85" />
          <rect x="72" y="760" width="466" height="16" fill="#7a4a26" {...ink} />
        </g>
        {/* teapot */}
        <g transform="translate(440 600)" className="teapot" filter="url(#ink)">
          <path d="M-34 0 Q-40 -40 -22 -56 H22 Q40 -40 34 0 Z" fill={GOLD} {...ink} />
          <path d="M34 -30 Q58 -36 66 -62" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
          <path d="M34 -30 Q58 -36 66 -62" fill="none" stroke={GOLD} strokeWidth="5" strokeLinecap="round" />
          <path d="M-34 -36 Q-58 -30 -46 -8" fill="none" {...ink} strokeWidth="4" />
          <path d="M-18 -56 Q0 -76 18 -56 Z" fill="#b78431" {...ink} />
          <circle cy="-76" r="6" fill={GOLD} {...ink} strokeWidth="1.6" />
          <path d="M-26 -22 h52" stroke="#a87a2c" strokeWidth="3" />
          <g className="pot-steam" stroke="#fffaf0" strokeWidth="4" strokeLinecap="round" fill="none">
            <path d="M68 -70 c-10 -14 10 -24 0 -40" />
            <path d="M80 -66 c-10 -14 10 -24 0 -40" />
          </g>
        </g>
        {[500, 530].map((x, i) => (
          <g key={x} transform={`translate(${x} 600)`} filter="url(#ink)">
            <path d="M-11 -34 h22 l-3 34 h-16 z" fill="#f6efe2" fillOpacity="0.7" {...ink} strokeWidth="1.6" />
            <path d="M-10 -24 h20 l-2 24 h-16 z" fill={i ? '#c49364' : '#b9814f'} />
          </g>
        ))}
        <g transform="translate(130 600)" filter="url(#ink)">
          <ellipse cx="0" cy="-6" rx="34" ry="10" fill="#fbf1dc" {...ink} strokeWidth="1.6" />
          <MiniCookie x={-12} y={-14} r={13} />
          <MiniCookie x={12} y={-12} r={13} dough="#5a3322" />
        </g>
      </Hot>

      {/* ── noticeboard ── */}
      <Hot id="board" label="Noticeboard: vote" onOpen={open} tagX={1105} tagY={354}>
        <g filter="url(#ink)">
          <rect x="980" y="110" width="250" height="200" rx="10" fill="#8a5a30" {...ink} />
          <rect x="994" y="124" width="222" height="172" rx="4" fill="#c9a27a" />
        </g>
        {[[1040, 170, -5, '#fff3b0', 'Saffron buns?'], [1150, 166, 4, '#f6d6d0', 'Date cookies!'], [1046, 248, 3, '#d9ecd1', 'Kunafa cake'], [1152, 250, -4, '#fbf1dc', 'Vote for\nnext bake']].map(([x, y, r, c, t], i) => (
          <g key={i} className="pin-note" transform={`translate(${x} ${y}) rotate(${r})`}>
            <rect x="-44" y="-30" width="88" height="60" {...inkThin} fill={c} />
            <circle cy="-24" r="4.5" {...inkThin} fill={[TERRA, BLUE, SAGE, GOLD][i]} />
            {t.split('\n').map((l, k) => <text key={k} y={2 + k * 16} textAnchor="middle" className="note-hand">{l}</text>)}
          </g>
        ))}
      </Hot>

      {/* ── baking shelf: banana bread and cupcakes ── */}
      <Hot id="bakes" label="Baking shelf" onOpen={open} tagX={1316} tagY={620}>
        <g filter="url(#ink)">
          <rect x="1244" y="190" width="150" height="450" rx="6" fill="#9c6537" {...ink} />
          <rect x="1258" y="206" width="122" height="420" fill="#7a4a26" />
          {[330, 450, 570].map((y) => <rect key={y} x="1252" y={y} width="134" height="12" fill="url(#woodgrain)" {...ink} strokeWidth="1.6" />)}
          <path d="M1240 190 h158 l-10 -18 h-138 z" fill="#8a5a30" {...ink} />
        </g>
        <g filter="url(#ink)">
          {/* banana bread loaf */}
          <path d="M1266 330 q4 -34 54 -36 q50 2 52 36 z" fill="#b98a4e" {...ink} />
          <path d="M1280 310 q36 -18 74 0" {...inkThin} />
          <path d="M1300 300 q12 -10 26 -2" stroke="#f2d27a" strokeWidth="5" fill="none" strokeLinecap="round" />
          {/* cupcakes */}
          {[1280, 1318, 1356].map((x, i) => (
            <g key={x} transform={`translate(${x} 450)`}>
              <path d="M-14 0 l-4 -22 h36 l-4 22 z" fill={['#e2c7a1', '#c96f78', '#5a3322'][i]} {...ink} strokeWidth="1.6" />
              <path d="M-18 -22 q0 -22 18 -24 q18 2 18 24 z" fill={['#f6efe2', '#f2c2c6', '#7a4a33'][i]} {...ink} strokeWidth="1.6" />
              <circle cy="-46" r="4" fill={TERRA} />
            </g>
          ))}
          {/* jars & kraft bags */}
          <rect x="1272" y="532" width="30" height="38" rx="5" fill="#eef3f0" fillOpacity="0.6" {...ink} strokeWidth="1.6" />
          <rect x="1312" y="526" width="26" height="44" fill="#c4935e" {...ink} strokeWidth="1.6" />
          <rect x="1344" y="530" width="26" height="40" fill="#c4935e" {...ink} strokeWidth="1.6" />
        </g>
      </Hot>

      {/* ── prayer corner ── */}
      <Hot id="dua" label="Du'a corner" onOpen={open} tagX={1500} tagY={720}>
        <g filter="url(#ink)">
          <path d="M1414 650 V300 Q1414 200 1500 172 Q1586 200 1586 300 V650 Z" fill="url(#tilesFaded)" {...ink} />
          <path d="M1432 650 V310 Q1432 222 1500 198 Q1568 222 1568 310 V650 Z" fill="#cfd8c0" {...ink} />
          <path d="M1446 650 V320 Q1446 240 1500 220 Q1554 240 1554 320 V650" fill="none" stroke={TERRA} strokeWidth="4" opacity="0.7" />
          {/* prayer rug */}
          <path d="M1446 700 L1554 700 L1576 820 L1424 820 Z" fill="#7c2f24" {...ink} />
          <path d="M1458 712 L1542 712 L1558 806 L1442 806 Z" fill="none" stroke={GOLD} strokeWidth="3" />
          <path d="M1470 760 Q1500 724 1530 760" fill="none" stroke={GOLD} strokeWidth="3" />
          {/* little shelf with mushaf and tasbih */}
          <rect x="1466" y="430" width="68" height="10" fill="url(#woodgrain)" {...ink} strokeWidth="1.4" />
          <rect x="1474" y="408" width="30" height="22" fill="#2f5d4a" {...ink} strokeWidth="1.4" />
          <path d="M1512 428 q8 -22 16 0" fill="none" stroke={TERRA} strokeWidth="3" strokeDasharray="2 3" />
        </g>
        <text x="1500" y="290" textAnchor="middle" className="arabic-ink">مُصَلّى</text>
        <text x="1500" y="336" textAnchor="middle" className="note-hand">members only</text>
        <Lantern x={1500} y={40} len={120} s={0.8} className="lantern-b" />
      </Hot>

      {/* ── him, waving hello ── */}
      <Him x={1100} y={790} scale={0.86} pose="hold-him" apron="#c4864a" />

      {/* ── table: the old recipe book and the cookie jar ── */}
      <g filter="url(#ink)">
        <rect x="620" y="690" width="400" height="22" rx="5" fill="url(#woodgrain)" {...ink} />
        <path d="M650 712 v150 M990 712 v150" stroke="#7a4a26" strokeWidth="14" strokeLinecap="round" />
        <path d="M650 712 v150 M990 712 v150" {...inkThin} strokeWidth="1.6" />
      </g>
      <Hot id="library" label="Old recipe book" onOpen={open} tagX={760} tagY={760}>
        <g transform="translate(760 690)" filter="url(#ink)" className="oldbook">
          <path d="M-96 0 L-90 -34 Q-46 -48 0 -36 Q46 -48 90 -34 L96 0 Q46 -10 0 0 Q-46 -10 -96 0 Z" fill="#7a3b22" {...ink} />
          <g className="leaf-l"><path d="M-88 -6 L-84 -36 Q-44 -46 -2 -36 L-2 -4 Q-44 -14 -88 -6 Z" fill="#f6ead0" {...ink} strokeWidth="1.6" /></g>
          <g className="leaf-r"><path d="M88 -6 L84 -36 Q44 -46 2 -36 L2 -4 Q44 -14 88 -6 Z" fill="#f6ead0" {...ink} strokeWidth="1.6" /></g>
          {[0, 1, 2].map((k) => <path key={k} d={`M${-74} ${-28 + k * 7} q30 -4 60 0 M${16} ${-28 + k * 7} q30 -4 60 0`} {...inkThin} opacity="0.5" />)}
          <path d="M0 -4 v24" stroke={TERRA} strokeWidth="4" />
        </g>
      </Hot>
      <Hot id="cookies" label="Cookie jar" onOpen={open} tagX={928} tagY={760}>
        <g transform="translate(930 690)" filter="url(#ink)">
          <path d="M-42 0 Q-50 -60 -36 -92 H36 Q50 -60 42 0 Z" fill="#eef3f0" fillOpacity="0.6" {...ink} />
          <MiniCookie x={-16} y={-18} r={17} />
          <MiniCookie x={16} y={-22} r={17} dough="#5a3322" />
          <MiniCookie x={-6} y={-50} r={16} dough="#9e2b2b" chip="#f6efe2" />
          <MiniCookie x={18} y={-58} r={14} dough="#d9b877" />
          <rect x="-34" y="-62" width="68" height="22" {...inkThin} fill="#fbf1dc" />
          <text x="0" y="-46" textAnchor="middle" className="note-hand">cookies</text>
          <g className="jar-lid" style={{ transformOrigin: '-38px -96px' }}>
            <rect x="-40" y="-104" width="80" height="14" rx="5" fill={TERRA} {...ink} />
            <circle cy="-110" r="8" fill={GOLD} {...ink} strokeWidth="1.6" />
          </g>
        </g>
      </Hot>
      <g transform="translate(860 690)" filter="url(#ink)">
        <path d="M-12 -26 h24 l-3 26 h-18 z" fill="#f6efe2" fillOpacity="0.75" {...ink} strokeWidth="1.5" />
        <path d="M-11 -18 h22 l-2 18 h-18 z" fill="#b9814f" />
      </g>

      {/* ── a sleepy cat (a small surprise) ── */}
      <g className={`cat ${catAwake ? 'awake' : ''}`} role="button" tabIndex={0} aria-label="A sleepy café cat"
        onClick={() => setCatAwake((n) => n + 1)} onKeyDown={(e) => e.key === 'Enter' && setCatAwake((n) => n + 1)}
        transform="translate(470 846)">
        <g filter="url(#ink)">
          <ellipse cx="0" cy="0" rx="58" ry="24" fill="#e8a25f" {...ink} />
          <circle cx="44" cy="-16" r="20" fill="#e8a25f" {...ink} />
          <path d="M30 -30 l4 -18 l10 12 M52 -34 l8 -16 l4 18" fill="#e8a25f" {...ink} strokeWidth="1.8" />
          <path d="M36 -16 q4 3 8 0 M50 -16 q4 3 8 0" {...inkThin} />
          <g className="tail" style={{ transformOrigin: '-54px 4px' }}><path d="M-54 4 q-36 6 -30 -26" fill="none" stroke="#c97f3f" strokeWidth="9" strokeLinecap="round" /></g>
          <path d="M-20 -14 q8 6 16 0 M0 -18 q8 6 16 0" stroke="#c97f3f" strokeWidth="3" fill="none" />
        </g>
        <text key={catAwake} x="70" y="-42" className="zzz">{catAwake % 3 === 0 ? 'z z z' : catAwake % 3 === 1 ? 'mrrp?' : 'purr…'}</text>
      </g>

      <Guests />

      {/* front plants */}
      <Plant x={40} y={900} s={1.1} />

    </svg>
  )
}
