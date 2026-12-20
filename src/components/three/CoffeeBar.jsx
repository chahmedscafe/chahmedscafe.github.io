import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import Person from './Person'
import Steam from './Steam'
import { COFFEES } from '../../data/coffees'
import { useCafe } from '../../store/useCafe'
import { seeded, woodTexture } from './utils'

const TOP = 1.0
const byId = Object.fromEntries(COFFEES.map((c) => [c.id, c]))
const chrome = { color: '#e8e8e8', metalness: 1, roughness: 0.18 }

function Cup({ position, liquid = '#5a321b', foam = '#f3e6d3', scale = 1, saucer = true }) {
  return (
    <group position={position} scale={scale}>
      {saucer && (
        <mesh position={[0, 0.006, 0]} receiveShadow>
          <cylinderGeometry args={[0.075, 0.06, 0.012, 32]} />
          <meshStandardMaterial color="#fbf6ee" roughness={0.25} />
        </mesh>
      )}
      <mesh position={[0, 0.05, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.035, 0.08, 32, 1, true]} />
        <meshStandardMaterial color="#fbf6ee" roughness={0.25} side={2} />
      </mesh>
      <mesh position={[0, 0.012, 0]}>
        <cylinderGeometry args={[0.035, 0.035, 0.004, 24]} />
        <meshStandardMaterial color="#fbf6ee" />
      </mesh>
      <mesh position={[0, 0.084, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.047, 32]} />
        <meshStandardMaterial color={liquid} roughness={0.3} />
      </mesh>
      <mesh position={[0.058, 0.055, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.018, 0.005, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#fbf6ee" roughness={0.25} />
      </mesh>
      {foam && (
        <mesh position={[0, 0.0855, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.022, 24]} />
          <meshStandardMaterial color={foam} roughness={0.6} />
        </mesh>
      )}
    </group>
  )
}

function EspressoMachine({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.25, 0]} castShadow>
        <boxGeometry args={[0.95, 0.5, 0.5]} />
        <meshStandardMaterial color="#f1e7d8" roughness={0.35} metalness={0.1} />
      </mesh>
      <mesh position={[0, 0.52, 0]} castShadow>
        <boxGeometry args={[0.97, 0.04, 0.52]} />
        <meshStandardMaterial {...chrome} />
      </mesh>
      <mesh position={[0, 0.05, 0.08]}>
        <boxGeometry args={[0.96, 0.1, 0.4]} />
        <meshStandardMaterial {...chrome} />
      </mesh>
      {/* gauges */}
      {[-0.15, 0.15].map((x) => (
        <group key={x} position={[x, 0.38, 0.252]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 0.01, 24]} />
            <meshStandardMaterial {...chrome} />
          </mesh>
          <mesh position={[0, 0, 0.006]}>
            <circleGeometry args={[0.033, 24]} />
            <meshBasicMaterial color="#fff8ea" />
          </mesh>
        </group>
      ))}
      {/* group heads + portafilters */}
      {[-0.27, 0.27].map((x) => (
        <group key={x} position={[x, 0.27, 0.3]}>
          <mesh>
            <cylinderGeometry args={[0.05, 0.045, 0.06, 24]} />
            <meshStandardMaterial {...chrome} />
          </mesh>
          <mesh position={[0, -0.05, 0]}>
            <cylinderGeometry args={[0.042, 0.035, 0.04, 24]} />
            <meshStandardMaterial color="#2a2a2a" metalness={0.8} roughness={0.3} />
          </mesh>
          <mesh position={[0, -0.05, 0.13]} rotation={[Math.PI / 2 - 0.1, 0, 0]}>
            <cylinderGeometry args={[0.014, 0.016, 0.2, 12]} />
            <meshStandardMaterial color="#2b180e" roughness={0.5} />
          </mesh>
        </group>
      ))}
      {/* steam wand */}
      <mesh position={[0.52, 0.3, 0.2]} rotation={[0, 0, 0.25]}>
        <cylinderGeometry args={[0.008, 0.008, 0.35, 8]} />
        <meshStandardMaterial {...chrome} />
      </mesh>
      {/* cups on the warmer */}
      {[-0.3, -0.15, 0, 0.15, 0.3].map((x) => (
        <mesh key={x} position={[x, 0.58, 0]} castShadow>
          <cylinderGeometry args={[0.04, 0.03, 0.07, 20]} />
          <meshStandardMaterial color="#fbf6ee" roughness={0.3} />
        </mesh>
      ))}
    </group>
  )
}

