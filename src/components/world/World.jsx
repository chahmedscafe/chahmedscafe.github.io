import { memo, useEffect, useRef } from 'react'
import { Her, Him, SketchFilters } from './Characters'
import { Bowl, Cup, HangingLamp, INK, Jar, KraftBag, MiniCookie, Pitcher, Plant, Steam, Tray, Whisk } from './Props'
import { COFFEES } from '../../data/coffees'
import { COOKIES } from '../../data/cookies'
import { LOGO_SMALL } from '../../data/brand'
import { scroll, useCafe } from '../../store/useCafe'
import { sampleCamera, WORLD } from './camera'

const line = { stroke: INK, strokeWidth: 2.4, strokeLinejoin: 'round', strokeLinecap: 'round' }
const B = (x) => x * WORLD.backDepth // back-wall layer coordinates
const F = (x) => x * WORLD.frontDepth // foreground layer coordinates

/* ───────────────────────── back wall ───────────────────────── */
function Bricks({ x, y, cols = 4, rows = 3 }) {
  const out = []
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols - (r % 2 ? 1 : 0); c++) {
    out.push(<rect key={`${r}-${c}`} x={x + c * 46 + (r % 2 ? 23 : 0)} y={y + r * 22} width="42" height="18" rx="4" fill="#c98a64" opacity="0.55" />)
  }
  return <g>{out}</g>
}

function Shelf({ x, y, w, children }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height="12" rx="3" fill="#8a5a30" {...line} />
      {[x + 20, x + w - 20].map((bx) => <path key={bx} d={`M${bx} ${y + 12} l0 22 l-14 -22`} fill="#6b4126" {...line} />)}
      {children}
    </g>
  )
}

