import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { scroll, useCafe } from '../store/useCafe'

gsap.registerPlugin(ScrollTrigger)

const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

// Turns page scroll into one continuous "chapter" value for the 2D camera.
// On a desktop mouse or trackpad, one flick of the wheel glides to the next
// chapter, so you never have to scroll many times to get somewhere.
export default function ScrollDirector() {
  const reduced = useCafe((s) => s.reducedMotion)
  useEffect(() => {
    const sections = gsap.utils.toArray('[data-chapter]')
    const proxy = { chapter: 0, target: 0 }
    // chapter = index of the section at the top of the screen + how far through it we are
    let geo = []
    const measure = () => { geo = sections.map((el) => [el.offsetTop, el.offsetHeight]) }
    const chapterAt = (y) => {
      let i = 0
      while (i < geo.length - 1 && y >= geo[i + 1][0] - 0.5) i++
      const [top, h] = geo[i] || [0, 1]
      return i + Math.min(0.9999, Math.max(0, (y - top) / h))
    }
    const all = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onRefresh: (self) => { measure(); proxy.target = chapterAt(window.scrollY); scroll.progress = self.progress },
      onUpdate: (self) => { scroll.progress = self.progress; proxy.target = chapterAt(self.scroll()) },
    })
    measure()
    proxy.target = proxy.chapter = chapterAt(window.scrollY)
    const tick = (_, dtMs) => {
      const k = reduced ? 1 : 1 - Math.exp(-(Math.min(dtMs, 100) / 1000) * 9)
      proxy.chapter += (proxy.target - proxy.chapter) * k
      scroll.chapter = proxy.chapter
    }
    gsap.ticker.add(tick)

    const ctx = gsap.context(() => {
      gsap.fromTo('.finale-veil', { opacity: 0 }, {
        opacity: 1, ease: 'none',
        scrollTrigger: { trigger: '.chapter-finale', start: 'top bottom', end: 'top top', scrub: true },
      })
    })

    // ── chapter stepping ──────────────────────────────────────────────
    // Each chapter has a "top" (everything in place) and a "hold end" (the
    // moment the next chapter starts to slide in). Nothing changes between
    // the two, so the glide skips that part and only animates real motion.
    const maxY = () => document.documentElement.scrollHeight - innerHeight
    const marks = () => sections.map((el, i) => {
      const top = el.offsetTop
      const hold = i === 0 ? top : Math.max(top, top + el.offsetHeight - innerHeight)
      return { top: Math.min(top, maxY()), hold: Math.min(hold, maxY()) }
    })
    let anim = null
    let quietUntil = 0
    const jump = (y) => window.scrollTo({ top: y, behavior: 'instant' })
    const glide = (from, to, after) => {
      if (anim) cancelAnimationFrame(anim.raf)
      if (from !== window.scrollY) jump(from)
      const dist = Math.abs(to - from)
      if (reduced || dist < 2) { jump(after ?? to); anim = null; return }
      const dur = Math.min(1500, Math.max(850, dist / innerHeight * 700))
      const t0 = performance.now()
      anim = { raf: 0 }
      const step = (now) => {
        const t = Math.min(1, (now - t0) / dur)
        jump(from + (to - from) * easeInOut(t))
        if (t < 1) anim.raf = requestAnimationFrame(step)
        else { if (after != null) jump(after); anim = null; quietUntil = performance.now() + 120 }
      }
      anim.raf = requestAnimationFrame(step)
    }
    const indexAt = (m, y) => {
      let i = 0
      while (i < m.length - 1 && y >= m[i + 1].top - 2) i++
      return i
    }
    const go = (dir) => {
      const m = marks()
      const y = window.scrollY
      const i = indexAt(m, y)
      if (dir > 0) {
        if (i >= m.length - 1) return false
        glide(Math.max(y, m[i].hold), m[i + 1].top)
      } else {
        if (y > m[i].top + 2) {
          if (y > m[i].hold + 2) glide(y, m[i].hold, m[i].top)
          else glide(y, m[i].top)
        } else {
          if (i === 0) return false
          glide(y, m[i - 1].hold, m[i - 1].top)
        }
      }
      return true
    }
    const goTo = (index) => {
      const m = marks()
      const y = window.scrollY
      const i = indexAt(m, y)
      if (index > i) glide(Math.max(y, m[i].hold), m[index].top)
      else glide(y, m[index].hold, m[index].top)
    }

    const canScrollInside = (el, dy, dx) => {
      for (; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
        const cs = getComputedStyle(el)
        if (Math.abs(dy) >= Math.abs(dx) && /(auto|scroll)/.test(cs.overflowY) && el.scrollHeight > el.clientHeight + 1) {
          if ((dy > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1) || (dy < 0 && el.scrollTop > 0)) return true
        }
        if (Math.abs(dx) > Math.abs(dy) && /(auto|scroll)/.test(cs.overflowX) && el.scrollWidth > el.clientWidth + 1) return true
      }
      return false
    }
    const blocked = () => document.querySelector('.drawer')

    const onWheel = (e) => {
      if (e.ctrlKey || blocked()) return
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
      if (canScrollInside(e.target, e.deltaY, e.deltaX)) return
      e.preventDefault()
      const now = performance.now()
      // swallow the rest of a flick (trackpad momentum) while gliding
      if (anim || now < quietUntil) { quietUntil = Math.max(quietUntil, now + 140); return }
      if (Math.abs(e.deltaY) < 4) return
      go(Math.sign(e.deltaY))
    }
    const onKey = (e) => {
      if (blocked() || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return
      const tag = (e.target.tagName || '').toLowerCase()
      if (['input', 'textarea', 'select'].includes(tag) || e.target.isContentEditable) return
      const down = ['PageDown', 'ArrowDown'].includes(e.key) || (e.key === ' ' && !e.shiftKey && tag !== 'button')
      const up = ['PageUp', 'ArrowUp'].includes(e.key) || (e.key === ' ' && e.shiftKey && tag !== 'button')
      if (!down && !up) return
      if (anim) { e.preventDefault(); return }
      if (go(down ? 1 : -1)) e.preventDefault()
    }
    // in-page links (nav, scroll cue, back to top) glide the same way
    const onClick = (e) => {
      const a = e.target.closest && e.target.closest('a[href^="#"]')
      if (!a) return
      const index = sections.findIndex((s) => '#' + s.id === a.getAttribute('href'))
      if (index < 0) return
      e.preventDefault()
      goTo(index)
      history.replaceState(null, '', a.getAttribute('href'))
    }
    const stop = () => { if (anim) { cancelAnimationFrame(anim.raf); anim = null } }
    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKey)
    window.addEventListener('touchstart', stop, { passive: true })
    document.addEventListener('click', onClick)

    ScrollTrigger.refresh()
    return () => {
      stop()
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('touchstart', stop)
      document.removeEventListener('click', onClick)
      all.kill()
      gsap.ticker.remove(tick)
      ctx.revert()
    }
  }, [reduced])
  return null
}