function Grinder({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.18, 0]} castShadow>
        <boxGeometry args={[0.18, 0.36, 0.22]} />
        <meshStandardMaterial color="#2b180e" roughness={0.4} metalness={0.3} />
      </mesh>
      <mesh position={[0, 0.48, 0]} castShadow>
        <coneGeometry args={[0.12, 0.25, 24, 1, true]} />
        <meshStandardMaterial color="#c9b9a4" transparent opacity={0.55} roughness={0.1} side={2} />
      </mesh>
      <mesh position={[0, 0.42, 0]}>
        <coneGeometry args={[0.08, 0.12, 20]} />
        <meshStandardMaterial color="#3b1f10" roughness={0.9} />
      </mesh>
    </group>
  )
}

function Beans({ count = 70, center, radius = 0.25 }) {
  const ref = useRef()
  const set = (mesh) => {
    if (!mesh || mesh.userData.done) return
    const rnd = seeded(11)
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler()
    for (let i = 0; i < count; i++) {
      const a = rnd() * Math.PI * 2, r = Math.pow(rnd(), 0.8) * radius
      e.set(rnd() * 3, rnd() * 3, rnd() * 3); q.setFromEuler(e)
      m.compose(new THREE.Vector3(center[0] + Math.cos(a) * r, center[1] + 0.006 + (radius - r) * 0.1 * rnd(), center[2] + Math.sin(a) * r * 0.6), q, new THREE.Vector3(0.009, 0.006, 0.012))
      mesh.setMatrixAt(i, m)
    }
    mesh.instanceMatrix.needsUpdate = true
    mesh.userData.done = true
    ref.current = mesh
  }
  return (
    <instancedMesh ref={set} args={[undefined, undefined, count]} castShadow>
      <sphereGeometry args={[1, 8, 6]} />
      <meshStandardMaterial color="#3a1d0e" roughness={0.45} />
    </instancedMesh>
  )
}

function Pitcher() {
  return (
    <group rotation={[1.75, 0, 0]}>
      <group position={[0, -0.09, 0]}>
        <mesh>
          <cylinderGeometry args={[0.04, 0.05, 0.11, 24, 1, true]} />
          <meshStandardMaterial {...chrome} side={2} />
        </mesh>
        <mesh position={[0, 0.06, 0.04]} rotation={[0.5, 0, 0]}>
          <coneGeometry args={[0.012, 0.03, 8]} />
          <meshStandardMaterial {...chrome} />
        </mesh>
      </group>
    </group>
  )
}

