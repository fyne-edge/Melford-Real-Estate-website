import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, useGSAP, MOTION } from '../lib/gsap'
import Picture from '../components/Picture'
import Reveal from '../components/Reveal'

export default function Sell() {
  const root = useRef(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION, () => {
      gsap.fromTo('.sell-frame', { clipPath: 'inset(14% 18% 14% 18%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top 85%', end: 'top top', scrub: true },
      })
      gsap.fromTo('.sell-frame img', { scale: 1.18 }, {
        scale: 1, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: true },
      })
    })
  }, { scope: root })

  return (
    <section className="sell" ref={root}>
      <div className="sell-frame"><Picture name="villa-terrace" /></div>
      <div className="sell-body wrap">
        <Reveal>Selling a home in Dubai?</Reveal>
        <p>We will tell you what it should sell for, how long it should take, and who is likely to buy it.</p>
        <Link className="btn btn-light" to="/contact?about=selling">Request a valuation</Link>
      </div>
    </section>
  )
}
