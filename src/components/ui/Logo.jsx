import { useId } from 'react'
import { LOGO_SRC, LOGO_SMALL, BRAND } from '../../data/brand'

// The round chocolate-brown badge. Replace with your real logo by setting
// LOGO_SRC in src/data/brand.js — every logo on the site will follow.
export default function Logo({ size = 120, className = '', title = BRAND.name, light = false }) {
  const id = useId().replace(/:/g, '')
  if (LOGO_SRC) {
    const src = size <= 128 && LOGO_SMALL ? LOGO_SMALL : LOGO_SRC
    return <img src={src} width={size} height={size} alt={title} className={`logo-img ${className}`} draggable="false" style={{ borderRadius: '50%' }} />
  }
  const ink = light ? '#4a2c1a' : '#f7efe3'
  const bg = light ? '#f7efe3' : '#4a2c1a'
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} role="img" aria-label={title}>
      <defs>
        <path id={`top${id}`} d="M 30 100 A 70 70 0 0 1 170 100" />
        <path id={`bot${id}`} d="M 38 100 A 62 62 0 0 0 162 100" />
        <radialGradient id={`ck${id}`} cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#dba367" />
          <stop offset="70%" stopColor="#c4864a" />
          <stop offset="100%" stopColor="#9b6131" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="99" fill={bg} />
      <circle cx="100" cy="100" r="90" fill="none" stroke="#e9d3b4" strokeWidth="1.4" />
      <circle cx="100" cy="100" r="58" fill="none" stroke="#e9d3b4" strokeWidth="1" opacity="0.8" />
      <text fill={ink} fontFamily="'Cormorant Garamond', Georgia, serif" fontWeight="600" fontSize="21" letterSpacing="3.2">
        <textPath href={`#top${id}`} startOffset="50%" textAnchor="middle">CHAHMED'S</textPath>
      </text>
      <text fill={ink} fontFamily="Inter, Arial, sans-serif" fontWeight="500" fontSize="9.5" letterSpacing="3.4">
        <textPath href={`#bot${id}`} startOffset="50%" textAnchor="middle" dominantBaseline="hanging">COOKIES · COFFEE</textPath>
      </text>
      <circle cx="25" cy="100" r="2" fill="#e9d3b4" />
      <circle cx="175" cy="100" r="2" fill="#e9d3b4" />
      {/* steam */}
      <g stroke="#e9d3b4" strokeWidth="2.4" fill="none" strokeLinecap="round" opacity="0.9">
        <path d="M88 76 C 82 70, 94 66, 88 58" />
        <path d="M100 74 C 94 68, 106 64, 100 54" />
        <path d="M112 76 C 106 70, 118 66, 112 58" />
      </g>
      {/* cookie */}
      <circle cx="100" cy="108" r="27" fill={`url(#ck${id})`} />
      <g fill="#2b180e">
        <circle cx="90" cy="100" r="4.2" /><circle cx="108" cy="97" r="3.4" /><circle cx="104" cy="115" r="4" />
        <circle cx="89" cy="116" r="3" /><circle cx="116" cy="109" r="2.6" /><circle cx="98" cy="107" r="1.8" />
      </g>
    </svg>
  )
}
