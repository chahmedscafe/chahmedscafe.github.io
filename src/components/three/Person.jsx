import { forwardRef, useImperativeHandle, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useCafe } from '../../store/useCafe'

// A stylised, sculpted figure built from primitives. Each limb is a
// pivot group, so poses are just rotations applied in `animate`.
function Arm({ side, sleeve, skin, armRef, elbowRef, handRef, children }) {
  return (
    <group ref={armRef} position={[0.215 * side, 1.37, 0]}>
      <mesh position={[0, -0.14, 0]} castShadow>
        <capsuleGeometry args={[0.052, 0.2, 6, 12]} />
        <meshStandardMaterial color={sleeve} roughness={0.85} />
      </mesh>
      <group ref={elbowRef} position={[0, -0.29, 0]}>
        <mesh position={[0, -0.12, 0]} castShadow>
          <capsuleGeometry args={[0.042, 0.18, 6, 12]} />
          <meshStandardMaterial color={sleeve} roughness={0.85} />
        </mesh>
        <group ref={handRef} position={[0, -0.27, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.045, 16, 12]} />
            <meshStandardMaterial color={skin} roughness={0.6} />
          </mesh>
          {children}
        </group>
      </group>
    </group>
  )
}

const Person = forwardRef(function Person(
  {
    skin = '#c58e66', top = '#6a4328', apron = '#f2e6d4', pants = '#2c1d14', shoes = '#1d130d',
    hair = '#1c120c', hijab = null, beard = false, glasses = false, cap = null,
    rightHand, leftHand, animate, ...props
  },
  ref,
) {
  const r = {
    root: useRef(), torso: useRef(), head: useRef(),
    lArm: useRef(), lElbow: useRef(), lHand: useRef(),
    rArm: useRef(), rElbow: useRef(), rHand: useRef(),
  }
  useImperativeHandle(ref, () => r)
  const reduced = useCafe((s) => s.reducedMotion)

  useFrame((state) => {
    const t = reduced ? 0 : state.clock.elapsedTime
    // gentle breathing
    if (r.torso.current) r.torso.current.scale.y = 1 + Math.sin(t * 1.6) * 0.008
    animate?.(r, t, reduced)
  })

  return (
    <group ref={r.root} {...props}>
      {/* legs */}
      {[-1, 1].map((s) => (
        <group key={s} position={[0.09 * s, 0, 0]}>
          <mesh position={[0, 0.45, 0]} castShadow>
            <capsuleGeometry args={[0.07, 0.72, 6, 12]} />
            <meshStandardMaterial color={pants} roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.04, 0.04]} castShadow>
            <boxGeometry args={[0.11, 0.08, 0.24]} />
            <meshStandardMaterial color={shoes} roughness={0.5} />
          </mesh>
        </group>
      ))}
      <group ref={r.torso}>
        {/* torso */}
        <mesh position={[0, 1.13, 0]} castShadow>
          <capsuleGeometry args={[0.19, 0.42, 8, 20]} />
          <meshStandardMaterial color={top} roughness={0.85} />
        </mesh>
        {/* apron */}
        <mesh position={[0, 0.98, 0.115]} rotation={[-0.06, 0, 0]} castShadow>
          <boxGeometry args={[0.36, 0.72, 0.03]} />
          <meshStandardMaterial color={apron} roughness={0.95} />
        </mesh>
        <mesh position={[0, 1.27, 0.155]}>
          <boxGeometry args={[0.07, 0.07, 0.01]} />
          <meshStandardMaterial color="#4a2c1a" />
        </mesh>
        {/* neck + head */}
        <mesh position={[0, 1.5, 0]}>
          <cylinderGeometry args={[0.05, 0.06, 0.1, 12]} />
          <meshStandardMaterial color={skin} roughness={0.6} />
        </mesh>
        <group ref={r.head} position={[0, 1.66, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.13, 32, 24]} />
            <meshStandardMaterial color={skin} roughness={0.55} />
          </mesh>
          {/* eyes */}
          {[-1, 1].map((s) => (
            <mesh key={s} position={[0.045 * s, 0.015, 0.118]}>
              <sphereGeometry args={[0.012, 10, 8]} />
              <meshStandardMaterial color="#1b110b" roughness={0.3} />
            </mesh>
          ))}
          {/* soft smile */}
          <mesh position={[0, -0.045, 0.115]} rotation={[0, 0, Math.PI]}>
            <torusGeometry args={[0.028, 0.006, 6, 16, Math.PI]} />
            <meshStandardMaterial color="#7a3e2c" />
          </mesh>
          {hijab ? (
            <>
              <mesh position={[0, 0.02, -0.01]} scale={[1.12, 1.15, 1.12]}>
                <sphereGeometry args={[0.13, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
                <meshStandardMaterial color={hijab} roughness={0.9} side={2} />
              </mesh>
              <mesh position={[0, -0.12, -0.02]} scale={[1.25, 0.9, 1.15]}>
                <sphereGeometry args={[0.12, 24, 16, 0, Math.PI * 2, Math.PI * 0.35, Math.PI * 0.5]} />
                <meshStandardMaterial color={hijab} roughness={0.9} side={2} />
              </mesh>
              <mesh position={[0, -0.2, 0]}>
                <cylinderGeometry args={[0.13, 0.21, 0.14, 24, 1, true]} />
                <meshStandardMaterial color={hijab} roughness={0.9} side={2} />
              </mesh>
            </>
          ) : (
            <mesh position={[0, 0.045, -0.015]} scale={[1.06, 0.85, 1.06]}>
              <sphereGeometry args={[0.13, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
              <meshStandardMaterial color={hair} roughness={0.95} />
            </mesh>
          )}
          {beard && (
            <mesh position={[0, -0.055, 0.03]} scale={[1, 0.9, 1]}>
              <sphereGeometry args={[0.12, 24, 16, 0, Math.PI * 2, Math.PI * 0.55, Math.PI * 0.45]} />
              <meshStandardMaterial color={hair} roughness={1} />
            </mesh>
          )}
          {glasses && (
            <group position={[0, 0.018, 0.125]}>
              {[-1, 1].map((s) => (
                <mesh key={s} position={[0.046 * s, 0, 0]}>
                  <torusGeometry args={[0.026, 0.004, 6, 20]} />
                  <meshStandardMaterial color="#111" metalness={0.5} roughness={0.3} />
                </mesh>
              ))}
              <mesh>
                <boxGeometry args={[0.04, 0.004, 0.004]} />
                <meshStandardMaterial color="#111" />
              </mesh>
            </group>
          )}
          {cap && (
            <group position={[0, 0.07, 0]}>
              <mesh>
                <sphereGeometry args={[0.137, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
                <meshStandardMaterial color={cap} roughness={0.8} />
              </mesh>
              <mesh position={[0, -0.005, 0.12]} rotation={[0.15, 0, 0]}>
                <cylinderGeometry args={[0.09, 0.09, 0.01, 20, 1, false, -Math.PI / 2, Math.PI]} />
                <meshStandardMaterial color={cap} roughness={0.8} />
              </mesh>
            </group>
          )}
        </group>
        <Arm side={-1} sleeve={top} skin={skin} armRef={r.lArm} elbowRef={r.lElbow} handRef={r.lHand}>{leftHand}</Arm>
        <Arm side={1} sleeve={top} skin={skin} armRef={r.rArm} elbowRef={r.rElbow} handRef={r.rHand}>{rightHand}</Arm>
      </group>
    </group>
  )
})

export default Person
