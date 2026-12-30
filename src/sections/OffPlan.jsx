import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, useGSAP, MOTION } from '../lib/gsap'
import { useDrift } from '../lib/motion'
import { useMoney } from '../lib/money'
import { launches } from '../data/properties'
import Picture from '../components/Picture'
import PlanBar from '../components/PlanBar'
import Reveal from '../components/Reveal'

export default function OffPlan() {
  const root = useRef(null)
  const { priceLabel } = useMoney()
  useDrift(root, '.launch-media img')
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION, () => {
      gsap.utils.toArray('.launch').forEach((card, i) => {
        const st = { trigger: card, start: 'top 85%', once: true }
        gsap.from(card.querySelector('.launch-media'), { clipPath: 'inset(100% 0% 0% 0% round 18px)', duration: 1.3, delay: (i % 3) * 0.12, ease: 'expo.out', scrollTrigger: st })
        gsap.from(card.querySelector('.plan'), { clipPath: 'inset(0% 100% 0% 0%)', duration: 1.3, delay: 0.5 + (i % 3) * 0.12, ease: 'power3.inOut', scrollTrigger: st })
      })
    })
  }, { scope: root })

  return (
    <section className="offplan section" ref={root}>
      <div className="wrap head">
        <Reveal>New developments worth a closer look</Reveal>
        <p data-rise>Each one shows its handover date and how the price is split. Sample projects for now.</p>
      </div>
      <div className="wrap launches">
        {launches.map((p) => (
          <article className="launch" key={p.slug}>
            <div className="launch-media"><Picture name={p.images[0]} sizes="(min-width: 900px) 31vw, 92vw" /><p className="tags"><span>Handover {p.handover}</span></p></div>
            <h3><Link to={`/properties/${p.slug}`}>{p.title}</Link></h3>
            <p className="launch-line"><span>{p.community}</span><span>{priceLabel(p)}</span></p>
            <PlanBar plan={p.plan} />
          </article>
        ))}
      </div>
      <div className="wrap"><Link className="btn" to="/properties?status=off-plan">Compare all developments</Link></div>
    </section>
  )
}
