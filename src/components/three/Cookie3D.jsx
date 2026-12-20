import { useMemo, useLayoutEffect, useRef } from 'react'
import * as THREE from 'three'
import { cookieTextures, fbm, noise2, seeded } from './utils'

// Cache textures/geometry per cookie variety so 20 cookies cost ~8 textures.
const cache = new Map()

function buildCookie(cookie) {
  if (cache.has(cookie.id)) return cache.get(cookie.id)
  const rnd = seeded(cookie.id + 'geo')
  const off = rnd() * 100
  // Lathe profile: a soft, domed puck (radius 1, height ~0.32)
  const prof = [
    [0, 0], [0.88, 0], [0.97, 0.025], [1.0, 0.08], [0.985, 0.14], [0.94, 0.2],
    [0.84, 0.25], [0.66, 0.285], [0.42, 0.305], [0.18, 0.315], [0, 0.318],
  ].map(([x, y]) => new THREE.Vector2(x, y))
  const geo = new THREE.LatheGeometry(prof, 72)
  const pos = geo.attributes.position
  const uv = geo.attributes.uv
  const v = new THREE.Vector3()
  const height = (x, z) => fbm(x * 2.6 + off, z * 2.6 + off, 4)
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i)
    const a = Math.atan2(v.z, v.x)
    const wob = 1 + (noise2(Math.cos(a) * 2 + off, Math.sin(a) * 2 + off) - 0.5) * 0.12
    v.x *= wob; v.z *= wob
    const top = v.y / 0.318
    v.y += (height(v.x, v.z) - 0.5) * 0.11 * top * top
    pos.setXYZ(i, v.x, v.y, v.z)
    uv.setXY(i, v.x * 0.5 + 0.5, v.z * 0.5 + 0.5)
  }
  geo.computeVertexNormals()

  const { map, bump } = cookieTextures(cookie)
  const material = new THREE.MeshStandardMaterial({
    map, bumpMap: bump, bumpScale: 1.6, roughness: 0.82, metalness: 0,
  })

  // Toppings: chips / chunks sitting on the surface
  const chips = []
  cookie.toppings.forEach((t) => {
    for (let i = 0; i < t.count; i++) {
      const r = Math.sqrt(rnd()) * 0.78, a = rnd() * Math.PI * 2
      const x = Math.cos(a) * r, z = Math.sin(a) * r
      const domeY = 0.318 * (1 - Math.pow(r, 2.4) * 0.55)
      const y = domeY + (height(x, z) - 0.5) * 0.11 * 0.9
      const s = (0.06 + rnd() * 0.045) * t.size
      chips.push({ color: t.color, square: t.square, pos: [x, y - s * 0.25, z], s, rot: [rnd() * 0.6, rnd() * 3, rnd() * 0.6] })
    }
  })
  const out = { geo, material, chips }
  cache.set(cookie.id, out)
  return out
}

const chipGeo = new THREE.IcosahedronGeometry(1, 1)
const chunkGeo = new THREE.BoxGeometry(1.4, 0.8, 1.1)

export default function Cookie3D({ cookie, radius = 0.1, ...props }) {
  const { geo, material, chips } = useMemo(() => buildCookie(cookie), [cookie])
  const byColor = useMemo(() => {
    const groups = {}
    chips.forEach((c) => {
      const k = c.color + (c.square ? 's' : '')
      ;(groups[k] ||= { color: c.color, square: c.square, items: [] }).items.push(c)
    })
    return Object.values(groups)
  }, [chips])

  return (
    <group scale={radius} {...props}>
      <mesh geometry={geo} material={material} castShadow receiveShadow />
      {byColor.map((g) => (
        <Chips key={g.color + g.square} group={g} />
      ))}
    </group>
  )
}

function Chips({ group }) {
  const ref = useRef()
  const m = useMemo(() => new THREE.Matrix4(), [])
  useLayoutEffect(() => {
    const q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), s = new THREE.Vector3()
    group.items.forEach((c, i) => {
      e.set(...c.rot); q.setFromEuler(e)
      p.set(...c.pos); s.set(c.s, c.s * 0.55, c.s * (0.8 + (i % 3) * 0.12))
      m.compose(p, q, s)
      ref.current.setMatrixAt(i, m)
    })
    ref.current.instanceMatrix.needsUpdate = true
  }, [group, m])
  const light = new THREE.Color(group.color).getHSL({}).l > 0.6
  return (
    <instancedMesh ref={ref} args={[group.square ? chunkGeo : chipGeo, undefined, group.items.length]} castShadow>
      <meshStandardMaterial color={group.color} roughness={light ? 0.6 : 0.35} metalness={0.02} />
    </instancedMesh>
  )
}
