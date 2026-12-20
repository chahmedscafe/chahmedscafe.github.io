import * as THREE from 'three'
import { cookieTextures, fbm, noise2, seeded } from './utils'

// One small WebGL renderer draws every 3D cookie in the carousel, then copies
// each frame into that card's own 2D <canvas>. Cookies stay real 3D, but the
// page needs only one GL context and the cards clip and layer like normal HTML.

const SIZE = 192
let renderer, scene, camera
const models = new Map()
const views = new Set()
let running = false

function buildCookie(cookie) {
  if (models.has(cookie.id)) return models.get(cookie.id)
  const rnd = seeded(cookie.id + 'geo')
  const off = rnd() * 100
  const prof = [
    [0, 0], [0.88, 0], [0.97, 0.025], [1.0, 0.08], [0.985, 0.14], [0.94, 0.2],
    [0.84, 0.25], [0.66, 0.285], [0.42, 0.305], [0.18, 0.315], [0, 0.318],
  ].map(([x, y]) => new THREE.Vector2(x, y))
  const geo = new THREE.LatheGeometry(prof, 64)
  const pos = geo.attributes.position, uv = geo.attributes.uv
  const v = new THREE.Vector3()
  const height = (x, z) => fbm(x * 2.6 + off, z * 2.6 + off, 4)
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i)
    const a = Math.atan2(v.z, v.x)
    const wob = 1 + (noise2(Math.cos(a) * 2 + off, Math.sin(a) * 2 + off) - 0.5) * 0.14
    v.x *= wob; v.z *= wob
    const top = v.y / 0.318
    v.y += (height(v.x, v.z) - 0.5) * 0.12 * top * top
    pos.setXYZ(i, v.x, v.y, v.z)
    uv.setXY(i, v.x * 0.5 + 0.5, v.z * 0.5 + 0.5)
  }
  geo.computeVertexNormals()
  const { map, bump } = cookieTextures(cookie, 256)
  // matte, home-baked: high roughness, no metalness, no environment reflections
  const group = new THREE.Group()
  group.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map, bumpMap: bump, bumpScale: 2, roughness: 0.95, metalness: 0 })))
  const chipGeo = new THREE.IcosahedronGeometry(1, 1)
  const chunkGeo = new THREE.BoxGeometry(1.4, 0.8, 1.1)
  cookie.toppings.forEach((t) => {
    const mat = new THREE.MeshStandardMaterial({ color: t.color, roughness: 0.85, metalness: 0 })
    for (let i = 0; i < t.count; i++) {
      const r = Math.sqrt(rnd()) * 0.78, a = rnd() * Math.PI * 2
      const x = Math.cos(a) * r, z = Math.sin(a) * r
      const domeY = 0.318 * (1 - Math.pow(r, 2.4) * 0.55)
      const s = (0.06 + rnd() * 0.045) * t.size
      const m = new THREE.Mesh(t.square ? chunkGeo : chipGeo, mat)
      m.position.set(x, domeY + (height(x, z) - 0.5) * 0.11 - s * 0.25, z)
      m.rotation.set(rnd() * 0.6, rnd() * 3, rnd() * 0.6)
      m.scale.set(s, s * 0.55, s * (0.8 + (i % 3) * 0.12))
      group.add(m)
    }
  })
  models.set(cookie.id, group)
  return group
}

function init() {
  if (renderer) return true
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true })
  } catch {
    return false
  }
  renderer.setPixelRatio(1)
  renderer.setSize(SIZE, SIZE, false)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  scene = new THREE.Scene()
  camera = new THREE.PerspectiveCamera(30, 1, 0.1, 20)
  camera.position.set(0, 2.6, 3.1)
  camera.lookAt(0, 0.05, 0)
  scene.add(new THREE.HemisphereLight('#fff1dc', '#7a4a2c', 1.1))
  const key = new THREE.DirectionalLight('#ffe2bd', 2.2)
  key.position.set(2, 4, 2.5)
  scene.add(key)
  const rim = new THREE.DirectionalLight('#ffcf9a', 0.8)
  rim.position.set(-3, 1.5, -2)
  scene.add(rim)
  return true
}

function loop(t) {
  if (!views.size) { running = false; return }
  requestAnimationFrame(loop)
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  for (const view of views) {
    if (!view.visible) continue
    const ctx = view.canvas.getContext('2d')
    const target = view.hover ? 2.2 : view.selected ? 0.9 : 0.35
    view.speed += (target - view.speed) * 0.08
    if (!reduced) view.angle += view.speed * 0.016
    view.tilt += ((view.hover ? 0.45 : 0.15) - view.tilt) * 0.08
    const model = buildCookie(view.cookie)
    scene.add(model)
    model.rotation.set(view.tilt, view.angle, 0)
    model.position.y = reduced ? 0 : Math.sin(t / 700 + view.phase) * 0.04
    renderer.render(scene, camera)
    scene.remove(model)
    ctx.clearRect(0, 0, view.canvas.width, view.canvas.height)
    ctx.drawImage(renderer.domElement, 0, 0, view.canvas.width, view.canvas.height)
    if (!view.canvas.dataset.live) view.canvas.dataset.live = '1'
  }
}

export function registerCookieView(view) {
  if (!init()) return () => {}
  Object.assign(view, { angle: Math.random() * 6, speed: 0.35, tilt: 0.15, phase: Math.random() * 6, visible: false })
  views.add(view)
  if (!running) { running = true; requestAnimationFrame(loop) }
  return () => views.delete(view)
}
