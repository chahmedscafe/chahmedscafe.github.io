import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { softDotTexture } from './utils'
import { useCafe } from '../../store/useCafe'

let dot
const getDot = () => (dot ||= softDotTexture())

// Soft rising wisps (used above coffee cups, the oven and fresh cookies)
export default function Steam({ count = 10, height = 0.35, spread = 0.03, size = 0.08, opacity = 0.35, color = '#ffffff', ...props }) {
  const group = useRef()
  const reduced = useCafe((s) => s.reducedMotion)
  const seeds = useMemo(() => Array.from({ length: count }, (_, i) => ({ p: i / count, s: Math.random() * 10 })), [count])
  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    group.current.children.forEach((spr, i) => {
      const { p, s } = seeds[i]
      const k = reduced ? p : (t * 0.22 + p) % 1
      spr.position.set(Math.sin(t * 0.8 + s) * spread * (1 + k * 2), k * height, Math.cos(t * 0.6 + s) * spread)
      const sc = size * (0.6 + k * 1.6)
      spr.scale.set(sc, sc, sc)
      spr.material.opacity = Math.sin(k * Math.PI) * opacity
    })
  })
  return (
    <group ref={group} {...props}>
      {seeds.map((_, i) => (
        <sprite key={i}>
          <spriteMaterial map={getDot()} color={color} transparent depthWrite={false} opacity={0} />
        </sprite>
      ))}
    </group>
  )
}
