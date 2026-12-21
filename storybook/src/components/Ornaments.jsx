// Shared drawing materials: wobbly ink, watercolour edges, tiles, wood and paper.
// Rendered once; everything else refers to them by id.
export const INK = '#3a2418'
export const BLUE = '#2f5d95'
export const BLUE_FADED = '#6b8fb8'
export const TERRA = '#c0643b'
export const GOLD = '#c9973f'
export const SAGE = '#7f8f62'
export const CREAM = '#f3e6cc'

export const ink = { stroke: INK, strokeWidth: 2.4, strokeLinejoin: 'round', strokeLinecap: 'round' }
export const inkThin = { stroke: INK, strokeWidth: 1.4, strokeLinejoin: 'round', strokeLinecap: 'round', fill: 'none' }

export function Materials() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        {/* slightly uneven ink lines */}
        <filter id="ink" x="-3%" y="-3%" width="106%" height="106%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="2.6" />
        </filter>
        {/* watercolour: soft bleeding edges + pigment blotches */}
        <filter id="paint" x="-4%" y="-4%" width="108%" height="108%">
          <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="3" seed="9" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="5" result="d" />
          <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="3" result="g" />
          <feColorMatrix in="g" type="matrix" values="0 0 0 0 0.25  0 0 0 0 0.15  0 0 0 0 0.08  0 0 0 0.22 -0.06" result="blot" />
          <feComposite in="blot" in2="d" operator="in" result="b2" />
          <feMerge><feMergeNode in="d" /><feMergeNode in="b2" /></feMerge>
        </filter>
        {/* Persian-blue eight-point star tiles */}
        <pattern id="tiles" width="56" height="56" patternUnits="userSpaceOnUse">
          <rect width="56" height="56" fill="#efe5d0" />
          <g transform="translate(28 28)">
            <rect x="-15" y="-15" width="30" height="30" fill={BLUE} />
            <rect x="-15" y="-15" width="30" height="30" fill={BLUE} transform="rotate(45)" />
            <circle r="7" fill="#efe5d0" />
            <circle r="3.2" fill={TERRA} />
          </g>
          {[[0, 0], [56, 0], [0, 56], [56, 56]].map(([x, y], i) => (
            <path key={i} d={`M${x - 7} ${y} L${x} ${y - 7} L${x + 7} ${y} L${x} ${y + 7} Z`} fill={TERRA} opacity="0.85" />
          ))}
          <rect width="56" height="56" fill="none" stroke="#c9b894" strokeWidth="1" />
        </pattern>
        <pattern id="tilesFaded" width="56" height="56" patternUnits="userSpaceOnUse">
          <rect width="56" height="56" fill="#ece2cc" />
          <g transform="translate(28 28)" opacity="0.75">
            <rect x="-14" y="-14" width="28" height="28" fill={BLUE_FADED} />
            <rect x="-14" y="-14" width="28" height="28" fill={BLUE_FADED} transform="rotate(45)" />
            <circle r="6.5" fill="#ece2cc" />
          </g>
          <rect width="56" height="56" fill="none" stroke="#cdbd9a" strokeWidth="1" />
        </pattern>
        {/* small girih lattice for page borders */}
        <pattern id="girih" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M12 0 L24 12 L12 24 L0 12 Z" fill="none" stroke={TERRA} strokeWidth="1.2" opacity="0.55" />
          <circle cx="12" cy="12" r="2.2" fill={BLUE} opacity="0.55" />
        </pattern>
        <pattern id="planks" width="140" height="44" patternUnits="userSpaceOnUse">
          <rect width="140" height="44" fill="#a8703f" />
          <rect y="22" width="140" height="22" fill="#9c6537" />
          <path d="M0 22 H140 M70 0 V22 M30 22 V44 M110 22 V44" stroke="#6e4322" strokeWidth="1.6" />
          <path d="M8 10 q20 -4 40 0 M80 32 q18 3 36 0" stroke="#8a582f" strokeWidth="1.2" fill="none" />
        </pattern>
        <pattern id="woodgrain" width="120" height="18" patternUnits="userSpaceOnUse">
          <rect width="120" height="18" fill="#b27a45" />
          <path d="M0 6 q30 -3 60 0 t60 0 M0 13 q30 3 60 0 t60 0" stroke="#8f5a2e" strokeWidth="1.1" fill="none" opacity="0.7" />
        </pattern>
        <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
          <line x1="0" y1="0" x2="0" y2="7" stroke={INK} strokeWidth="1.1" opacity="0.25" />
        </pattern>
        <radialGradient id="lampglow">
          <stop offset="0" stopColor="#ffd98a" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  )
}

// A little hanging lantern in the Moroccan style
export function Lantern({ x, y, len = 90, s = 1, className = '' }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={`lantern ${className}`} style={{ transformOrigin: '0px 0px' }}>
        <line x1="0" y1="0" x2="0" y2={len} {...inkThin} strokeWidth="1.6" />
        <g transform={`translate(0 ${len}) scale(${s})`}>
          <circle cx="0" cy="34" r="60" fill="url(#lampglow)" className="lantern-glow" />
          <path d="M-8 0 h16 l4 8 h-24 z" fill={GOLD} {...ink} strokeWidth="1.8" />
          <path d="M-16 8 h32 l6 26 l-6 26 h-32 l-6 -26 z" fill="#f6c46a" {...ink} strokeWidth="1.8" />
          <path d="M-16 8 l-6 26 l6 26 M16 8 l6 26 l-6 26 M0 8 v52 M-22 34 h44" {...inkThin} />
          <path d="M-10 60 h20 l-4 8 h-12 z" fill={GOLD} {...ink} strokeWidth="1.8" />
          <path d="M0 68 v10" {...inkThin} />
        </g>
      </g>
    </g>
  )
}

// Hand-drawn vine with little leaves along a path
export function Vine({ d, leaves = [], color = SAGE }) {
  return (
    <g>
      <path d={d} fill="none" stroke="#5d6b45" strokeWidth="2.2" strokeLinecap="round" />
      {leaves.map(([x, y, r], i) => (
        <path key={i} transform={`translate(${x} ${y}) rotate(${r})`} d="M0 0 q8 -10 18 0 q-10 10 -18 0 z" fill={color} stroke="#4b5636" strokeWidth="1.2" />
      ))}
    </g>
  )
}

// Eight-point star rosette
export function Rosette({ x, y, r = 14, fill = BLUE, center = TERRA }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-r * 0.7} y={-r * 0.7} width={r * 1.4} height={r * 1.4} fill={fill} {...ink} strokeWidth="1.4" />
      <rect x={-r * 0.7} y={-r * 0.7} width={r * 1.4} height={r * 1.4} fill={fill} {...ink} strokeWidth="1.4" transform="rotate(45)" />
      <circle r={r * 0.3} fill={center} {...ink} strokeWidth="1.2" />
    </g>
  )
}