const BackWall = memo(function BackWall() {
  const W = B(WORLD.width) + 600
  return (
    <svg className="layer-svg" width={W} height={WORLD.height} viewBox={`0 0 ${W} ${WORLD.height}`}>
      <defs>
        <radialGradient id="ovenGlow"><stop offset="0%" stopColor="#ffb35c" /><stop offset="100%" stopColor="#d9652a" /></radialGradient>
        <pattern id="tiles" width="60" height="60" patternUnits="userSpaceOnUse">
          <rect width="60" height="60" fill="#efe4d1" /><path d="M30 6 L54 30 L30 54 L6 30 Z" fill="none" stroke="#c9b08a" strokeWidth="2" />
          <circle cx="30" cy="30" r="5" fill="#b98a5a" opacity="0.6" />
        </pattern>
      </defs>
      {/* plaster */}
      <rect x="-200" y="0" width={W + 400} height="900" fill="#f1e5d1" />
      {/* coffee zone: deep espresso wall */}
      <rect x={B(1750)} y="0" width={B(2000)} height="900" fill="#4a2c1a" />
      <rect x={B(1750)} y="0" width={B(2000)} height="900" fill="url(#tiles)" opacity="0.06" />
      {/* prayer room: soft sage */}
      <rect x={B(3900)} y="0" width={W} height="900" fill="#e4e1cc" />
      {/* wainscot */}
      <rect x="-200" y="560" width={W + 400} height="340" fill="#a87650" />
      {Array.from({ length: Math.ceil((W + 400) / 70) }, (_, i) => (
        <line key={i} x1={-200 + i * 70} y1="560" x2={-200 + i * 70} y2="900" stroke="#8a5a30" strokeWidth="3" />
      ))}
      <rect x="-200" y="552" width={W + 400} height="12" fill="#6b4126" />

      <Bricks x={B(120)} y={70} cols={4} rows={3} />
      <Bricks x={B(1300)} y={380} cols={3} rows={2} />
      <Bricks x={B(2300)} y={420} cols={3} rows={3} />

      {/* brick oven */}
      <g transform={`translate(${B(330)} 560)`}>
        <path d="M-170 0 L-170 -150 Q-170 -330 0 -330 Q170 -330 170 -150 L170 0 Z" fill="#b8683f" {...line} />
        {Array.from({ length: 6 }, (_, r) => (
          <path key={r} d={`M${-170 + r * 8} ${-40 - r * 48} L${170 - r * 8} ${-40 - r * 48}`} stroke="#9a5232" strokeWidth="3" />
        ))}
        <path d="M-80 0 L-80 -90 Q-80 -160 0 -160 Q80 -160 80 -90 L80 0 Z" fill="#2b180e" {...line} />
        <path d="M-62 0 L-62 -84 Q-62 -140 0 -140 Q62 -140 62 -84 L62 0 Z" fill="url(#ovenGlow)" className="flicker" />
        {[[-30, -14], [0, -24], [28, -12]].map(([lx, ly], i) => <ellipse key={i} cx={lx} cy={ly} rx="22" ry="9" fill="#5a3322" transform={`rotate(${i * 20 - 20} ${lx} ${ly})`} />)}
        <path d="M-10 -30 q-14 -30 6 -56 q4 26 18 30 q-4 -22 10 -36 q12 34 -10 62 z" fill="#ffcf6e" className="flame" />
        <rect x="-190" y="-12" width="380" height="20" rx="4" fill="#8a5a30" {...line} />
        <text x="0" y="-262" textAnchor="middle" className="chalk-ink" fill="#f7efe3" fontSize="30">fresh daily</text>
      </g>
      {/* framed logo */}
      <g transform={`translate(${B(880)} 250)`}>
        <circle r="112" fill="#8a5a30" {...line} />
        <circle r="100" fill="#f4ead9" />
        <image href={LOGO_SMALL} x="-96" y="-96" width="192" height="192" />
        <path d="M-40 -112 L0 -170 L40 -112" stroke={INK} strokeWidth="2" fill="none" />
        <circle cx="0" cy="-172" r="5" fill="#8a5a30" />
      </g>
      {/* shelves with jars */}
      <Shelf x={B(1150)} y={250} w={300}>
        <Jar x={B(1150) + 50} y={250} w={56} h={74} fill="#e8d9c0" />
        <Jar x={B(1150) + 130} y={250} w={60} h={90} fill="#c98a4b" />
        <Jar x={B(1150) + 215} y={250} w={56} h={70} fill="#5a3322" />
      </Shelf>
      <Shelf x={B(1150)} y={420} w={300}>
        <KraftBag x={B(1150) + 60} y={420} s={0.8} logo={LOGO_SMALL} />
        <KraftBag x={B(1150) + 140} y={420} s={0.8} logo={LOGO_SMALL} />
        <KraftBag x={B(1150) + 220} y={420} s={0.8} logo={LOGO_SMALL} />
      </Shelf>
      {/* arched window between bakery and bar */}
      <g transform={`translate(${B(1960)} 560)`}>
        <path d="M-130 -20 L-130 -330 Q-130 -460 0 -460 Q130 -460 130 -330 L130 -20 Z" fill="#6b4126" {...line} />
        <path d="M-112 -36 L-112 -326 Q-112 -440 0 -440 Q112 -440 112 -326 L112 -36 Z" fill="#cfe0dc" />
        <circle cx="40" cy="-330" r="40" fill="#fff3d6" />
        <path d="M-112 -120 Q-40 -170 20 -130 T112 -150 L112 -36 L-112 -36 Z" fill="#9fb98a" />
        <path d="M0 -440 L0 -36 M-112 -230 L112 -230" stroke="#6b4126" strokeWidth="8" />
        <rect x="-150" y="-30" width="300" height="20" rx="4" fill="#8a5a30" {...line} />
      </g>
      {/* chalkboard menu */}
      <g transform={`translate(${B(2950)} 90)`}>
        <rect x="-250" y="0" width="500" height="320" rx="10" fill="#8a5a30" {...line} />
        <rect x="-234" y="16" width="468" height="288" rx="6" fill="#2a2621" />
        <text x="0" y="66" textAnchor="middle" className="chalk" fontSize="44" fill="#f4ead9">Coffee</text>
        <path d="M-90 82 q90 14 180 0" stroke="#e2a865" strokeWidth="3" fill="none" />
        {COFFEES.map((c, i) => (
          <text key={c.id} x={i % 2 ? 20 : -210} y={130 + Math.floor(i / 2) * 44} className="chalk" fontSize="28" fill="#e9dccb">{c.name}</text>
        ))}
      </g>
      {/* coffee bags shelf */}
      <Shelf x={B(3350)} y={300} w={330}>
        {[0, 1, 2, 3].map((i) => <KraftBag key={i} x={B(3350) + 50 + i * 78} y={300} s={0.75} logo={LOGO_SMALL} />)}
      </Shelf>
      <Shelf x={B(3350)} y={450} w={330}>
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} transform={`translate(${B(3350) + 40 + i * 62} 450)`}>
            <path d="M-18 0 L18 0 L14 -46 L-14 -46 Z" fill="#f3ebdd" {...line} />
          </g>
        ))}
      </Shelf>
      {/* prayer room arch + lantern */}
      <g transform={`translate(${B(4720)} 560)`}>
        <path d="M-200 0 L-200 -300 Q-200 -470 0 -510 Q200 -470 200 -300 L200 0 Z" fill="#c9b893" {...line} />
        <path d="M-170 0 L-170 -290 Q-170 -440 0 -476 Q170 -440 170 -290 L170 0 Z" fill="#f4efdf" />
        {Array.from({ length: 9 }, (_, i) => (
          <circle key={i} cx={-160 + i * 40} cy={-330 - Math.sin((i / 8) * Math.PI) * 100} r="6" fill="#b98a5a" />
        ))}
        <path d="M-120 -40 L120 -40" stroke="#c9b893" strokeWidth="4" strokeDasharray="10 8" />
      </g>
      <g transform={`translate(${B(4150)} 120)`}>
        <rect x="-150" y="0" width="300" height="70" rx="12" fill="#8a5a30" {...line} />
        <text x="0" y="46" textAnchor="middle" className="chalk" fontSize="34" fill="#f7efe3">Prayer room</text>
        <text x="0" y="100" textAnchor="middle" className="chalk" fontSize="30" fill="#7a5a40">مُصَلّى</text>
      </g>
    </svg>
  )
})

