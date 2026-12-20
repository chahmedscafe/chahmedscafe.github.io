import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

// Horizontal, swipeable, snap-scrolling rail with arrow buttons.
export function Rail({ label, children, className = '' }) {
  const ref = useRef()
  const scrollBy = (dir) => {
    const el = ref.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: 'smooth' })
  }
  return (
    <div className={`rail ${className}`}>
      <div className="rail-track" ref={ref} role="listbox" aria-label={label}>
        {children}
      </div>
      <div className="rail-arrows">
        <button className="icon-btn" onClick={() => scrollBy(-1)} aria-label="Scroll left">←</button>
        <button className="icon-btn" onClick={() => scrollBy(1)} aria-label="Scroll right">→</button>
      </div>
    </div>
  )
}

// A card that tilts toward the pointer for a tactile 3D feel.
export function TiltCard({ selected, onSelect, children, label, className = '' }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [14, -14]), { stiffness: 200, damping: 18 })
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-16, 16]), { stiffness: 200, damping: 18 })
  return (
    <motion.button
      type="button"
      role="option"
      aria-selected={selected}
      aria-label={label}
      className={`tilt-card ${selected ? 'is-selected' : ''} ${className}`}
      onClick={onSelect}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - r.left) / r.width - 0.5)
        y.set((e.clientY - r.top) / r.height - 0.5)
      }}
      onPointerLeave={() => { x.set(0); y.set(0) }}
      whileTap={{ scale: 0.96 }}
      style={{ rotateX: rx, rotateY: ry }}
    >
      {children}
    </motion.button>
  )
}
