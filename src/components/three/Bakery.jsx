import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import Cookie3D from './Cookie3D'
import Person from './Person'
import Steam from './Steam'
import { COOKIES } from '../../data/cookies'
import { useCafe } from '../../store/useCafe'
import { woodTexture, seeded } from './utils'
import { getLogoTexture } from './logoTexture'

const byId = Object.fromEntries(COOKIES.map((c) => [c.id, c]))
const TOP = 0.95 // counter top height

function Crumbs({ count = 90, center = [0, TOP, 0.55], radius = 0.28, color = '#b77a42' }) {
  const ref = useRef()
  useLayoutEffect(() => {
    const rnd = seeded(7)
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler()
    for (let i = 0; i < count; i++) {
      const a = rnd() * Math.PI * 2, r = 0.05 + Math.pow(rnd(), 0.7) * radius
      const s = 0.002 + rnd() * 0.007
      e.set(rnd() * 3, rnd() * 3, rnd() * 3); q.setFromEuler(e)
      m.compose(new THREE.Vector3(center[0] + Math.cos(a) * r, center[1] + s * 0.5, center[2] + Math.sin(a) * r * 0.7), q, new THREE.Vector3(s, s * 0.7, s))
      ref.current.setMatrixAt(i, m)
      ref.current.setColorAt(i, new THREE.Color(rnd() > 0.8 ? '#3a2015' : color).offsetHSL(0, 0, (rnd() - 0.5) * 0.1))
    }
    ref.current.instanceMatrix.needsUpdate = true
    ref.current.instanceColor.needsUpdate = true
  }, [count, center, radius, color])
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]} receiveShadow>
      <dodecahedronGeometry args={[1, 0]} />
      <meshStandardMaterial roughness={0.9} />
    </instancedMesh>
  )
}

function KraftBag({ position, rotation = [0, 0, 0], scale = 1 }) {
  const logo = useMemo(() => getLogoTexture(), [])
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh position={[0, 0.11, 0]} castShadow>
        <boxGeometry args={[0.13, 0.22, 0.075]} />
        <meshStandardMaterial color="#b98a5a" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.235, 0]} rotation={[0.25, 0, 0]} castShadow>
        <boxGeometry args={[0.13, 0.04, 0.05]} />
        <meshStandardMaterial color="#a67a4d" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.2, 0.039]}>
        <circleGeometry args={[0.028, 32]} />
        <meshStandardMaterial map={logo} roughness={0.5} />
      </mesh>
    </group>
  )
}

function Bowl({ position }) {
  return (
    <group position={position}>
      <mesh castShadow>
        <sphereGeometry args={[0.16, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
        <meshStandardMaterial color="#e9e2d6" roughness={0.25} metalness={0.1} side={2} />
      </mesh>
      {/* dough */}
      <mesh position={[0, -0.06, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.145, 32]} />
        <meshStandardMaterial color="#d8b07a" roughness={0.9} />
      </mesh>
      <mesh position={[0.03, -0.05, 0.02]} scale={[1, 0.4, 1]}>
        <sphereGeometry args={[0.07, 16, 12]} />
        <meshStandardMaterial color="#d3a86f" roughness={0.9} />
      </mesh>
    </group>
  )
}

function Whisk() {
  return (
    <group rotation={[1.85, 0, 0]}>
      <mesh position={[0, -0.06, 0]}>
        <cylinderGeometry args={[0.012, 0.014, 0.12, 10]} />
        <meshStandardMaterial color="#4a2c1a" roughness={0.6} />
      </mesh>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[0, -0.18, 0]} rotation={[0, (i * Math.PI) / 4, 0]} scale={[1, 1.9, 1]}>
          <torusGeometry args={[0.035, 0.0025, 6, 24]} />
          <meshStandardMaterial color="#d9d9d9" metalness={0.9} roughness={0.2} />
        </mesh>
      ))}
    </group>
  )
}

function Tray({ cookieId }) {
  const featured = byId[cookieId] || COOKIES[0]
  const others = [COOKIES[1], COOKIES[3], COOKIES[4], COOKIES[7]]
  return (
    <group>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.46, 0.015, 0.3]} />
        <meshStandardMaterial color="#9aa0a6" metalness={0.8} roughness={0.35} />
      </mesh>
      <Cookie3D cookie={featured} radius={0.065} position={[0, 0.01, 0]} />
      {others.map((c, i) => (
        <Cookie3D key={c.id} cookie={c} radius={0.05} position={[i < 2 ? -0.16 : 0.16, 0.01, i % 2 ? 0.07 : -0.07]} rotation={[0, i, 0]} />
      ))}
    </group>
  )
}

