import { Suspense, useEffect, useRef } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { AdaptiveDpr, Environment, Lightformer, Sparkles } from '@react-three/drei'
import Room from './Room'
import Bakery from './Bakery'
import CoffeeBar from './CoffeeBar'
import CameraRig from './CameraRig'
import { useCafe } from '../../store/useCafe'

function Ready() {
  const setReady = useCafe((s) => s.setReady)
  const gl = useThree((s) => s.gl)
  useEffect(() => {
    // wait two frames so shaders are compiled before revealing
    let id = requestAnimationFrame(() => { id = requestAnimationFrame(() => setReady(true)) })
    return () => cancelAnimationFrame(id)
  }, [gl, setReady])
  return null
}

function HeroSpot() {
  const ref = useRef()
  useEffect(() => {
    ref.current.target.position.set(0, 0.95, 0.55)
    ref.current.target.updateMatrixWorld()
  }, [])
  return <spotLight ref={ref} position={[0.9, 1.9, 1.6]} angle={0.35} penumbra={0.8} intensity={6} decay={1.2} color="#ffcf94" />
}

export default function Scene() {
  const isMobile = useCafe((s) => s.isMobile)
  return (
    <Canvas
      className="scene-canvas"
      eventSource={typeof document !== 'undefined' ? document.getElementById('root') : undefined}
      eventPrefix="client"
      shadows={!isMobile}
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      camera={{ position: [0.05, 1.12, 0.86], fov: 32, near: 0.02, far: 60 }}
    >
      <color attach="background" args={['#f3e6d3']} />
      <fog attach="fog" args={['#f3e6d3', 9, 30]} />
      <hemisphereLight args={['#fff1dc', '#6b4126', 0.55]} />
      <ambientLight intensity={0.25} color="#ffe8cc" />
      <directionalLight
        position={[4, 7, 5]} intensity={1.6} color="#ffe6c4" castShadow={!isMobile}
        shadow-mapSize={[1024, 1024]} shadow-bias={-0.0004}
        shadow-camera-left={-4} shadow-camera-right={15} shadow-camera-top={5} shadow-camera-bottom={-4}
      />
      {/* warm key light on the hero cookies */}
      <HeroSpot />
      <Suspense fallback={null}>
        <Environment resolution={64} frames={1}>
          <Lightformer intensity={1.5} color="#ffe2b8" position={[0, 4, 2]} scale={[10, 3, 1]} />
          <Lightformer intensity={0.8} color="#fff4e4" position={[-5, 2, 0]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
          <Lightformer intensity={0.6} color="#c4864a" position={[5, 1, -3]} scale={[6, 2, 1]} />
        </Environment>
        <Room isMobile={isMobile} />
        <Bakery isMobile={isMobile} />
        <CoffeeBar isMobile={isMobile} />
        <Sparkles count={isMobile ? 25 : 60} scale={[16, 3, 6]} position={[6, 1.8, -0.5]} size={2} speed={0.15} opacity={0.35} color="#ffe7c2" />
        <Ready />
      </Suspense>
      <CameraRig />
      <AdaptiveDpr pixelated={false} />
    </Canvas>
  )
}
