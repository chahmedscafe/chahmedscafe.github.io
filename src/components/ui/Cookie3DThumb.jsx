import { useEffect, useRef } from 'react'
import { registerCookieView } from '../three/cookieRenderer'
import CookieArt from './CookieArt'

// A real 3D cookie inside a carousel card (falls back to the drawn cookie).
export default function Cookie3DThumb({ cookie, hover, selected, size = 120 }) {
  const canvas = useRef()
  const view = useRef({})
  useEffect(() => {
    view.current.canvas = canvas.current
    view.current.cookie = cookie
    const unregister = registerCookieView(view.current)
    const io = new IntersectionObserver(([e]) => { view.current.visible = e.isIntersecting }, { threshold: 0 })
    io.observe(canvas.current)
    return () => { unregister(); io.disconnect() }
  }, [cookie])
  useEffect(() => { view.current.hover = hover; view.current.selected = selected }, [hover, selected])
  return (
    <div className="cookie3d" style={{ width: size, height: size }}>
      <CookieArt cookie={cookie} size={size * 0.8} className="cookie3d-fallback" />
      <canvas ref={canvas} width={size * 2} height={size * 2} style={{ width: size, height: size }} />
    </div>
  )
}
