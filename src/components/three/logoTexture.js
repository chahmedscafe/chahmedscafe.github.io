import * as THREE from 'three'
import { LOGO_SRC } from '../../data/brand'

// Draws the round brown badge onto a canvas for use inside the 3D scene
// (wall sign, bag stickers). If LOGO_SRC is set, that image is used instead.
let cached
export function getLogoTexture() {
  if (cached) return cached
  const size = 512
  const c = document.createElement('canvas')
  c.width = c.height = size
  const g = c.getContext('2d')
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  drawBadge(g, size)
  if (LOGO_SRC) {
    const img = new Image()
    img.onload = () => {
      g.clearRect(0, 0, size, size)
      g.save(); g.beginPath(); g.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2); g.clip()
      g.drawImage(img, 0, 0, size, size); g.restore()
      tex.needsUpdate = true
    }
    img.src = LOGO_SRC
  }
  cached = tex
  return tex
}

function arcText(g, text, cx, cy, r, start, dir, font) {
  g.font = font
  const total = [...text].reduce((w, ch) => w + g.measureText(ch).width, 0)
  let a = start - (dir * total) / r / 2
  for (const ch of text) {
    const w = g.measureText(ch).width
    a += (dir * w) / r / 2
    g.save()
    g.translate(cx + Math.cos(a) * r, cy + Math.sin(a) * r)
    g.rotate(a + (dir > 0 ? Math.PI / 2 : -Math.PI / 2))
    g.fillText(ch, -w / 2, 0)
    g.restore()
    a += (dir * w) / r / 2
  }
}

export function drawBadge(g, s) {
  const c = s / 2
  g.fillStyle = '#4a2c1a'
  g.beginPath(); g.arc(c, c, c, 0, Math.PI * 2); g.fill()
  g.strokeStyle = '#e9d3b4'; g.lineWidth = s * 0.008
  g.beginPath(); g.arc(c, c, c * 0.9, 0, Math.PI * 2); g.stroke()
  g.beginPath(); g.arc(c, c, c * 0.6, 0, Math.PI * 2); g.stroke()
  g.fillStyle = '#f7efe3'
  g.textBaseline = 'middle'
  arcText(g, "CHAHMED'S", c, c, c * 0.75, -Math.PI / 2, 1, `600 ${s * 0.1}px "Cormorant Garamond", Georgia, serif`)
  arcText(g, 'COOKIES · COFFEE', c, c, c * 0.75, Math.PI / 2, -1, `500 ${s * 0.055}px Inter, Arial, sans-serif`)
  // centre: cookie
  g.fillStyle = '#c4864a'
  g.beginPath(); g.arc(c, c + s * 0.03, c * 0.3, 0, Math.PI * 2); g.fill()
  g.fillStyle = '#2b180e'
  ;[[-0.12, -0.05, 0.05], [0.1, -0.1, 0.04], [0.04, 0.1, 0.05], [-0.1, 0.12, 0.035], [0.15, 0.06, 0.03]].forEach(([x, y, r]) => {
    g.beginPath(); g.arc(c + x * c, c + s * 0.03 + y * c, r * c, 0, Math.PI * 2); g.fill()
  })
  // steam
  g.strokeStyle = '#e9d3b4'; g.lineWidth = s * 0.012; g.lineCap = 'round'
  ;[-0.08, 0.02, 0.12].forEach((x) => {
    g.beginPath()
    g.moveTo(c + x * c, c - c * 0.3)
    g.bezierCurveTo(c + (x - 0.06) * c, c - c * 0.38, c + (x + 0.06) * c, c - c * 0.42, c + x * c, c - c * 0.5)
    g.stroke()
  })
  g.fillStyle = '#e9d3b4'
  ;[-1, 1].forEach((d) => { g.beginPath(); g.arc(c + d * c * 0.75, c, s * 0.01, 0, Math.PI * 2); g.fill() })
}
