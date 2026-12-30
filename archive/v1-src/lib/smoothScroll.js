import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, MOTION } from './gsap'

let lenis = null

export function useSmoothScroll() {
  useEffect(() => {
    if (!window.matchMedia(MOTION).matches) return
    lenis = new Lenis({ lerp: 0.12 })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenis = null
    }
  }, [])
}

export function scrollToY(y, immediate = false) {
  if (lenis) lenis.scrollTo(y, { immediate, force: true })
  else window.scrollTo(0, y)
}

export function lockScroll(locked) {
  document.documentElement.classList.toggle('is-locked', locked)
  if (lenis) locked ? lenis.stop() : lenis.start()
}
