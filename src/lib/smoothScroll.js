import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, MOTION } from './gsap'

let lenis = null

export function useSmoothScroll() {
  useEffect(() => {
    if (!window.matchMedia(MOTION).matches) return
    lenis = new Lenis({ lerp: 0.075, wheelMultiplier: 1.05 })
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

export function scrollToY(y, options = {}) {
  if (lenis) lenis.scrollTo(y, { force: true, ...options })
  else window.scrollTo(0, y)
}

export function lockScroll(locked) {
  document.documentElement.classList.toggle('is-locked', locked)
  if (lenis) locked ? lenis.stop() : lenis.start()
}

/* New pages open at the top. Going back returns to where the visitor was. */
export function usePageScroll() {
  const { pathname, hash, key } = useLocation()
  const type = useNavigationType()
  const places = useRef(new Map())
  const current = useRef(key)

  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    const remember = () => places.current.set(current.current, window.scrollY)
    window.addEventListener('scroll', remember, { passive: true })
    return () => window.removeEventListener('scroll', remember)
  }, [])

  useLayoutEffect(() => {
    current.current = key
  }, [key])

  useLayoutEffect(() => {
    ScrollTrigger.refresh()
    const section = hash && document.getElementById(hash.slice(1))
    const start = section ? section.getBoundingClientRect().top + window.scrollY : 0
    const y = type === 'POP' ? places.current.get(key) ?? start : start
    lenis?.resize()
    scrollToY(y, { immediate: true })
    ScrollTrigger.update()
    // Filters change the key but not the page, and must not move it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, hash])
}