/* ───────────────────────── main layer ───────────────────────── */
function Counter({ x, w, top = 640, wood = '#9a6438', front = '#b87c4a' }) {
  const h = 900 - top
  return (
    <g>
      <rect x={x} y={top} width={w} height={h} fill={front} {...line} />
      {/* tiled front panel with terracotta trim and a wooden kick board */}
      <rect x={x + 14} y={top + 30} width={w - 28} height={h - 52} fill="url(#zellige)" {...line} />
      <rect x={x + 14} y={top + 30} width={w - 28} height="10" fill="#c0643b" opacity="0.9" />
      <rect x={x + 14} y={top + h - 32} width={w - 28} height="10" fill="#c0643b" opacity="0.9" />
      <rect x={x} y={900 - 22} width={w} height="22" fill="#7a4a26" {...line} />
      <rect x={x - 22} y={top - 8} width={w + 44} height="34" rx="6" fill={wood} {...line} />
      <path d={`M${x - 10} ${top + 4} L${x + w + 10} ${top + 4}`} stroke="#c48c58" strokeWidth="3" strokeDasharray="22 14" opacity="0.6" />
    </g>
  )
}

function DuaBoardWorld({ x, y }) {
  const notes = useCafe((s) => s.notes)
  const colors = ['#fff6c9', '#f9e0cf', '#e4f0d6', '#fbe9ee', '#e6eef6']
  const wrap = (t) => {
    const words = t.split(' '), lines = []
    let cur = ''
    for (const w of words) { if ((cur + ' ' + w).trim().length > 16) { lines.push(cur.trim()); cur = w } else cur += ' ' + w }
    if (cur.trim()) lines.push(cur.trim())
    return lines.length > 3 ? [...lines.slice(0, 2), lines[2] + '…'] : lines
  }
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-250" y="-190" width="500" height="380" rx="12" fill="#8a5a30" {...line} />
      <rect x="-232" y="-172" width="464" height="344" rx="6" fill="#c9a27a" />
      {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={-220 + ((i * 97) % 440)} cy={-160 + ((i * 61) % 320)} r="2" fill="#a77f58" />)}
      <rect x="-120" y="-222" width="240" height="48" rx="8" fill="#f4ead9" {...line} />
      <text x="0" y="-190" textAnchor="middle" className="chalk-ink" fontSize="28" fill={INK}>Community du'a board</text>
      {notes.slice(0, 6).map((n, i) => {
        const nx = -150 + (i % 3) * 150, ny = -90 + Math.floor(i / 3) * 170
        return (
          <g key={n.id} transform={`translate(${nx} ${ny}) rotate(${((i * 37) % 11) - 5})`}>
            <rect x="-66" y="-62" width="132" height="132" fill={colors[i % colors.length]} stroke="rgba(43,24,14,0.25)" />
            <circle cx="0" cy="-56" r="7" fill={i % 2 ? '#b8452f' : '#3f6b5a'} {...line} strokeWidth="1.5" />
            {wrap(n.text).map((l, j) => <text key={j} x="0" y={-22 + j * 24} textAnchor="middle" className="chalk-ink" fontSize="21" fill={INK}>{l}</text>)}
            <text x="0" y="58" textAnchor="middle" className="chalk-ink" fontSize="17" fill="#7a5a40">— {n.name.slice(0, 16)}</text>
          </g>
        )
      })}
    </g>
  )
}

