import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { properties } from '../data/properties'
import { whatsappLink } from '../data/site'
import { fees, totalToBuy } from '../lib/fees'
import { useMoney } from '../lib/money'
import Gallery from '../components/Gallery'
import { WhatsAppIcon } from '../components/Icons'
import PlanBar from '../components/PlanBar'
import PropertyCard from '../components/PropertyCard'
import Reveal from '../components/Reveal'
import SaveButton from '../components/SaveButton'
import ViewingPicker from '../components/ViewingPicker'
import NotFound from './NotFound'

export default function Property() {
  const { slug } = useParams()
  const property = properties.find((p) => p.slug === slug)
  return property ? <Detail p={property} /> : <NotFound />
}

function Detail({ p }) {
  const { state } = useLocation()
  const navigate = useNavigate()
  const { money, priceLabel } = useMoney()
  const picker = useRef(null)
  const [pickerSeen, setPickerSeen] = useState(false)
  const similar = properties
    .filter((o) => o !== p && o.status === p.status)
    .sort((a, b) => (b.community === p.community) - (a.community === p.community))
    .slice(0, 3)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setPickerSeen(entry.isIntersecting))
    observer.observe(picker.current)
    return () => observer.disconnect()
  }, [])

  // Arriving from a list, go back to the same spot in it instead of loading it afresh.
  function goBack(e) {
    if (!state?.fromList || e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    navigate(-1)
  }

  const facts = [
    ['Bedrooms', p.beds],
    ['Bathrooms', p.baths],
    ['Size', `${p.area.toLocaleString('en-US')} sq ft`],
    ['Type', p.type],
    ...(p.handover ? [['Handover', p.handover]] : p.status === 'buy' ? [['Per sq ft', money(p.price / p.area)]] : []),
  ]

  return (
    <div className="page detail">
      <title>{`${p.title}, ${p.community} | Melford Real Estate`}</title>
      <div className="wrap detail-head">
        <div>
          <Link className="link" to={`/properties?status=${p.status}`} onClick={goBack}>Back</Link>
          <Reveal as="h1">{p.title}</Reveal>
          <p className="lede">{p.community}, Dubai</p>
        </div>
        <div className="detail-price"><p className="price">{priceLabel(p)}</p><SaveButton property={p} /></div>
      </div>
      <Gallery images={p.images} title={p.title} />
      <div className="wrap detail-body">
        <div>
          <dl className="facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <p className="detail-text">{p.text}</p>
          <section className="notes" data-rise>
            <h2>{p.status === 'off-plan' ? 'Our notes on the project' : 'Our notes from the visit'}</h2>
            <div>
              <div><h3>What we liked</h3><ul>{p.notes.good.map((n) => <li key={n}>{n}</li>)}</ul></div>
              <div><h3>What you should know</h3><ul>{p.notes.know.map((n) => <li key={n}>{n}</li>)}</ul></div>
            </div>
          </section>
          <h2>What it has</h2>
          <ul className="features">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
          {p.plan && <section className="detail-part"><h2>Payment plan</h2><PlanBar plan={p.plan} amounts={p.plan.map((share) => money((p.price * share) / 100))} /></section>}
          {p.status === 'buy' && (
            <section className="detail-part" data-rise>
              <h2>What to have ready</h2>
              <dl className="fees">
                <div><dt>Asking price</dt><dd>{money(p.price)}</dd></div>
                {fees(p.price).map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{money(f.value)}</dd></div>)}
                <div className="fees-total"><dt>Total</dt><dd>{money(totalToBuy(p.price))}</dd></div>
              </dl>
              <p className="small">An estimate for a cash purchase. We confirm every figure in writing.</p>
            </section>
          )}
          <p className="small">Sample listing and notes. Photographs are illustrative.</p>
        </div>
        <aside ref={picker}><ViewingPicker property={p} /></aside>
      </div>
      <section className="wrap section">
        <Reveal>You may also like</Reveal>
        <div className="grid">{similar.map((s) => <PropertyCard key={s.slug} property={s} />)}</div>
      </section>
      <div className={`action-bar ${pickerSeen ? 'is-away' : ''}`} inert={pickerSeen}>
        <p className="price">{priceLabel(p)}</p>
        <a className="save" href={whatsappLink(`Hello Melford, I am interested in "${p.title}" in ${p.community}.`)} target="_blank" rel="noreferrer" aria-label="Ask on WhatsApp"><WhatsAppIcon /></a>
        <button className="btn" type="button" onClick={() => picker.current.scrollIntoView({ block: 'start' })}>{p.status === 'off-plan' ? 'Book a briefing' : 'Book a viewing'}</button>
      </div>
    </div>
  )
}
