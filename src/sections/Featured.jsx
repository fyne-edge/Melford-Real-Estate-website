import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap, useGSAP, MOTION } from '../lib/gsap'
import { glideRail, useDragRail, useNear } from '../lib/motion'
import { properties, statuses } from '../data/properties'
import PropertyCard from '../components/PropertyCard'
import Reveal from '../components/Reveal'
import { Arrow } from '../components/Icons'

export default function Featured() {
  const root = useRef(null)
  const rail = useRef(null)
  const [status, setStatus] = useState('buy')

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION, () => {
      gsap.from('.featured .card', {
        autoAlpha: 0, x: 90, duration: 1.5, stagger: 0.1, ease: 'expo.out', clearProps: 'all',
        scrollTrigger: { trigger: rail.current, start: 'top 85%', once: true },
      })
    })
  }, { scope: root, dependencies: [status], revertOnUpdate: true })

  useDragRail(rail)
  const near = useNear(rail)
  const slide = (by) => glideRail(rail.current, rail.current.scrollLeft + by * (rail.current.querySelector('.card').offsetWidth + 24))

  return (
    <section className="featured section" ref={root}>
      <div className="wrap head">
        <Reveal>Prefer a home that is finished?</Reveal>
        <p data-rise>Ready to move into or to let from the first month. Sample listings for now.</p>
      </div>
      <div className="wrap featured-bar" data-rise>
        <div className="tabs" role="group" aria-label="Listing type">
          {statuses.filter((s) => s.id !== 'off-plan').map((s) => (
            <button key={s.id} type="button" aria-pressed={status === s.id} onClick={() => { setStatus(s.id); rail.current.scrollLeft = 0 }}>{s.label}</button>
          ))}
        </div>
        <div className="arrows">
          <button type="button" aria-label="Previous homes" onClick={() => slide(-1)}><Arrow back /></button>
          <button type="button" aria-label="More homes" onClick={() => slide(1)}><Arrow /></button>
        </div>
      </div>
      <div className="carousel" ref={rail}>
        {properties.filter((p) => p.status === status).map((p) => <PropertyCard key={p.slug} property={p} sizes="(min-width: 900px) 30vw, 80vw" eager={near} />)}
        <Link className="see-all" to={`/properties?status=${status}`}>See all<Arrow /></Link>
      </div>
    </section>
  )
}
