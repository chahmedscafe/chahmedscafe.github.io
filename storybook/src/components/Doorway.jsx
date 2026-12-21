import { ink, inkThin, BLUE, TERRA, GOLD, Lantern, Vine, Rosette, INK } from './Ornaments'

// The illustrated café doorway: Persian-blue tiles, terracotta border, vines,
// lanterns and a warm glow from inside. viewBox 0 0 400 540.
export default function Doorway({ open = false }) {
  const arch = 'M118 520 V262 Q118 178 200 146 Q282 178 282 262 V520 Z'
  return (
    <svg className="doorway-svg" viewBox="0 0 400 540" role="img" aria-label="An illustrated café doorway with blue tiles and lanterns">
      <g filter="url(#ink)">
        {/* step + wall */}
        <rect x="20" y="40" width="360" height="490" fill="#efdcbc" opacity="0.6" />
        {/* terracotta border */}
        <path d="M54 530 V236 Q54 98 200 52 Q346 98 346 236 V530 Z" fill={TERRA} {...ink} />
        {/* tile frame */}
        <path d="M70 530 V240 Q70 114 200 72 Q330 114 330 240 V530 Z" fill="url(#tiles)" {...ink} />
        {/* floral spandrels */}
        {[[96, 160], [304, 160]].map(([x, y], i) => <Rosette key={i} x={x} y={y} r={12} />)}
        <path d="M96 520 V250 Q96 150 200 112 Q304 150 304 250 V520" fill="none" stroke={TERRA} strokeWidth="7" opacity="0.9" />
        {/* inside: warm café glimpsed through the door */}
        <path d={arch} fill="#f7d58e" />
        <g clipPath="url(#archClip)">
          <rect x="110" y="140" width="180" height="400" fill="#f6cd7c" />
          <circle cx="200" cy="300" r="140" fill="#fff3c9" opacity="0.7" />
          <rect x="110" y="410" width="180" height="120" fill="#b27a45" />
          <rect x="110" y="404" width="180" height="10" fill="#7a4a26" />
          <g opacity="0.55">
            <path d="M136 404 q8 -30 26 -30 q18 0 22 30 z" fill="#7c2f24" />
            <circle cx="160" cy="362" r="12" fill="#e9b98f" />
            <path d="M222 404 q8 -34 28 -34 q20 0 22 34 z" fill="#24324f" />
            <circle cx="248" cy="358" r="12" fill="#c98f6a" />
          </g>
          <g className="door-leaf" style={{ transformOrigin: '118px 330px' }}>
            <path d={arch} fill="#7a4a26" {...ink} />
            <path d="M134 512 V270 Q134 196 200 168 Q266 196 266 270 V512 Z" {...inkThin} fill="#8f5a2e" />
            {[0, 1, 2, 3].map((i) => <path key={i} d={`M140 ${300 + i * 52} h120`} {...inkThin} opacity="0.6" />)}
            <Rosette x={200} y={236} r={14} fill={GOLD} center={BLUE} />
            <circle cx="250" cy="380" r="7" fill={GOLD} {...ink} strokeWidth="1.6" />
          </g>
        </g>
        <defs><clipPath id="archClip"><path d={arch} /></clipPath></defs>
        <path d={arch} fill="none" {...ink} strokeWidth="3" />
        {/* step */}
        <path d="M40 520 H360 L370 538 H30 Z" fill="#c9a27a" {...ink} />
        {/* vines */}
        <Vine d="M64 530 C40 460 78 400 56 330 C40 270 70 220 92 170" leaves={[[52, 480, -30], [66, 420, 20], [48, 360, -40], [58, 300, 30], [72, 236, -20], [86, 190, 40]]} />
        <Vine d="M336 530 C362 470 322 410 346 340 C362 280 330 226 306 170" leaves={[[340, 470, 200], [330, 410, 160], [350, 350, 210], [342, 290, 150], [326, 230, 200]]} />
        {[[60, 450], [342, 380], [70, 270], [318, 214]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} rx="4" ry="7" transform={`rotate(${a}) translate(0 -6)`} fill="#e7a0a0" stroke={INK} strokeWidth="0.8" />)}<circle r="2.6" fill={GOLD} /></g>
        ))}
      </g>
      <Lantern x={34} y={36} len={74} s={0.8} />
      <Lantern x={366} y={36} len={74} s={0.8} className="lantern-b" />
    </svg>
  )
}
