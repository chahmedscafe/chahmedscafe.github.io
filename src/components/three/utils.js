import * as THREE from 'three'

// ── Small deterministic helpers ─────────────────────────────
export function seeded(seed = 1) {
  let a = typeof seed === 'string' ? [...seed].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 7) : seed
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const hash = (x, y) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return s - Math.floor(s)
}
export function noise2(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y)
  const xf = x - xi, yf = y - yi
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf)
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1)
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v
}
export const fbm = (x, y, o = 4) => {
  let v = 0, amp = 0.5, f = 1
  for (let i = 0; i < o; i++) { v += amp * noise2(x * f, y * f); f *= 2.03; amp *= 0.5 }
  return v
}

export const smooth = (t) => t * t * (3 - 2 * t)
export const clamp01 = (t) => Math.min(1, Math.max(0, t))

// ── Canvas textures (procedural, no downloads) ─────────────
function canvas(size) {
  const c = document.createElement('canvas')
  c.width = c.height = size
  return [c, c.getContext('2d')]
}
function toTexture(c, repeat = 1, srgb = true) {
  const t = new THREE.CanvasTexture(c)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.repeat.set(repeat, repeat)
  t.anisotropy = 4
  if (srgb) t.colorSpace = THREE.SRGBColorSpace
  return t
}

export function woodTexture(base = '#6b4126', size = 512) {
  const [c, g] = canvas(size)
  g.fillStyle = base; g.fillRect(0, 0, size, size)
  const rnd = seeded(42)
  const planks = 6
  for (let p = 0; p < planks; p++) {
    const y0 = (p / planks) * size, h = size / planks
    g.fillStyle = `rgba(${rnd() > 0.5 ? '255,220,180' : '30,15,5'},${0.04 + rnd() * 0.08})`
    g.fillRect(0, y0, size, h)
    for (let i = 0; i < 40; i++) {
      g.strokeStyle = `rgba(30,14,4,${0.05 + rnd() * 0.12})`
      g.lineWidth = 0.6 + rnd() * 1.6
      g.beginPath()
      const yy = y0 + rnd() * h
      g.moveTo(0, yy)
      for (let x = 0; x <= size; x += 16) g.lineTo(x, yy + Math.sin(x * 0.02 + i) * 2 * rnd())
      g.stroke()
    }
    g.fillStyle = 'rgba(20,10,4,0.55)'; g.fillRect(0, y0, size, 1.5)
  }
  return toTexture(c, 1)
}

export function plasterTexture(base = '#efe2cf', size = 256) {
  const [c, g] = canvas(size)
  g.fillStyle = base; g.fillRect(0, 0, size, size)
  const img = g.getImageData(0, 0, size, size)
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const n = (fbm(x / 24, y / 24, 4) - 0.5) * 22
    const i = (y * size + x) * 4
    img.data[i] += n; img.data[i + 1] += n; img.data[i + 2] += n * 0.8
  }
  g.putImageData(img, 0, 0)
  return toTexture(c, 3)
}

export function softDotTexture() {
  const [c, g] = canvas(64)
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  grd.addColorStop(0, 'rgba(255,255,255,1)')
  grd.addColorStop(0.4, 'rgba(255,255,255,0.35)')
  grd.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = grd; g.fillRect(0, 0, 64, 64)
  return toTexture(c, 1, false)
}

// Top-down cookie surface. UVs of the cookie mesh are planar from above,
// so the outer ring of this image becomes the baked rim.
export function cookieTextures(cookie, size = 512) {
  const rnd = seeded(cookie.id)
  const [c, g] = canvas(size)
  const [b, bg] = canvas(size)
  const R = size / 2
  g.fillStyle = cookie.rim; g.fillRect(0, 0, size, size)
  const grd = g.createRadialGradient(R, R, 0, R, R, R)
  grd.addColorStop(0, cookie.dough)
  grd.addColorStop(0.55, cookie.dough)
  grd.addColorStop(0.85, cookie.rim)
  grd.addColorStop(1, cookie.crack)
  g.fillStyle = grd; g.fillRect(0, 0, size, size)

  bg.fillStyle = '#808080'; bg.fillRect(0, 0, size, size)
  // mottled golden bake
  for (let i = 0; i < 260; i++) {
    const x = rnd() * size, y = rnd() * size, r = 4 + rnd() * 26
    g.fillStyle = rnd() > 0.5 ? 'rgba(255,225,170,0.05)' : 'rgba(90,40,10,0.06)'
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill()
    bg.fillStyle = `rgba(${rnd() > 0.5 ? 255 : 0},${rnd() > 0.5 ? 255 : 0},${rnd() > 0.5 ? 255 : 0},0.06)`
    bg.beginPath(); bg.arc(x, y, r, 0, Math.PI * 2); bg.fill()
  }
  // toasted patches
  for (let i = 0; i < 40; i++) {
    const x = rnd() * size, y = rnd() * size, r = 20 + rnd() * 60
    const t = g.createRadialGradient(x, y, 0, x, y, r)
    t.addColorStop(0, 'rgba(120,60,15,0.16)'); t.addColorStop(1, 'rgba(120,60,15,0)')
    g.fillStyle = t; g.fillRect(x - r, y - r, r * 2, r * 2)
  }
  // cracks
  for (let i = 0; i < 14; i++) {
    let a = rnd() * Math.PI * 2, d = R * (0.15 + rnd() * 0.5)
    let x = R + Math.cos(a) * d, y = R + Math.sin(a) * d
    g.strokeStyle = cookie.crack; bg.strokeStyle = '#1a1a1a'
    g.lineWidth = bg.lineWidth = 1.5 + rnd() * 3
    g.globalAlpha = 0.7
    g.beginPath(); bg.beginPath(); g.moveTo(x, y); bg.moveTo(x, y)
    const steps = 5 + Math.floor(rnd() * 6)
    for (let s = 0; s < steps; s++) {
      a += (rnd() - 0.5) * 1.4
      x += Math.cos(a) * 14; y += Math.sin(a) * 14
      g.lineTo(x, y); bg.lineTo(x, y)
    }
    g.stroke(); bg.stroke(); g.globalAlpha = 1
  }
  // sugar sparkle
  for (let i = 0; i < 500; i++) {
    g.fillStyle = `rgba(255,245,220,${rnd() * 0.25})`
    g.fillRect(rnd() * size, rnd() * size, 1.5, 1.5)
  }
  const map = toTexture(c, 1)
  map.wrapS = map.wrapT = THREE.ClampToEdgeWrapping
  const bump = toTexture(b, 1, false)
  bump.wrapS = bump.wrapT = THREE.ClampToEdgeWrapping
  return { map, bump }
}
