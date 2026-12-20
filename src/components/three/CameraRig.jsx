import { useFrame, useThree } from '@react-three/fiber'
import { useMemo } from 'react'
import * as THREE from 'three'
import { scroll, useCafe } from '../../store/useCafe'
import { smooth } from './utils'

// Camera keyframes along the story. `c` is the chapter value:
// 0 = hero top, 1 = bakery top, 2 = coffee bar top, 3 = finale top.
const KEYS = [
  { c: 0.0, p: [0.0, 1.135, 0.92], t: [-0.075, 0.98, 0.56], fov: 32 },
  { c: 0.5, p: [0.3, 1.42, 1.95], t: [0.05, 1.0, 0.45], fov: 35 },
  { c: 1.0, p: [0.0, 1.72, 4.7], t: [0.95, 1.15, -0.8], fov: 40 },
  { c: 1.65, p: [0.25, 1.74, 4.85], t: [1.15, 1.15, -0.8], fov: 40 },
  { c: 2.0, p: [8.9, 1.78, 4.6], t: [10.35, 1.25, -0.8], fov: 40 },
  { c: 2.68, p: [9.2, 1.72, 4.4], t: [10.5, 1.22, -0.8], fov: 40 },
  { c: 3.0, p: [5.5, 3.4, 10.0], t: [5.5, 1.3, -1.2], fov: 42 },
  { c: 4.0, p: [5.5, 4.0, 12.0], t: [5.5, 1.5, -1.2], fov: 42 },
]
// Mobile portrait screens are narrow, so pull back and re-centre on the action.
const MOBILE_OFFSET = (c) => {
  if (c < 0.6) return [0, 0, 0.15]
  if (c < 1.8) return [1.3, 0.45, 3.4]
  if (c < 2.85) return [0.9, 0.7, 4.4]
  return [0, 0, 2]
}

function sample(c, out) {
  let i = 0
  while (i < KEYS.length - 2 && c > KEYS[i + 1].c) i++
  const a = KEYS[i], b = KEYS[i + 1]
  const k = smooth(Math.min(1, Math.max(0, (c - a.c) / (b.c - a.c))))
  out.p.set(...a.p).lerp(new THREE.Vector3(...b.p), k)
  out.t.set(...a.t).lerp(new THREE.Vector3(...b.t), k)
  out.fov = a.fov + (b.fov - a.fov) * k
}

export default function CameraRig() {
  const { camera, pointer, size } = useThree()
  const reduced = useCafe((s) => s.reducedMotion)
  const goal = useMemo(() => ({ p: new THREE.Vector3(), t: new THREE.Vector3(), fov: 35 }), [])
  const look = useMemo(() => new THREE.Vector3(0, 1, 0.5), [])
  const mouse = useMemo(() => new THREE.Vector2(), [])

  useFrame((_, dt) => {
    const c = scroll.chapter
    sample(c, goal)
    const portrait = size.width / size.height < 0.85
    if (portrait) {
      const o = MOBILE_OFFSET(c)
      goal.p.x += o[0] * 0.5; goal.p.y += o[1]; goal.p.z += o[2]
      goal.t.x += o[0] * 0.6
      if (c > 0.6 && c < 1.8) goal.t.y -= 0.3
      else if (c >= 1.8 && c < 2.85) goal.t.y -= 0.5
    }
    if (!reduced) {
      mouse.lerp(pointer, 1 - Math.exp(-dt * 2))
      const amt = c < 0.6 ? 0.03 : 0.18
      goal.p.x += mouse.x * amt
      goal.p.y += mouse.y * amt * 0.5
    }
    const k = reduced ? 1 : 1 - Math.exp(-dt * 3.2)
    camera.position.lerp(goal.p, k)
    look.lerp(goal.t, k)
    camera.lookAt(look)
    const f = camera.fov + (goal.fov - camera.fov) * k
    if (Math.abs(f - camera.fov) > 0.01) { camera.fov = f; camera.updateProjectionMatrix() }
  })
  return null
}
