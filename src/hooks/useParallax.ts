import { useEffect, type RefObject } from 'react'

/** Subtle scroll parallax. Disabled when the user prefers reduced motion. */
export function useParallax(ref: RefObject<HTMLElement>, speed = 0.14) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const update = () => {
      raf = 0
      const el = ref.current
      if (!el) return
      const y = Math.min(window.scrollY, window.innerHeight * 1.3)
      el.style.transform = `translate3d(0, ${y * speed}px, 0)`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [ref, speed])
}