const MainLayer = memo(function MainLayer({ coffee, cookie }) {
  const W = WORLD.width + 400
  return (
    <svg className="layer-svg" width={W} height={WORLD.height} viewBox={`0 0 ${W} ${WORLD.height}`}>
      <defs>
        <radialGradient id="lampGlow"><stop offset="0%" stopColor="#ffd88f" stopOpacity="0.55" /><stop offset="100%" stopColor="#ffd88f" stopOpacity="0" /></radialGradient>
        {/* Persian-blue zellige, the same tiles as the storybook's chai counter */}
        <pattern id="zellige" width="56" height="56" patternUnits="userSpaceOnUse">
          <rect width="56" height="56" fill="#efe5d0" />
          <g transform="translate(28 28)">
            <rect x="-15" y="-15" width="30" height="30" fill="#2f5d95" />
            <rect x="-15" y="-15" width="30" height="30" fill="#2f5d95" transform="rotate(45)" />
            <circle r="7" fill="#efe5d0" />
            <circle r="3.2" fill="#c0643b" />
          </g>
          {[[0, 0], [56, 0], [0, 56], [56, 56]].map(([px, py], i) => (
            <path key={i} d={`M${px - 7} ${py} L${px} ${py - 7} L${px + 7} ${py} L${px} ${py + 7} Z`} fill="#c0643b" opacity="0.85" />
          ))}
          <rect width="56" height="56" fill="none" stroke="#c9b894" strokeWidth="1" />
        </pattern>
      </defs>
      {/* floor boards */}
      <rect x="-200" y="900" width={W + 400} height="200" fill="#8a5a30" />
      {Array.from({ length: 6 }, (_, i) => <line key={i} x1="-200" y1={900 + i * 20} x2={W + 200} y2={900 + i * 20} stroke="#6b4126" strokeWidth="2" />)}

      {/* ── bakery ── */}
      <HangingLamp x={560} len={150} />
      <HangingLamp x={1180} len={130} />
      <Her x={700} y={830} scale={1.5} pose="whisk" rightProp={<Whisk />} />
      <Him x={1060} y={845} scale={1.5} pose="tray" apron="#e7d3b3" apronStrap="#a8865e">
        <Tray x={110} y={262} cookies={[COOKIES[1].dough, cookie.dough, COOKIES[2].dough, COOKIES[4].dough]} />
      </Him>
      <Counter x={220} w={1260} />
      <Bowl x={690} y={636} w={150} />
      {/* cooling rack with cookies */}
      <g transform="translate(380 632)">
        <rect x="-110" y="-6" width="230" height="8" rx="3" fill="#9aa2a6" {...line} strokeWidth="1.6" />
        {COOKIES.slice(0, 6).map((c, i) => (
          <MiniCookie key={c.id} x={-82 + (i % 3) * 82} y={-22 - Math.floor(i / 3) * 6} r={26} dough={c.dough} chip={c.toppings[0].color} rot={i * 40} />
        ))}
      </g>
      <Jar x={1330} y={630} w={110} h={130} fill="#c98a4b" />
      {[0, 1, 2].map((i) => <MiniCookie key={i} x={1300 + i * 28} y={540 - i * 6} r={16} />)}
      <KraftBag x={1170} y={632} s={0.9} logo={LOGO_SMALL} />
      <KraftBag x={1225} y={632} s={0.75} logo={LOGO_SMALL} />
      <g transform="translate(900 632)">
        <ellipse cx="0" cy="0" rx="70" ry="14" fill="#f3ebdd" {...line} />
        <MiniCookie x={-22} y={-14} r={30} />
        <MiniCookie x={24} y={-20} r={28} dough="#5a3322" chip="#22120a" rot={60} />
        <Steam x={0} y={-40} h={70} />
      </g>

      {/* ── coffee bar ── */}
      <HangingLamp x={2550} len={150} />
      <HangingLamp x={3050} len={130} />
      <HangingLamp x={3500} len={150} />
      <Her x={2660} y={857} scale={1.5} pose="pour" apron="#4a2c1a" apronStrap="#2b180e" rightProp={<Pitcher />} />
      <Him x={3420} y={857} scale={1.5} pose="machine" apron="#4a2c1a" apronStrap="#2b180e" shirt="#2f4a3a" />
      <Counter x={2280} w={1440} wood="#5a3322" front="#7a4a2c" />
      {/* milk pour into cup */}
      <path d="M2852 548 Q2850 570 2848 592" stroke="#fbf5ea" strokeWidth="6" strokeLinecap="round" fill="none" className="pour-stream" />
      <Cup x={2848} y={636} w={70} coffee="#c79a6c" steam={false} />
      {/* espresso machine */}
      <g transform="translate(3170 636)">
        <rect x="-150" y="-210" width="300" height="210" rx="20" fill="#e9dcc4" {...line} />
        <rect x="-150" y="-226" width="300" height="24" rx="8" fill="#b87333" {...line} />
        <rect x="-136" y="-70" width="272" height="20" rx="6" fill="#b87333" {...line} />
        {[-70, 70].map((gx) => (
          <g key={gx}>
            <rect x={gx - 28} y="-120" width="56" height="30" rx="8" fill="#b87333" {...line} />
            <rect x={gx - 18} y="-92" width="36" height="16" rx="4" fill="#3a2a20" />
            <path d={`M${gx + 18} -84 L${gx + 70} -96`} stroke={INK} strokeWidth="9" strokeLinecap="round" />
            <path d={`M${gx} -76 L${gx} -36`} stroke="#5b2d12" strokeWidth="4" className="drip" />
            <Cup x={gx} y={-6} w={36} coffee="#3a1d0e" art={false} steam={false} />
          </g>
        ))}
        {[-40, 40].map((gx) => <g key={gx}><circle cx={gx} cy="-168" r="20" fill="#f7efe3" {...line} /><line x1={gx} y1="-168" x2={gx + 10} y2="-178" stroke={INK} strokeWidth="2.4" /></g>)}
        <text x="0" y="-130" textAnchor="middle" className="chalk-ink" fontSize="22" fill="#8a5a30">ChAhmed's</text>
        {[-90, -45, 0, 45, 90].map((cx) => (
          <path key={cx} d={`M${cx - 16} -226 L${cx + 16} -226 L${cx + 12} -256 L${cx - 12} -256 Z`} fill="#f3ebdd" {...line} />
        ))}
        <Steam x={-70} y={-40} h={50} />
      </g>
      {/* grinder */}
      <g transform="translate(3640 636)">
        <rect x="-40" y="-120" width="80" height="120" rx="10" fill="#3a2a20" {...line} />
        <path d="M-46 -120 L46 -120 L30 -210 L-30 -210 Z" fill="rgba(255,255,255,0.5)" {...line} />
        <path d="M-36 -128 L36 -128 L28 -170 L-28 -170 Z" fill="#4a2c1a" />
      </g>
      {/* featured drink on the bar (follows the coffee menu) */}
      <g transform="translate(2980 636)" key={coffee.id} className="pop-in">
        <Cup x={0} y={0} w={92} coffee={coffee.layers[coffee.layers.length - 1].c} art={!!coffee.art} steam={coffee.temp === 'hot'} />
        <rect x="-70" y="22" width="140" height="34" rx="6" fill="#f4ead9" {...line} strokeWidth="1.6" transform="rotate(-3)" />
        <text x="0" y="46" textAnchor="middle" className="chalk-ink" fontSize="22" fill={INK} transform="rotate(-3)">{coffee.name}</text>
      </g>
      {/* bean scoop */}
      <g transform="translate(2470 636)">
        <ellipse cx="0" cy="-10" rx="60" ry="16" fill="#3a1d0e" {...line} />
        {Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx={-44 + (i % 7) * 15} cy={-18 - Math.floor(i / 7) * 8} rx="6" ry="4" fill="#5a3322" stroke="#2b180e" strokeWidth="1" />)}
      </g>

      {/* ── prayer room ── */}
      <g transform="translate(4300 900)">
        {/* shoe shelf */}
        <rect x="-90" y="-120" width="180" height="120" rx="6" fill="#a87650" {...line} />
        <line x1="-90" y1="-60" x2="90" y2="-60" stroke={INK} strokeWidth="2.4" />
        {[-50, 10].map((sx) => <ellipse key={sx} cx={sx} cy="-72" rx="22" ry="8" fill="#4a2c1a" />)}
        {[-30, 40].map((sx) => <ellipse key={sx} cx={sx} cy="-12" rx="22" ry="8" fill="#7a3e2c" />)}
      </g>
      <DuaBoardWorld x={5000} y={390} />
      <HangingLamp x={4620} len={110} />
    </svg>
  )
})

