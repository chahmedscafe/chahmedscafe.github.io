import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { scroll, useCafe } from '../store/useCafe'

gsap.registerPlugin(ScrollTrigger)

// Turns page scroll into one continuous "chapter" value for the 3D camera,
// and drives scrubbed parallax on overlay elements.
export default function ScrollDirector() {
  const reduced = useCafe((s) => s.reducedMotion)
  useEffect(() => {
    const sections = gsap.utils.toArray('[data-chapter]')
    const proxy = { chapter: 0 }
    const triggers = sections.map((el, i) =>
      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom top',
        onUpdate: (self) => {
          if (self.progress > 0 && self.progress < 1) proxy.target = i + self.progress
        },
        onEnter: () => (proxy.target = i),
        onLeaveBack: () => (proxy.target = Math.max(0, i - 0.0001)),
      }),
    )
    const all = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => { scroll.progress = self.progress },
    })
    // smooth the chapter value with GSAP's ticker (scrub feel)
    const tick = (_, dtMs) => {
      const target = proxy.target ?? 0
      const k = reduced ? 1 : 1 - Math.exp(-(Math.min(dtMs, 100) / 1000) * 7)
      proxy.chapter += (target - proxy.chapter) * k
      scroll.chapter = proxy.chapter
    }
    gsap.ticker.add(tick)

    const ctx = gsap.context(() => {
      if (reduced) return
      gsap.utils.toArray('[data-parallax]').forEach((el) => {
        const speed = parseFloat(el.dataset.parallax)
        gsap.to(el, {
          yPercent: speed * 100,
          ease: 'none',
          scrollTrigger: { trigger: el.closest('[data-chapter]'), start: 'top top', end: 'bottom top', scrub: true },
        })
      })
      // hero copy fades as the camera pulls out
      gsap.to('.hero-copy, .hero-detail', {
        opacity: 0, filter: 'blur(6px)', ease: 'none',
        scrollTrigger: { trigger: '.chapter-hero', start: '35% top', end: '75% top', scrub: true },
      })
      gsap.to('.hero-vignette', {
        opacity: 0, ease: 'none',
        scrollTrigger: { trigger: '.chapter-hero', start: 'top top', end: '60% top', scrub: true },
      })
      gsap.fromTo('.finale-veil', { opacity: 0 }, {
        opacity: 1, ease: 'none',
        scrollTrigger: { trigger: '.chapter-finale', start: 'top bottom', end: 'top top', scrub: true },
      })
    })
    ScrollTrigger.refresh()
    return () => {
      triggers.forEach((t) => t.kill())
      all.kill()
      gsap.ticker.remove(tick)
      ctx.revert()
    }
  }, [reduced])
  return null
}
