// Hand-drawn props for the 2D café. Flat fills, soft outlines, no gloss.
export const INK = '#2b180e'
const line = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: 'round', strokeLinecap: 'round' }

export function MiniCookie({ x, y, r = 18, dough = '#c98a4b', chip = '#3a1d0e', rot = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <ellipse cx="0" cy={r * 0.18} rx={r} ry={r * 0.86} fill="#8a5426" />
      <ellipse cx="0" cy="0" rx={r} ry={r * 0.86} fill={dough} />
      <path d={`M${-r * 0.5} ${-r * 0.2} q${r * 0.3} ${r * 0.2} ${r * 0.6} 0`} stroke="#9a5f2c" strokeWidth="1.5" fill="none" opacity="0.6" />
      {[[-0.4, -0.3], [0.35, -0.35], [0.1, 0.25], [-0.3, 0.35], [0.5, 0.2]].map(([a, b], i) => (
        <ellipse key={i} cx={a * r} cy={b * r} rx={r * 0.13} ry={r * 0.11} fill={chip} />
      ))}
    </g>
  )
}

export function Whisk() {
  return (
    <g transform="translate(158 296) rotate(-90)">
      <rect x="-4" y="-10" width="8" height="40" rx="4" fill="#8a5a30" stroke={INK} strokeWidth="1.6" />
      {[0, 1, 2].map((i) => (
        <ellipse key={i} cx="0" cy="58" rx={6 + i * 4} ry="26" fill="none" stroke="#9aa2a6" strokeWidth="2.4" />
      ))}
    </g>
  )
}

export function Bowl({ x, y, w = 130 }) {
  return (
    <g transform={`translate(${x} ${y - w * 0.5})`}>
      <path d={`M${-w / 2} 0 Q${-w / 2 + 6} ${w * 0.5} 0 ${w * 0.52} Q${w / 2 - 6} ${w * 0.5} ${w / 2} 0 Z`} fill="#e8dcc8" {...line} />
      <ellipse cx="0" cy="0" rx={w / 2} ry={w * 0.12} fill="#d8b37c" {...line} />
      <path d={`M${-w * 0.25} -2 q${w * 0.1} -16 ${w * 0.24} -6 q${w * 0.12} -10 ${w * 0.2} 4`} fill="#e3c08b" stroke="#b88c55" strokeWidth="2" />
      <path d={`M${-w / 2 + 8} ${w * 0.18} Q0 ${w * 0.26} ${w / 2 - 8} ${w * 0.18}`} stroke="#b9a68a" strokeWidth="3" strokeDasharray="6 5" fill="none" />
    </g>
  )
}

export function Tray({ x, y, cookies = ['#c98a4b', '#5a3322', '#9e2b2b', '#c27a3e', '#d9b877'] }) {
  return (
    <g transform={`translate(${x} ${y})`}><g className="tray-bob">
      <path d="M-95 0 L95 0 L84 16 L-84 16 Z" fill="#a9b0b3" {...line} />
      {cookies.map((c, i) => (
        <MiniCookie key={i} x={-64 + i * 32} y={-10 - (i % 2) * 6} r={17} dough={c} chip={c === '#9e2b2b' || c === '#5a3322' ? '#f4ead9' : '#3a1d0e'} rot={i * 30} />
      ))}
    </g></g>
  )
}

export function Pitcher() {
  return (
    <g transform="translate(166 300) rotate(85)">
      <g className="tilt" style={{ transformOrigin: '0px 10px' }}>
        <path d="M-18 -8 L18 -8 L22 40 L-22 40 Z" fill="#c9cdd0" {...line} />
        <path d="M18 -8 L30 -16 L22 0" fill="#c9cdd0" {...line} />
        <path d="M-20 4 Q-34 14 -21 28" stroke={INK} strokeWidth="5" fill="none" />
      </g>
    </g>
  )
}