/* ───────────────────────── foreground ───────────────────────── */
const FrontLayer = memo(function FrontLayer() {
  const W = F(WORLD.width) + 400
  return (
    <svg className="layer-svg" width={W} height={WORLD.height} viewBox={`0 0 ${W} ${WORLD.height}`}>
      <Plant x={F(1850)} y={1000} s={1.5} />
      <Plant x={F(2150)} y={1000} s={1.1} />
      {/* coffee sacks */}
      {[F(3820), F(3920)].map((sx, i) => (
        <g key={i} transform={`translate(${sx} 1000)`}>
          <path d="M-70 0 Q-90 -120 -50 -170 L50 -170 Q90 -120 70 0 Z" fill="#c4a57a" {...line} />
          <path d="M-50 -170 Q0 -190 50 -170" stroke={INK} strokeWidth="2.4" fill="none" />
          <text x="0" y="-80" textAnchor="middle" className="chalk-ink" fontSize="26" fill="#6b4126">BEANS</text>
        </g>
      ))}
      {/* prayer rugs */}
      {[F(4560), F(4760)].map((rx, i) => (
        <g key={i} transform={`translate(${rx} 980)`}>
          <path d="M-80 0 L80 0 L60 -60 L-60 -60 Z" fill={i ? '#3f6b5a' : '#8a2f26'} {...line} />
          <path d="M-60 -10 L60 -10 L46 -50 L-46 -50 Z" fill="none" stroke="#e9c98f" strokeWidth="3" />
          <path d="M-14 -50 Q0 -62 14 -50" stroke="#e9c98f" strokeWidth="3" fill="none" />
        </g>
      ))}
    </svg>
  )
})

