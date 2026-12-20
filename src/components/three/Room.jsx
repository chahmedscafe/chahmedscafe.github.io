import { useMemo } from 'react'
import { plasterTexture, woodTexture } from './utils'
import { getLogoTexture } from './logoTexture'

function Pendant({ position, color = '#2b180e', light = true, intensity = 6 }) {
  const [x, y, z] = position
  return (
    <group position={[x, y, z]}>
      <mesh position={[0, 0.6, 0]}>
        <cylinderGeometry args={[0.004, 0.004, 1.2, 4]} />
        <meshBasicMaterial color="#1a100a" />
      </mesh>
      <mesh>
        <coneGeometry args={[0.2, 0.22, 32, 1, true]} />
        <meshStandardMaterial color={color} roughness={0.4} metalness={0.6} side={2} />
      </mesh>
      <mesh position={[0, -0.07, 0]}>
        <sphereGeometry args={[0.06, 16, 12]} />
        <meshBasicMaterial color="#ffe3b0" toneMapped={false} />
      </mesh>
      {light && <pointLight position={[0, -0.15, 0]} color="#ffb766" intensity={intensity} distance={4.5} decay={1.6} />}
    </group>
  )
}

function Shelf({ position, width = 1.6, items = [] }) {
  return (
    <group position={position}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[width, 0.04, 0.26]} />
        <meshStandardMaterial color="#6b4126" roughness={0.7} />
      </mesh>
      {items.map((it, i) => (
        <mesh key={i} position={[(-width / 2 + 0.15) + i * ((width - 0.3) / Math.max(1, items.length - 1)), it.h / 2 + 0.02, 0]} castShadow>
          {it.type === 'jar' ? <cylinderGeometry args={[it.r, it.r, it.h, 20]} /> : <boxGeometry args={[it.r * 2, it.h, it.r * 1.4]} />}
          <meshStandardMaterial color={it.c} roughness={it.type === 'jar' ? 0.15 : 0.8} transparent={it.type === 'jar'} opacity={it.type === 'jar' ? 0.8 : 1} />
        </mesh>
      ))}
    </group>
  )
}

function Plant({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.25, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.17, 0.5, 24]} />
        <meshStandardMaterial color="#d9c2a0" roughness={0.8} />
      </mesh>
      {[[0, 0.9, 0, 0.32], [0.18, 1.15, 0.05, 0.25], [-0.17, 1.1, -0.05, 0.27], [0.03, 1.4, 0, 0.22], [-0.05, 0.7, 0.15, 0.2]].map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]} castShadow>
          <icosahedronGeometry args={[r, 1]} />
          <meshStandardMaterial color={i % 2 ? '#56703a' : '#46612f'} roughness={0.9} flatShading />
        </mesh>
      ))}
      <mesh position={[0, 0.6, 0]}>
        <cylinderGeometry args={[0.015, 0.02, 0.6, 6]} />
        <meshStandardMaterial color="#4a3320" />
      </mesh>
    </group>
  )
}

