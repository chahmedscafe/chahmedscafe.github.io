import { useId } from 'react'
import { motion } from 'framer-motion'

// Vessel geometry (viewBox 200×240): x0/x1 at the rim, bx0/bx1 at the base.
const VESSELS = {
  demitasse: { top: 128, bottom: 186, x0: 66, x1: 134, bx0: 78, bx1: 122, glass: false, saucer: true, handle: true },
  cup: { top: 100, bottom: 186, x0: 46, x1: 154, bx0: 70, bx1: 130, glass: false, saucer: true, handle: true },
  mug: { top: 80, bottom: 192, x0: 56, x1: 144, bx0: 60, bx1: 140, glass: false, saucer: false, handle: true },
  glass: { top: 66, bottom: 196, x0: 58, x1: 142, bx0: 66, bx1: 134, glass: true, saucer: false, handle: false },
  tall: { top: 30, bottom: 200, x0: 64, x1: 136, bx0: 70, bx1: 130, glass: true, saucer: false, handle: false },
}

export default function CoffeeArt({ coffee, size = 220, animate = true, className = '' }) {
  const id = useId().replace(/:/g, '')
  const v = VESSELS[coffee.cup]
  const H = v.bottom - v.top
  const fillTop = v.top + H * (v.glass ? 0.08 : 0.1)
  const fillH = v.bottom - fillTop - 4
  const inner = `M${v.x0 + 3} ${v.top} L${v.x1 - 3} ${v.top} L${v.bx1 - 3} ${v.bottom - 4} Q100 ${v.bottom + 2} ${v.bx0 + 3} ${v.bottom - 4} Z`
  const outer = `M${v.x0} ${v.top} L${v.x1} ${v.top} L${v.bx1} ${v.bottom} Q100 ${v.bottom + 6} ${v.bx0} ${v.bottom} Z`
  // width of the liquid surface at the fill line
  const k = (fillTop - v.top) / H
  const sx0 = v.x0 + (v.bx0 - v.x0) * k + 4, sx1 = v.x1 + (v.bx1 - v.x1) * k - 4
  const surfaceRx = (sx1 - sx0) / 2
  let acc = 0
  const layers = [...coffee.layers].map((l) => {
    const h = l.h * fillH
    const y = v.bottom - acc - h
    acc += h
    return { ...l, y, h }
  })
  const topColor = coffee.layers[coffee.layers.length - 1].c
  const pour = (i) => (animate ? { initial: { scaleY: 0 }, animate: { scaleY: 1 }, transition: { duration: 0.7, delay: 0.15 + i * 0.28, ease: [0.22, 1, 0.36, 1] } } : {})

  return (
    <svg viewBox="0 0 200 240" width={size} height={size * 1.2} className={className} aria-hidden="true">
      <defs>
        <clipPath id={`in${id}`}><path d={inner} /></clipPath>
        <linearGradient id={`gl${id}`} x1="0" x2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.5" />
          <stop offset="18%" stopColor="#fff" stopOpacity="0.08" />
          <stop offset="80%" stopColor="#fff" stopOpacity="0.04" />
          <stop offset="92%" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id={`cer${id}`} x1="0" x2="1">
          <stop offset="0%" stopColor="#e9dfd0" />
          <stop offset="30%" stopColor="#fffaf2" />
          <stop offset="75%" stopColor="#f3ebdf" />
          <stop offset="100%" stopColor="#d9cbb7" />
        </linearGradient>
        <radialGradient id={`sh${id}`}><stop offset="0%" stopColor="#2b180e" stopOpacity="0.3" /><stop offset="100%" stopColor="#2b180e" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="100" cy={v.bottom + 16} rx="86" ry="12" fill={`url(#sh${id})`} />
      {v.saucer && (
        <g>
          <ellipse cx="100" cy={v.bottom + 4} rx="80" ry="14" fill="#e6dccd" />
          <ellipse cx="100" cy={v.bottom + 1} rx="78" ry="12" fill={`url(#cer${id})`} />
        </g>
      )}
      {v.handle && (
        <path d={`M${v.x1 - 6} ${v.top + H * 0.22} C ${v.x1 + 34} ${v.top + H * 0.15}, ${v.x1 + 30} ${v.top + H * 0.75}, ${v.bx1 - 2} ${v.top + H * 0.78}`}
          stroke={`url(#cer${id})`} strokeWidth="11" fill="none" strokeLinecap="round" />
      )}
      {/* back of glass */}
      {v.glass && <path d={outer} fill="#ffffff" opacity="0.18" />}
      {!v.glass && <path d={outer} fill={`url(#cer${id})`} />}
      <g clipPath={`url(#in${id})`}>
        {!v.glass && <rect x="0" y="0" width="200" height="240" fill="#3a2416" opacity="0.9" />}
        {layers.map((l, i) => (
          <motion.rect key={`${coffee.id}-${i}`} x="0" y={l.y - 1} width="200" height={l.h + 2} fill={l.c}
            style={{ transformOrigin: `100px ${v.bottom}px`, transformBox: 'view-box' }} {...pour(i)} />
        ))}
        {/* soft blending between layers */}
        {layers.slice(1).map((l, i) => (
          <rect key={`b${i}`} x="0" y={l.y + l.h - 6} width="200" height="12" fill={l.c} opacity="0.35" style={{ filter: 'blur(3px)' }} />
        ))}
        {coffee.temp === 'iced' && [0, 1, 2, 3].map((i) => (
          <motion.rect key={`ice${i}`} x={78 + (i % 2) * 22} y={fillTop + 10 + i * 26} width="24" height="22" rx="4" fill="#ffffff" opacity="0.35"
            stroke="#fff" strokeOpacity="0.6" animate={animate ? { y: [fillTop + 10 + i * 26, fillTop + 14 + i * 26, fillTop + 10 + i * 26] } : {}}
            transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut' }} transform={`rotate(${i * 17 - 20} ${88 + (i % 2) * 22} ${fillTop + 20 + i * 26})`} />
        ))}
      </g>
      {/* liquid surface + latte art (seen slightly from above) */}
      {!v.glass || coffee.art ? (
        <motion.g initial={animate ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ delay: 0.15 + coffee.layers.length * 0.28, duration: 0.6 }}>
          <ellipse cx="100" cy={fillTop} rx={surfaceRx} ry={surfaceRx * 0.22} fill={topColor} />
          <ellipse cx="100" cy={fillTop} rx={surfaceRx} ry={surfaceRx * 0.22} fill="none" stroke="#000" strokeOpacity="0.08" />
          <LatteArt art={coffee.art} cx={100} cy={fillTop} rx={surfaceRx} under={coffee.layers[0].c} />
        </motion.g>
      ) : null}
      {/* rim + glass highlights */}
      {v.glass ? (
        <>
          <path d={outer} fill={`url(#gl${id})`} />
          <path d={outer} fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="1.5" />
          <ellipse cx="100" cy={v.top} rx={(v.x1 - v.x0) / 2} ry={(v.x1 - v.x0) * 0.1} fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="1.6" />
        </>
      ) : (
        <ellipse cx="100" cy={v.top} rx={(v.x1 - v.x0) / 2} ry={(v.x1 - v.x0) * 0.11} fill="none" stroke="#fffaf2" strokeWidth="3" />
      )}
      {coffee.art === 'caramel' && (
        <path d={`M${v.x0 + 12} ${fillTop - 2} q 10 6 20 0 t 20 0 t 20 0 t 20 0`} stroke="#b8691e" strokeWidth="2.5" fill="none" />
      )}
      {coffee.temp === 'hot' && (
        <g className="steam" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.7">
          <path d={`M85 ${v.top - 12} c -10 -14 10 -22 0 -40`} />
          <path d={`M100 ${v.top - 8} c -10 -14 10 -22 0 -46`} />
          <path d={`M115 ${v.top - 12} c -10 -14 10 -22 0 -40`} />
        </g>
      )}
    </svg>
  )
}

