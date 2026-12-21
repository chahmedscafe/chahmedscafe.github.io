import { useId, useMemo } from 'react'
import { seeded } from '../../utils/seeded'

// A sculpted, lit cookie drawn in SVG: thick baked side, domed top,
// cracks and toppings that catch the light. Used in the carousel + bag.
export default function CookieArt({ cookie, size = 160, className = '' }) {
  const id = useId().replace(/:/g, '')
  const { chips, cracks, edge } = useMemo(() => {
    const rnd = seeded(cookie.id)
    const edge = Array.from({ length: 40 }, (_, i) => {
      const a = (i / 40) * Math.PI * 2
      const r = 78 + (rnd() - 0.5) * 6
      return [100 + Math.cos(a) * r, 92 + Math.sin(a) * r * 0.92]
    })
    const chips = []
    cookie.toppings.forEach((t) => {
      for (let i = 0; i < t.count; i++) {
        const r = Math.sqrt(rnd()) * 56, a = rnd() * Math.PI * 2
        const s = (5 + rnd() * 4) * t.size
        const pts = Array.from({ length: 6 }, (_, k) => {
          const ang = (k / 6) * Math.PI * 2 + rnd() * 0.5, rr = s * (0.7 + rnd() * 0.5)
          return `${(Math.cos(ang) * rr).toFixed(1)},${(Math.sin(ang) * rr * 0.8).toFixed(1)}`
        }).join(' ')
        chips.push({ x: 100 + Math.cos(a) * r, y: 92 + Math.sin(a) * r * 0.9, s, pts, color: t.color, square: t.square, rot: rnd() * 90 })
      }
    })
    const cracks = Array.from({ length: 7 }, () => {
      let a = rnd() * Math.PI * 2, d = 12 + rnd() * 40
      let x = 100 + Math.cos(a) * d, y = 92 + Math.sin(a) * d
      let path = `M${x.toFixed(1)} ${y.toFixed(1)}`
      for (let s = 0; s < 4; s++) { a += (rnd() - 0.5) * 1.3; x += Math.cos(a) * 8; y += Math.sin(a) * 8; path += ` L${x.toFixed(1)} ${y.toFixed(1)}` }
      return path
    })
    return { chips, cracks, edge }
  }, [cookie])
  const edgePath = 'M' + edge.map((p) => p.map((n) => n.toFixed(1)).join(' ')).join(' L') + ' Z'
  const sidePath = 'M' + edge.map(([x, y]) => `${x.toFixed(1)} ${(y + 12).toFixed(1)}`).join(' L') + ' Z'

  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`top${id}`} cx="42%" cy="36%" r="68%">
          <stop offset="0%" stopColor={cookie.dough} stopOpacity="1" />
          <stop offset="55%" stopColor={cookie.dough} />
          <stop offset="88%" stopColor={cookie.rim} />
          <stop offset="100%" stopColor={cookie.crack} />
        </radialGradient>
        <radialGradient id={`hl${id}`} cx="38%" cy="30%" r="45%">
          <stop offset="0%" stopColor="#fff6e6" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#fff6e6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`sh${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2b180e" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#2b180e" stopOpacity="0" />
        </radialGradient>
        <filter id={`tx${id}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" />
          <feColorMatrix values="0 0 0 0 0.2  0 0 0 0 0.1  0 0 0 0 0.03  0 0 0 0.55 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
        <clipPath id={`cl${id}`}><path d={edgePath} /></clipPath>
      </defs>
      <ellipse cx="104" cy="184" rx="80" ry="12" fill={`url(#sh${id})`} />
      <path d={sidePath} fill={cookie.crack} />
      <path d={edgePath} fill={`url(#top${id})`} />
      <g clipPath={`url(#cl${id})`}>
        <rect width="200" height="200" filter={`url(#tx${id})`} opacity="0.6" />
        {cracks.map((d, i) => <path key={i} d={d} stroke={cookie.crack} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.65" />)}
        {chips.map((c, i) =>
          c.square ? (
            <g key={i} transform={`translate(${c.x} ${c.y}) rotate(${c.rot})`}>
              <rect x={-c.s} y={-c.s * 0.7} width={c.s * 2} height={c.s * 1.4} rx="2" fill={c.color} />
              <rect x={-c.s} y={-c.s * 0.7} width={c.s * 2} height={c.s * 0.45} rx="2" fill="#fff" opacity="0.18" />
            </g>
          ) : (
            <g key={i} transform={`translate(${c.x} ${c.y}) rotate(${c.rot})`}>
              <polygon points={c.pts} fill="#000" opacity="0.18" transform="translate(0.8 1.4)" />
              <polygon points={c.pts} fill={c.color} strokeLinejoin="round" stroke={c.color} strokeWidth="1.5" />
              <polygon points={c.pts} fill="#fff" opacity="0.1" transform={`scale(0.45) translate(${-c.s * 0.5} ${-c.s * 0.5})`} />
            </g>
          ),
        )}
        <path d={edgePath} fill={`url(#hl${id})`} />
      </g>
    </svg>
  )
}
