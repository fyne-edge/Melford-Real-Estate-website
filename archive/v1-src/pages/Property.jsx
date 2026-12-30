import { useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { gsap, useGSAP, MOTION } from '../lib/gsap'
import { priceLabel, properties } from '../data/properties'
import { whatsappLink } from '../data/site'
import Picture from '../components/Picture'
import PlanBar from '../components/PlanBar'
import PropertyCard from '../components/PropertyCard'
import Reveal from '../components/Reveal'
import NotFound from './NotFound'

export default function Property() {
  const { slug } = useParams()
  const property = properties.find((p) => p.slug === slug)
  return property ? <Detail p={property} /> : <NotFound />
}

function Detail({ p }) {
  const root = useRef(null)
  const [index, setIndex] = useState(0)
  const total = p.images.length
  const step = (by) => setIndex((index + by + total) % total)
  const similar = properties
    .filter((o) => o !== p && o.status === p.status)
    .sort((a, b) => (b.community === p.community) - (a.community === p.community))
    .slice(0, 3)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      gsap.from('.gallery', { clipPath: 'inset(12% 0% 0% 0%)', autoAlpha: 0, duration: 1.3, ease: 'expo.out' })
    })
  }, { scope: root })

  const facts = [
    ['Bedrooms', p.beds],
    ['Bathrooms', p.baths],
    ['Size', `${p.area.toLocaleString('en-US')} sq ft`],
    ['Type', p.type],
    ...(p.handover ? [['Handover', p.handover]] : []),
  ]

  return (
    <div className="page" ref={root}>
      <title>{`${p.title}, ${p.community} | Melford Real Estate`}</title>
      <div className="wrap detail-head">
        <div>
          <Link className="link" to={`/properties?status=${p.status}`}>Back to results</Link>
          <Reveal as="h1">{p.title}</Reveal>
          <p className="lede">{p.community}, Dubai</p>
        </div>
        <p className="detail-price price">{priceLabel(p)}</p>
      </div>
      <section className="gallery" aria-label="Photographs">
        {p.images.map((name, i) => (
          <div key={name} className={i === index ? 'is-active' : ''} aria-hidden={i !== index}>
            <Picture name={name} eager={i === 0} alt={`${p.title}, photograph ${i + 1}`} />
          </div>
        ))}
        <div className="gallery-nav">
          <button type="button" onClick={() => step(-1)}>Previous</button>
          <span aria-live="polite">{index + 1} of {total}</span>
          <button type="button" onClick={() => step(1)}>Next</button>
        </div>
      </section>
      <div className="wrap detail-body">
        <div>
          <dl className="facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <p className="detail-text">{p.text}</p>
          <h2>What it has</h2>
          <ul className="features">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
          {p.plan && <><h2>Payment plan</h2><PlanBar plan={p.plan} /></>}
          <p className="small">Sample listing. Photographs are illustrative.</p>
        </div>
        <aside className="enquire">
          <h2>See it in person</h2>
          <p>Viewings are private and led by the advisor who knows the home.</p>
          <Link className="btn" to={`/contact?property=${p.slug}`}>Arrange a viewing</Link>
          <a className="btn btn-line" href={whatsappLink(`Hello Melford, I am interested in "${p.title}" in ${p.community}.`)} target="_blank" rel="noreferrer">Ask on WhatsApp</a>
        </aside>
      </div>
      <section className="wrap section">
        <Reveal>You may also like</Reveal>
        <div className="grid">{similar.map((s) => <PropertyCard key={s.slug} property={s} />)}</div>
      </section>
    </div>
  )
}