export default function Room({ isMobile }) {
  const floor = useMemo(() => {
    const t = woodTexture('#7a4b2c')
    t.repeat.set(8, 4)
    return t
  }, [])
  const wall = useMemo(() => plasterTexture('#efe1cc'), [])
  const logo = useMemo(() => getLogoTexture(), [])

  return (
    <group>
      {/* floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[6, 0, 2]} receiveShadow>
        <planeGeometry args={[34, 16]} />
        <meshStandardMaterial map={floor} roughness={0.65} />
      </mesh>
      {/* back wall: cream plaster for the bakery, espresso panels for the bar */}
      <mesh position={[0.5, 2, -3.2]} receiveShadow>
        <planeGeometry args={[14, 4]} />
        <meshStandardMaterial map={wall} roughness={0.95} />
      </mesh>
      <mesh position={[13, 2, -3.2]} receiveShadow>
        <planeGeometry args={[11, 4]} />
        <meshStandardMaterial color="#3b2416" roughness={0.8} />
      </mesh>
      {/* wainscot */}
      <mesh position={[6, 0.5, -3.18]}>
        <boxGeometry args={[25, 1, 0.04]} />
        <meshStandardMaterial color="#5a3522" roughness={0.6} />
      </mesh>
      {/* left return wall */}
      <mesh position={[-5.5, 2, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[8, 4]} />
        <meshStandardMaterial map={wall} roughness={0.95} />
      </mesh>

      {/* round logo sign above the bakery */}
      <group position={[-0.6, 2.35, -3.15]}>
        <mesh>
          <circleGeometry args={[0.52, 64]} />
          <meshStandardMaterial map={logo} roughness={0.55} />
        </mesh>
        <mesh position={[0, 0, -0.02]}>
          <cylinderGeometry args={[0.56, 0.56, 0.03, 64]} />
          <meshStandardMaterial color="#c4864a" metalness={0.7} roughness={0.3} />
        </mesh>
      </group>
      {/* arched window between the bakery and the bar */}
      <group position={[6, 1.9, -3.17]}>
        <mesh>
          <planeGeometry args={[1.6, 2.0]} />
          <meshBasicMaterial color="#ffe2b8" toneMapped={false} />
        </mesh>
        <mesh position={[0, 1.0, 0]}>
          <circleGeometry args={[0.8, 32, 0, Math.PI]} />
          <meshBasicMaterial color="#ffe2b8" toneMapped={false} />
        </mesh>
        {[-0.4, 0, 0.4].map((x) => (
          <mesh key={x} position={[x, 0.3, 0.01]}>
            <boxGeometry args={[0.03, 2.6, 0.02]} />
            <meshStandardMaterial color="#3b2416" />
          </mesh>
        ))}
        <mesh position={[0, 0.2, 0.01]}>
          <boxGeometry args={[1.6, 0.03, 0.02]} />
          <meshStandardMaterial color="#3b2416" />
        </mesh>
        <pointLight position={[0, 0, 1]} color="#ffd29a" intensity={4} distance={5} />
      </group>
      <Plant position={[4.7, 0, -2.6]} scale={1.2} />
      <Plant position={[7.3, 0, -2.6]} scale={1} />

      {/* shelves */}
      <Shelf position={[2.6, 2.0, -3.05]} width={2} items={[
        { type: 'jar', r: 0.08, h: 0.24, c: '#e8d9c0' }, { type: 'jar', r: 0.07, h: 0.18, c: '#c99a63' },
        { type: 'box', r: 0.1, h: 0.2, c: '#b5865a' }, { type: 'jar', r: 0.08, h: 0.26, c: '#f1e7d6' }, { type: 'box', r: 0.09, h: 0.16, c: '#4a2c1a' },
      ]} />
      <Shelf position={[2.6, 1.55, -3.05]} width={2} items={[
        { type: 'box', r: 0.12, h: 0.22, c: '#c4864a' }, { type: 'jar', r: 0.07, h: 0.2, c: '#e9d3b4' },
        { type: 'jar', r: 0.07, h: 0.2, c: '#7a4520' }, { type: 'box', r: 0.12, h: 0.22, c: '#c4864a' },
      ]} />
      <Shelf position={[13.6, 2.1, -3.05]} width={2.6} items={[
        { type: 'box', r: 0.1, h: 0.26, c: '#c4864a' }, { type: 'box', r: 0.1, h: 0.26, c: '#e9d3b4' }, { type: 'box', r: 0.1, h: 0.26, c: '#c4864a' },
        { type: 'jar', r: 0.09, h: 0.3, c: '#2b180e' }, { type: 'box', r: 0.1, h: 0.26, c: '#e9d3b4' }, { type: 'box', r: 0.1, h: 0.26, c: '#c4864a' },
      ]} />

      {/* pendant lights */}
      <Pendant position={[0, 2.55, 0.5]} intensity={5} />
      <Pendant position={[1.7, 2.55, -0.9]} intensity={5} light={!isMobile} />
      <Pendant position={[3.2, 2.55, 0.3]} intensity={4} light={!isMobile} />
      <Pendant position={[9.6, 2.5, -0.3]} color="#c4864a" intensity={5} />
      <Pendant position={[11.2, 2.5, -0.3]} color="#c4864a" intensity={5} light={!isMobile} />
      <Pendant position={[12.8, 2.5, -0.3]} color="#c4864a" intensity={5} />
    </group>
  )
}