export default function CoffeeBar({ isMobile }) {
  const coffeeId = useCafe((s) => s.coffeeId)
  const coffee = byId[coffeeId] || COFFEES[0]
  const reduced = useCafe((s) => s.reducedMotion)
  const top = useMemo(() => woodTexture('#3b2416'), [])
  const shot = useRef()
  const milk = useRef()
  const featured = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (shot.current) {
      shot.current.scale.x = shot.current.scale.z = 1 + Math.sin(t * 30) * (reduced ? 0 : 0.15)
    }
    if (milk.current) {
      const pour = (Math.sin(t * 0.9) + 1) / 2
      milk.current.scale.y = reduced ? 1 : 0.6 + pour * 0.4
      milk.current.material.opacity = reduced ? 0.9 : 0.5 + pour * 0.45
    }
    if (featured.current) {
      featured.current.rotation.y = reduced ? 0 : t * 0.25
      const s = featured.current.scale.x
      featured.current.scale.setScalar(s + (1 - s) * 0.08)
    }
  })

  // pop the featured cup when the selection changes
  useEffect(() => { if (featured.current && !reduced) featured.current.scale.setScalar(0.6) }, [coffeeId, reduced])

  const top3 = coffee.layers[coffee.layers.length - 1].c
  const body = coffee.layers[0].c

  return (
    <group>
      {/* bar counter */}
      <mesh position={[11, TOP / 2 - 0.02, -0.4]} castShadow receiveShadow>
        <boxGeometry args={[5.4, TOP - 0.04, 0.75]} />
        <meshStandardMaterial map={top} color="#8a6448" roughness={0.6} />
      </mesh>
      {Array.from({ length: 18 }, (_, i) => (
        <mesh key={i} position={[8.5 + i * 0.3, TOP / 2, -0.02]}>
          <boxGeometry args={[0.012, TOP - 0.12, 0.012]} />
          <meshStandardMaterial color="#2b180e" />
        </mesh>
      ))}
      <mesh position={[11, TOP - 0.02, -0.4]} castShadow receiveShadow>
        <boxGeometry args={[5.5, 0.04, 0.82]} />
        <meshStandardMaterial color="#efe8de" roughness={0.25} />
      </mesh>
      <mesh position={[11, 0.18, 0.05]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.018, 0.018, 5.4, 12]} />
        <meshStandardMaterial color="#c4864a" metalness={0.9} roughness={0.25} />
      </mesh>

      <EspressoMachine position={[12.0, TOP, -0.6]} />
      {/* espresso extraction */}
      <mesh ref={shot} position={[11.73, TOP + 0.15, -0.3]}>
        <cylinderGeometry args={[0.003, 0.004, 0.13, 6]} />
        <meshStandardMaterial color="#5b2d12" roughness={0.2} />
      </mesh>
      <Cup position={[11.73, TOP + 0.06, -0.3]} liquid="#3a1d0e" foam="#b8763d" scale={0.8} saucer={false} />
      <Cup position={[12.27, TOP + 0.06, -0.3]} liquid="#3a1d0e" foam="#b8763d" scale={0.8} saucer={false} />
      <Steam position={[11.73, TOP + 0.13, -0.3]} count={6} height={0.2} size={0.04} opacity={0.25} />

      <Grinder position={[13.55, TOP, -0.6]} />
      <Beans center={[13.2, TOP, -0.3]} radius={0.15} />
      <Beans center={[9.3, TOP, -0.2]} radius={0.2} count={50} />

      {/* latte art pour */}
      <Cup position={[10.32, TOP, -0.38]} liquid="#c79a6c" foam="#f6ecdd" />
      <mesh ref={milk} position={[10.32, TOP + 0.15, -0.38]}>
        <cylinderGeometry args={[0.006, 0.004, 0.12, 8]} />
        <meshStandardMaterial color="#fbf5ea" transparent opacity={0.9} roughness={0.3} />
      </mesh>
      <Steam position={[10.32, TOP + 0.09, -0.38]} count={8} height={0.3} size={0.05} opacity={0.3} />

      {/* featured selection: changes with the coffee menu */}
      <group ref={featured} position={[10.95, TOP, -0.08]}>
        <Cup position={[0, 0, 0]} liquid={top3} foam={coffee.art ? body : null} scale={1.6} />
        {coffee.temp === 'hot' && <Steam position={[0, 0.15, 0]} count={10} height={0.4} size={0.07} opacity={0.35} />}
      </group>

      {/* baristas */}
      <Person
        position={[10.3, 0, -1.08]}
        top="#1f1a17" apron="#c4864a" hijab="#efe2cf" skin="#d1a27c" pants="#1d130d"
        rightHand={<Pitcher />}
        animate={(r, t) => {
          const pour = Math.sin(t * 0.9) * 0.06
          r.rArm.current.rotation.set(-0.85 + pour, 0, -0.25)
          r.rElbow.current.rotation.set(-0.9, 0, 0)
          r.rHand.current.rotation.set(0, 0, -0.5 + pour * 3)
          r.lArm.current.rotation.set(-0.6, 0, 0.35)
          r.lElbow.current.rotation.set(-1.0, 0, 0)
          r.head.current.rotation.set(0.38, 0.05, 0)
        }}
      />
      <Person
        position={[12.78, 0, -1.05]} rotation={[0, -0.55, 0]}
        top="#f4ece0" apron="#2b180e" hair="#1a110b" skin="#b98462" beard cap="#4a2c1a" pants="#2b180e"
        animate={(r, t) => {
          const k = (Math.sin(t * 0.6) + 1) / 2
          r.rArm.current.rotation.set(-1.0 - k * 0.15, 0, -0.18)
          r.rElbow.current.rotation.set(-0.7 + k * 0.2, 0, 0)
          r.lArm.current.rotation.set(-0.7, 0, 0.2 + k * 0.05)
          r.lElbow.current.rotation.set(-0.9, 0, 0)
          r.head.current.rotation.set(0.3, Math.sin(t * 0.35) * 0.2, 0)
        }}
      />

      {/* menu board */}
      <group position={[10.4, 2.35, -3.15]}>
        <mesh>
          <planeGeometry args={[1.8, 0.9]} />
          <meshStandardMaterial color="#1f150f" roughness={0.9} />
        </mesh>
        {COFFEES.map((c, i) => (
          <mesh key={c.id} position={[i % 2 ? 0.42 : -0.42, 0.28 - Math.floor(i / 2) * 0.17, 0.005]}>
            <planeGeometry args={[0.6, 0.03]} />
            <meshBasicMaterial color={c.id === coffeeId ? '#e2a865' : '#d9c9b0'} />
          </mesh>
        ))}
        <mesh position={[0, 0, -0.01]}>
          <planeGeometry args={[1.9, 1.0]} />
          <meshStandardMaterial color="#c4864a" metalness={0.6} roughness={0.35} />
        </mesh>
      </group>
      {/* coffee sacks */}
      {[[14.0, -2.6], [14.5, -2.3], [8.2, -2.6]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.3, z]} scale={[1, 1.3, 0.8]} castShadow>
          <sphereGeometry args={[0.3, 16, 12]} />
          <meshStandardMaterial color="#a88a62" roughness={1} flatShading />
        </mesh>
      ))}
    </group>
  )
}