/* ───────────────────────── the world ───────────────────────── */
export default function World() {
  const back = useRef(), main = useRef(), front = useRef()
  const coffeeId = useCafe((s) => s.coffeeId)
  const reduced = useCafe((s) => s.reducedMotion)
  const cookieId = useCafe((s) => s.cookieId)
  const coffee = COFFEES.find((c) => c.id === coffeeId) || COFFEES[0]
  const cookie = COOKIES.find((c) => c.id === cookieId) || COOKIES[0]

  useEffect(() => {
    let id, last = ''
    const cam = { x: 0, y: 0, s: 1, fx: 0.5, fy: 0.5 }
    const tick = () => {
      const W = window.innerWidth, H = window.innerHeight
      const portrait = W / H < 0.85
      sampleCamera(scroll.chapter, portrait, cam)
      const S = (H / WORLD.height) * cam.s
      const key = `${cam.x.toFixed(1)}|${cam.s.toFixed(4)}|${W}|${H}`
      if (key !== last) {
        last = key
        const set = (el, d) => {
          if (!el) return
          const tx = W * cam.fx - cam.x * d * S
          const ty = H * cam.fy - cam.y * S
          el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${S.toFixed(4)})`
        }
        set(back.current, WORLD.backDepth)
        set(main.current, 1)
        set(front.current, WORLD.frontDepth)
      }
      id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    requestAnimationFrame(() => requestAnimationFrame(() => useCafe.getState().setReady(true)))
    return () => cancelAnimationFrame(id)
  }, [])

  return (
    <div className="world" aria-hidden="true">
      <SketchFilters still={reduced} />
      <div className="layer" ref={back}><BackWall /></div>
      <div className="layer" ref={main}><MainLayer coffee={coffee} cookie={cookie} /></div>
      <div className="layer" ref={front}><FrontLayer /></div>
      <div className="world-vignette" />
    </div>
  )
}