export default function Bakery({ isMobile }) {
  const cookieId = useCafe((s) => s.cookieId)
  const counterTop = useMemo(() => woodTexture('#8a5a35'), [])
  const hero = useRef()
  const reduced = useCafe((s) => s.reducedMotion)

  useFrame((state) => {
    if (hero.current && !reduced) {
      const t = state.clock.elapsedTime
      hero.current.rotation.y = t * 0.08
      hero.current.position.y = TOP + 0.045 + Math.sin(t * 1.2) * 0.002
    }
  })

  const rack = [COOKIES[2], COOKIES[5], COOKIES[6], COOKIES[3], COOKIES[4], COOKIES[1]]

  return (
    <group>
      {/* ── front counter ───────────────────────────── */}
      <mesh position={[0.5, TOP / 2 - 0.015, 0.6]} castShadow receiveShadow>
        <boxGeometry args={[4.2, TOP - 0.03, 0.7]} />
        <meshStandardMaterial color="#f1e6d6" roughness={0.8} />
      </mesh>
      {[-1.2, -0.2, 0.8, 1.8].map((x) => (
        <mesh key={x} position={[x + 0.5, TOP / 2, 0.955]}>
          <boxGeometry args={[0.9, 0.6, 0.01]} />
          <meshStandardMaterial color="#e6d6bf" roughness={0.8} />
        </mesh>
      ))}
      <mesh position={[0.5, TOP - 0.015, 0.6]} castShadow receiveShadow>
        <boxGeometry args={[4.3, 0.03, 0.78]} />
        <meshStandardMaterial map={counterTop} roughness={0.5} />
      </mesh>

      {/* hero plate: the first close-up */}
      <mesh position={[0, TOP + 0.008, 0.55]} receiveShadow castShadow>
        <cylinderGeometry args={[0.2, 0.17, 0.016, 64]} />
        <meshStandardMaterial color="#f7f1e7" roughness={0.3} />
      </mesh>
      <Cookie3D cookie={COOKIES[0]} radius={0.095} position={[0.03, TOP + 0.017, 0.5]} rotation={[0.04, 1, 0]} />
      <Cookie3D cookie={COOKIES[0]} radius={0.092} position={[-0.05, TOP + 0.017, 0.6]} rotation={[-0.05, 2.4, 0.03]} />
      <group ref={hero} position={[0, TOP + 0.045, 0.56]} rotation={[0.08, 0, 0.05]}>
        <Cookie3D cookie={COOKIES[0]} radius={0.1} />
      </group>
      <Cookie3D cookie={COOKIES[1]} radius={0.09} position={[-0.32, TOP, 0.62]} rotation={[0, 0.6, 0]} />
      <Cookie3D cookie={COOKIES[3]} radius={0.085} position={[0.3, TOP, 0.7]} rotation={[0, 2, 0]} />
      <Crumbs />
      <Steam position={[0, TOP + 0.09, 0.56]} count={6} height={0.18} size={0.05} opacity={0.12} />

      {/* cooling rack with the range */}
      <group position={[1.0, TOP + 0.02, 0.6]}>
        <mesh>
          <boxGeometry args={[0.7, 0.008, 0.42]} />
          <meshStandardMaterial color="#cfcfcf" metalness={0.9} roughness={0.3} wireframe />
        </mesh>
        {rack.map((c, i) => (
          <Cookie3D key={c.id + i} cookie={c} radius={0.07} position={[-0.22 + (i % 3) * 0.22, 0.005, i < 3 ? -0.1 : 0.1]} rotation={[0, i * 1.3, 0]} />
        ))}
      </group>
      {/* packaged bags on display */}
      <KraftBag position={[1.9, TOP, 0.55]} rotation={[0, -0.3, 0]} />
      <KraftBag position={[2.08, TOP, 0.7]} rotation={[0, 0.2, 0]} scale={0.9} />
      <KraftBag position={[2.25, TOP, 0.5]} rotation={[0, -0.1, 0]} />

      {/* ── prep island + bakers ────────────────────── */}
      <mesh position={[1.6, TOP / 2, -0.95]} castShadow receiveShadow>
        <boxGeometry args={[1.7, TOP, 0.62]} />
        <meshStandardMaterial color="#6b4126" roughness={0.7} />
      </mesh>
      <mesh position={[1.6, TOP + 0.01, -0.95]} receiveShadow>
        <boxGeometry args={[1.76, 0.02, 0.66]} />
        <meshStandardMaterial color="#efe9df" roughness={0.35} />
      </mesh>
      <Bowl position={[1.68, TOP + 0.17, -1.03]} />
      {!isMobile && <Sparkles position={[1.68, TOP + 0.3, -1.0]} count={18} scale={[0.4, 0.4, 0.4]} size={1.6} speed={0.35} color="#fff7ea" opacity={0.6} />}
      {/* tray of dough balls */}
      <group position={[1.05, TOP + 0.02, -0.92]}>
        <mesh receiveShadow>
          <boxGeometry args={[0.44, 0.01, 0.32]} />
          <meshStandardMaterial color="#2f2f2f" metalness={0.6} roughness={0.5} />
        </mesh>
        {Array.from({ length: 6 }, (_, i) => (
          <mesh key={i} position={[-0.14 + (i % 3) * 0.14, 0.03, i < 3 ? -0.07 : 0.07]} scale={[1, 0.75, 1]} castShadow>
            <sphereGeometry args={[0.04, 16, 12]} />
            <meshStandardMaterial color="#d6aa72" roughness={0.9} />
          </mesh>
        ))}
      </group>
      {/* rolling pin + flour */}
      <mesh position={[2.25, TOP + 0.04, -0.85]} rotation={[0, 0.4, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.4, 16]} />
        <meshStandardMaterial color="#c89a68" roughness={0.6} />
      </mesh>
      <mesh position={[2.2, TOP + 0.021, -1.05]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.15, 24]} />
        <meshStandardMaterial color="#fbf7f0" roughness={1} transparent opacity={0.85} />
      </mesh>

      {/* Baker: whisking cookie dough */}
      <Person
        position={[1.62, 0, -1.5]}
        top="#f4ead9" apron="#4a2c1a" hijab="#7a3e2c" skin="#d1a27c" pants="#3a2618"
        rightHand={<Whisk />}
        animate={(r, t) => {
          const w = t * 7
          r.rArm.current.rotation.set(-0.78 + Math.sin(w) * 0.07, 0, -0.32 + Math.cos(w) * 0.09)
          r.rElbow.current.rotation.set(-1.05 + Math.sin(w) * 0.05, 0, 0)
          r.lArm.current.rotation.set(-0.55, 0, 0.42)
          r.lElbow.current.rotation.set(-1.15, 0, 0)
          r.head.current.rotation.set(0.32 + Math.sin(t * 0.7) * 0.03, Math.sin(t * 0.4) * 0.12, 0)
          r.torso.current.rotation.y = Math.sin(w) * 0.015
        }}
      />
      {/* Owner: presenting a tray of fresh cookies */}
      <Person
        position={[3.05, 0, -0.95]} rotation={[0, -0.35, 0]}
        top="#2b2420" apron="#e9d3b4" hair="#16100b" skin="#c08b68" beard glasses pants="#1f1712"
        animate={(r, t) => {
          r.rArm.current.rotation.set(-0.58, 0, -0.14)
          r.lArm.current.rotation.set(-0.58, 0, 0.14)
          r.rElbow.current.rotation.set(-1.28, 0, 0)
          r.lElbow.current.rotation.set(-1.28, 0, 0)
          r.head.current.rotation.set(0.05, Math.sin(t * 0.45) * 0.4 - 0.15, Math.sin(t * 0.3) * 0.03)
          r.root.current.position.y = Math.abs(Math.sin(t * 0.9)) * 0.004
        }}
      />
      <group position={[3.05, 0, -0.95]} rotation={[0, -0.35, 0]}>
        <group position={[0, 1.2, 0.43]}>
          <Tray cookieId={cookieId} />
        </group>
      </group>

      {/* oven on the back wall */}
      <group position={[0.4, 0, -2.85]}>
        <mesh position={[0, 0.9, 0]} castShadow>
          <boxGeometry args={[1.3, 1.8, 0.6]} />
          <meshStandardMaterial color="#2f2a27" metalness={0.5} roughness={0.4} />
        </mesh>
        {[0.55, 1.3].map((y) => (
          <group key={y} position={[0, y, 0.305]}>
            <mesh>
              <planeGeometry args={[0.9, 0.36]} />
              <meshBasicMaterial color="#d9702a" toneMapped={false} />
            </mesh>
            <mesh position={[0, 0.27, 0.02]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.015, 0.015, 0.9, 8]} />
              <meshStandardMaterial color="#d0d0d0" metalness={1} roughness={0.2} />
            </mesh>
          </group>
        ))}
        <pointLight position={[0, 0.9, 0.6]} color="#ff8a2a" intensity={2.5} distance={2.5} />
        <Steam position={[0, 1.82, 0.1]} count={6} height={0.5} size={0.18} opacity={0.12} />
      </group>
    </group>
  )
}
