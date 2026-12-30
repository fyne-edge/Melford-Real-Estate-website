import { useEffect, useState } from 'react'
import { gsap, ScrollTrigger, useGSAP, MOTION, SCRUB } from './gsap'

/* Elements marked data-rise float up softly as they enter the screen. */
export function useRise(scope, key) {
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION, () => {
      const items = gsap.utils.toArray('[data-rise]')
      if (!items.length) return
      gsap.set(items, { autoAlpha: 0, y: 44 })
      ScrollTrigger.batch(items, {
        start: 'top 90%',
        once: true,
        onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 1.4, stagger: 0.09, ease: 'expo.out', clearProps: 'transform,opacity,visibility' }),
      })
    })
  }, { scope, dependencies: [key], revertOnUpdate: true })
}

/* Photographs move a little slower than the frame around them. */
export function useDrift(scope, selector, amount = 6) {
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION, () => {
      gsap.utils.toArray(selector).forEach((img) => {
        gsap.set(img, { scale: 1 + (amount * 2.2) / 100 })
        gsap.fromTo(img, { yPercent: -amount }, {
          yPercent: amount, ease: 'none',
          scrollTrigger: { trigger: img.parentNode, start: 'top bottom', end: 'bottom top', scrub: SCRUB },
        })
      })
    })
  }, { scope })
}

/* True once the element is within about a screen and a half. Browsers do not lazy-load photos that are
   clipped away or scrolled out sideways, so those are requested here, before they are needed. */
export function useNear(ref) {
  const [near, setNear] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setNear(true)
      observer.disconnect()
    }, { rootMargin: '150% 0px' })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref])
  return near
}

/* Mouse dragging with momentum for a horizontal rail. Touch and trackpads keep their native scrolling. */
export function useDragRail(ref) {
  useEffect(() => {
    const el = ref.current
    let down = false, moved = false, startX = 0, startLeft = 0, lastX = 0, lastT = 0, velocity = 0

    const move = (e) => {
      if (!down) return
      const dx = e.clientX - startX
      if (!moved && Math.abs(dx) < 6) return
      if (!moved) {
        moved = true
        el.classList.add('is-dragging')
      }
      const now = performance.now()
      velocity = 0.75 * ((e.clientX - lastX) / Math.max(1, now - lastT)) + 0.25 * velocity
      lastX = e.clientX
      lastT = now
      el.scrollLeft = startLeft - dx
    }
    const up = () => {
      if (!down) return
      down = false
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
      el.classList.remove('is-dragging')
      if (!moved) return
      if (performance.now() - lastT > 90) velocity = 0
      glideRail(el, el.scrollLeft - velocity * 420)
    }
    const press = (e) => {
      moved = false
      if (e.pointerType !== 'mouse' || e.button !== 0) return
      gsap.killTweensOf(el)
      down = true
      startX = lastX = e.clientX
      startLeft = el.scrollLeft
      lastT = performance.now()
      velocity = 0
      window.addEventListener('pointermove', move)
      window.addEventListener('pointerup', up)
      window.addEventListener('pointercancel', up)
    }
    // Letting go over a card must not open it.
    const click = (e) => {
      if (!moved) return
      e.preventDefault()
      e.stopPropagation()
      moved = false
    }
    const stop = (e) => e.preventDefault()
    const interrupt = () => gsap.killTweensOf(el)

    el.addEventListener('pointerdown', press)
    el.addEventListener('click', click, true)
    el.addEventListener('dragstart', stop)
    el.addEventListener('wheel', interrupt, { passive: true })
    return () => {
      up()
      gsap.killTweensOf(el)
      el.removeEventListener('pointerdown', press)
      el.removeEventListener('click', click, true)
      el.removeEventListener('dragstart', stop)
      el.removeEventListener('wheel', interrupt)
    }
  }, [ref])
}

/* Glide to the card nearest to x. */
export function glideRail(el, x) {
  const max = el.scrollWidth - el.clientWidth
  const first = el.children[0].offsetLeft
  const stops = [...el.children].map((c) => Math.min(max, c.offsetLeft - first))
  const target = gsap.utils.snap([...stops, max], Math.max(0, Math.min(max, x)))
  if (!window.matchMedia(MOTION).matches) {
    el.scrollLeft = target
    return
  }
  gsap.to(el, { scrollLeft: target, duration: 1.1, ease: 'expo.out', overwrite: true })
}