function LatteArt({ art, cx, cy, rx, under }) {
  if (!art || art === 'caramel') return null
  const ink = under
  if (art === 'heart') {
    return (
      <g transform={`translate(${cx} ${cy}) scale(1 0.22)`}>
        <path d={`M0 ${rx * 0.5} C ${-rx * 0.9} ${-rx * 0.05}, ${-rx * 0.35} ${-rx * 0.7}, 0 ${-rx * 0.25} C ${rx * 0.35} ${-rx * 0.7}, ${rx * 0.9} ${-rx * 0.05}, 0 ${rx * 0.5} Z`}
          fill="#fbf5ea" stroke={ink} strokeOpacity="0.25" strokeWidth="3" />
      </g>
    )
  }
  if (art === 'tulip') {
    return (
      <g transform={`translate(${cx} ${cy}) scale(1 0.22)`} fill="#fbf5ea">
        {[0.45, 0.2, -0.08].map((y, i) => (
          <ellipse key={i} cx="0" cy={y * rx} rx={rx * (0.42 - i * 0.08)} ry={rx * 0.16} stroke={ink} strokeOpacity="0.3" strokeWidth="4" />
        ))}
      </g>
    )
  }
  // rosetta
  return (
    <g transform={`translate(${cx} ${cy}) scale(1 0.22)`}>
      {Array.from({ length: 7 }, (_, i) => (
        <path key={i} d={`M ${-rx * (0.55 - i * 0.06)} ${rx * (0.55 - i * 0.14)} Q 0 ${rx * (0.3 - i * 0.14)} ${rx * (0.55 - i * 0.06)} ${rx * (0.55 - i * 0.14)}`}
          stroke="#fbf5ea" strokeWidth={rx * 0.09} fill="none" strokeLinecap="round" />
      ))}
      <line x1="0" y1={rx * 0.6} x2="0" y2={-rx * 0.5} stroke="#fbf5ea" strokeWidth="5" />
      <ellipse cx="0" cy={-rx * 0.5} rx={rx * 0.08} ry={rx * 0.08} fill="#fbf5ea" />
    </g>
  )
}