export function Cup({ x, y, w = 56, color = '#f3ebdd', coffee = '#6b3d22', art = true, steam = true }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="2" rx={w * 0.75} ry={w * 0.14} fill="#e9dfd0" {...line} />
      <path d={`M${-w / 2} ${-w * 0.7} L${w / 2} ${-w * 0.7} Q${w * 0.46} 0 0 0 Q${-w * 0.46} 0 ${-w / 2} ${-w * 0.7} Z`} fill={color} {...line} />
      <path d={`M${w / 2 - 2} ${-w * 0.55} q${w * 0.32} 0 ${w * 0.12} ${w * 0.32}`} stroke={INK} strokeWidth="2.2" fill="none" />
      <ellipse cx="0" cy={-w * 0.7} rx={w / 2} ry={w * 0.12} fill={coffee} {...line} />
      {art && <path d={`M0 ${-w * 0.64} c-8 -6 -8 -12 0 -9 c8 -3 8 3 0 9`} fill="#f4e8d4" />}
      {steam && <Steam x={0} y={-w * 0.82} h={w} />}
    </g>
  )
}

export function Steam({ x, y, h = 60 }) {
  return (
    <g transform={`translate(${x} ${y})`} className="steam2d" stroke="#fff8ee" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.8">
      <path d={`M-8 0 c-8 ${-h * 0.25} 8 ${-h * 0.4} 0 ${-h * 0.7}`} />
      <path d={`M8 -4 c-8 ${-h * 0.25} 8 ${-h * 0.4} 0 ${-h * 0.7}`} />
    </g>
  )
}

export function Jar({ x, y, w = 70, h = 90, fill = '#d6aa6e', label = true }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y={-h} width={w} height={h} rx="10" fill="rgba(255,255,255,0.35)" {...line} />
      <rect x={-w / 2 + 5} y={-h * 0.62} width={w - 10} height={h * 0.58} rx="6" fill={fill} />
      <rect x={-w / 2 - 3} y={-h - 12} width={w + 6} height="14" rx="4" fill="#8a5a30" {...line} />
      {label && <rect x={-w * 0.28} y={-h * 0.52} width={w * 0.56} height={h * 0.26} rx="3" fill="#f4ead9" stroke="#b08a5e" strokeDasharray="3 2" />}
    </g>
  )
}

export function KraftBag({ x, y, s = 1, logo }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-34 0 L34 0 L30 -96 L-30 -96 Z" fill="#b98a5a" {...line} />
      <path d="M-30 -96 L30 -96 L26 -116 L-26 -116 Z" fill="#a67a4d" {...line} />
      <path d="M-26 -104 L26 -104" stroke="#7a5532" strokeWidth="1.5" strokeDasharray="3 3" />
      {logo && <image href={logo} x="-15" y="-102" width="30" height="30" />}
    </g>
  )
}

export function Plant({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}><g className="plant-sway">
      <path d="M-44 0 L44 0 L36 -70 L-36 -70 Z" fill="#c97b4a" {...line} />
      <path d="M-40 -58 L40 -58" stroke="#a65f34" strokeWidth="3" />
      {[[-30, -150, -20], [0, -190, 0], [30, -150, 20], [-50, -110, -40], [50, -110, 40], [-14, -130, -8], [16, -134, 8]].map(([lx, ly, r], i) => (
        <path key={i} d={`M0 -70 Q${lx * 0.4} ${(ly - 70) / 2} ${lx} ${ly}`} stroke="#5d7a3a" strokeWidth="4" fill="none" />
      ))}
      {[[-30, -150, -20], [0, -190, 0], [30, -150, 20], [-50, -110, -40], [50, -110, 40], [-14, -130, -8], [16, -134, 8]].map(([lx, ly, r], i) => (
        <ellipse key={'l' + i} cx={lx} cy={ly} rx="15" ry="28" transform={`rotate(${r} ${lx} ${ly})`} fill={i % 2 ? '#6f8f45' : '#5d7a3a'} {...line} />
      ))}
    </g></g>
  )
}

export function HangingLamp({ x, y = 0, len = 170, glow = true }) {
  return (
    <g transform={`translate(${x} ${y})`}><g className="lamp-swing">
      <line x1="0" y1="0" x2="0" y2={len} stroke={INK} strokeWidth="2" />
      {glow && <circle cx="0" cy={len + 34} r="90" fill="url(#lampGlow)" />}
      <path d={`M-40 ${len + 30} Q0 ${len - 12} 40 ${len + 30} Z`} fill="#4a2c1a" {...line} />
      <circle cx="0" cy={len + 34} r="10" fill="#ffe3a8" />
    </g></g>
  )
}
