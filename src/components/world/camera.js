// The 2D "camera": where the viewer is looking in the café world as they scroll.
// x/y are world units (the world is 5200 × 1000), s is zoom, fx/fy is where on
// the screen the focus point sits (0.66 = right side, leaving room for panels).
export const WORLD = { width: 5200, height: 1000, backDepth: 0.8, frontDepth: 1.18 }

const DESKTOP = [
  { c: 0.0, x: 870, y: 470, s: 1.9, fx: 0.5, fy: 0.5 },
  { c: 0.9, x: 860, y: 560, s: 1.0, fx: 0.66, fy: 0.5 },
  { c: 1.0, x: 860, y: 560, s: 1.0, fx: 0.66, fy: 0.5 },
  { c: 1.65, x: 900, y: 560, s: 1.03, fx: 0.66, fy: 0.5 },
  { c: 2.0, x: 3000, y: 545, s: 0.95, fx: 0.72, fy: 0.5 },
  { c: 2.68, x: 3030, y: 545, s: 0.97, fx: 0.72, fy: 0.5 },
  { c: 3.0, x: 3950, y: 520, s: 0.85, fx: 0.5, fy: 0.5 },
  { c: 3.68, x: 4150, y: 520, s: 0.88, fx: 0.5, fy: 0.5 },
  { c: 4.0, x: 4930, y: 470, s: 1.05, fx: 0.7, fy: 0.5 },
  { c: 5.0, x: 4950, y: 470, s: 1.07, fx: 0.7, fy: 0.5 },
]
const MOBILE = [
  { c: 0.0, x: 870, y: 470, s: 1.3, fx: 0.5, fy: 0.45 },
  { c: 0.9, x: 870, y: 520, s: 0.72, fx: 0.5, fy: 0.36 },
  { c: 1.65, x: 880, y: 520, s: 0.72, fx: 0.5, fy: 0.36 },
  { c: 2.0, x: 3000, y: 520, s: 0.66, fx: 0.5, fy: 0.42 },
  { c: 2.68, x: 3010, y: 520, s: 0.66, fx: 0.5, fy: 0.42 },
  { c: 3.0, x: 3950, y: 520, s: 0.7, fx: 0.5, fy: 0.5 },
  { c: 3.68, x: 4150, y: 520, s: 0.7, fx: 0.5, fy: 0.5 },
  { c: 4.0, x: 5000, y: 400, s: 0.72, fx: 0.5, fy: 0.3 },
  { c: 5.0, x: 5000, y: 400, s: 0.72, fx: 0.5, fy: 0.3 },
]
const smooth = (t) => t * t * (3 - 2 * t)

export function sampleCamera(c, portrait, out) {
  const K = portrait ? MOBILE : DESKTOP
  let i = 0
  while (i < K.length - 2 && c > K[i + 1].c) i++
  const a = K[i], b = K[i + 1]
  const k = smooth(Math.min(1, Math.max(0, (c - a.c) / (b.c - a.c))))
  for (const p of ['x', 'y', 's', 'fx', 'fy']) out[p] = a[p] + (b[p] - a[p]) * k
  return out
}
