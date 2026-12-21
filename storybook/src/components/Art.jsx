import CookieArt from '../../../src/components/ui/CookieArt'
import { ink, inkThin, GOLD, TERRA } from './Ornaments'

// Small hand-drawn picture for any recipe
export function RecipeArt({ recipe, size = 120 }) {
  if (recipe.kind === 'cookie') return <CookieArt cookie={recipe} size={size} />
  if (recipe.kind === 'chai') return <ChaiGlass tint={recipe.tint} size={size} />
  if (recipe.group === 'Cupcakes') return <Cupcake tint={recipe.tint} size={size} />
  return <Loaf tint={recipe.tint} size={size} />
}

export function ChaiGlass({ tint, size }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden="true">
      <g filter="url(#ink)">
        <ellipse cx="60" cy="104" rx="36" ry="8" {...inkThin} fill="#e6d4b6" />
        <path d="M38 30 h44 l-6 70 h-32 z" fill="#f6efe2" fillOpacity="0.7" {...ink} />
        <path d="M40 44 h40 l-5 56 h-30 z" fill={tint} />
        <path d="M40 44 h40" stroke="#f3e2c4" strokeWidth="4" />
        <path d="M46 34 v60" stroke="#fff" strokeWidth="3" opacity="0.5" />
        <g className="steam-mini" stroke="#c9b08a" strokeWidth="2.4" fill="none" strokeLinecap="round">
          <path d="M52 24 c-6 -8 6 -12 0 -20" /><path d="M66 24 c-6 -8 6 -12 0 -20" />
        </g>
      </g>
    </svg>
  )
}

export function Loaf({ tint, size }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden="true">
      <g filter="url(#ink)">
        <ellipse cx="60" cy="96" rx="48" ry="9" {...inkThin} fill="#e6d4b6" />
        <path d="M16 92 q2 -50 44 -52 q42 2 44 52 z" fill={tint} {...ink} />
        <path d="M28 72 q32 -22 64 0" {...inkThin} />
        <path d="M40 56 q14 -12 30 -4" stroke="#f2d27a" strokeWidth="6" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  )
}

export function Cupcake({ tint, size }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden="true">
      <g filter="url(#ink)">
        <path d="M34 100 l-6 -38 h64 l-6 38 z" fill="#e2c7a1" {...ink} />
        {[40, 52, 64, 76].map((x) => <path key={x} d={`M${x} 64 l2 34`} {...inkThin} />)}
        <path d="M26 64 q0 -40 34 -42 q34 2 34 42 z" fill={tint} {...ink} />
        <path d="M38 50 q22 -14 44 0" {...inkThin} />
        <circle cx="60" cy="18" r="7" fill={TERRA} {...ink} strokeWidth="1.6" />
      </g>
    </svg>
  )
}

export function Stamp({ children, color = TERRA }) {
  return <span className="stamp" style={{ '--c': color }}>{children}</span>
}
