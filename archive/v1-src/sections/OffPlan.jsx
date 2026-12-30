import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, useGSAP, MOTION } from '../lib/gsap'
import { priceLabel, properties } from '../data/properties'
import Reveal from '../components/Reveal'
import PlanBar from '../components/PlanBar'

const launches = properties.filter((p) => p.status === 'off-plan')

export default function OffPlan() {
  const root = useRef(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION, () => {
      gsap.utils.toArray('.plan').forEach((plan) => {
        gsap.from(plan, {
          clipPath: 'inset(0 100% 0 0)', duration: 1.5, ease: 'power3.inOut',
          scrollTrigger: { trigger: plan, start: 'top 90%', once: true },
        })
      })
    })
  }, { scope: root })

  return (
    <section className="offplan section" ref={root}>
      <div className="wrap">
        <div className="offplan-head">
          <Reveal>New developments, and when you pay for them</Reveal>
          <p>Off-plan homes are bought in stages. We compare the payment schedule and the developer’s record before we compare the brochure.</p>
        </div>
        <ul className="launches">
          {launches.map((p) => (
            <li key={p.slug}>
              <Link to={`/properties/${p.slug}`}>
                <div className="launch-name"><h3>{p.title}</h3><p>{p.community}</p></div>
                <div className="launch-facts"><p>{priceLabel(p)}</p><p>Handover {p.handover}</p></div>
                <PlanBar plan={p.plan} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
