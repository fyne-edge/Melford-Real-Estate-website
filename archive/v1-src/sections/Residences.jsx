import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, ScrollTrigger, useGSAP, DESKTOP_MOTION } from '../lib/gsap'
import { scrollToY } from '../lib/smoothScroll'
import { properties } from '../data/properties'
import PropertyCard from '../components/PropertyCard'
import Reveal from '../components/Reveal'

const featured = properties.filter((p) => p.status === 'buy')

export default function Residences() {
  const root = useRef(null)
  const track = useRef(null)
  const trigger = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(DESKTOP_MOTION, () => {
      const distance = () => track.current.scrollWidth - document.documentElement.clientWidth
      root.current.classList.add('is-pinned')
      const tween = gsap.to(track.current, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: '.rail-pin', pin: true, scrub: true, start: 'top top',
          end: () => `+=${distance()}`, invalidateOnRefresh: true, anticipatePin: 1,
        },
      })
      trigger.current = tween.scrollTrigger
      gsap.utils.toArray('.card-media img', track.current).forEach((img) => {
        gsap.fromTo(img, { xPercent: -5 }, {
          xPercent: 5, ease: 'none',
          scrollTrigger: { trigger: img.parentNode, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
        })
      })
      return () => {
        trigger.current = null
        root.current?.classList.remove('is-pinned')
      }
    })
  }, { scope: root })

  // While pinned, tabbing to an off-screen card has to move the page rather than the clipped rail.
  function onFocus(e) {
    const st = trigger.current
    const card = e.target.closest('.card, .rail-end')
    if (!st || !card || !e.target.matches(':focus-visible')) return
    root.current.querySelector('.rail-pin').scrollLeft = 0
    const left = Math.max(0, card.offsetLeft - window.innerWidth * 0.2)
    scrollToY(st.start + Math.min(left, st.end - st.start))
    ScrollTrigger.update()
  }

  return (
    <section className="rail" ref={root} onFocus={onFocus}>
      <div className="rail-pin">
        <div className="rail-track" ref={track}>
          <div className="rail-intro">
            <Reveal>Homes we would buy ourselves</Reveal>
            <p>A short list, changed as homes sell. These are sample listings.</p>
          </div>
          {featured.map((p) => <PropertyCard key={p.slug} property={p} sizes="(min-width: 900px) 50vw, 82vw" />)}
          <Link className="rail-end" to="/properties?status=buy"><span className="link">View all homes for sale</span></Link>
        </div>
      </div>
    </section>
  )
}
