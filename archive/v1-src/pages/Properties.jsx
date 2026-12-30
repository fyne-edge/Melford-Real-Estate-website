import { useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { gsap, ScrollTrigger, useGSAP, MOTION } from '../lib/gsap'
import { communities, properties, statuses, types } from '../data/properties'
import PropertyCard from '../components/PropertyCard'
import Reveal from '../components/Reveal'

const headings = { buy: 'Homes for sale', rent: 'Homes to rent', 'off-plan': 'New developments' }
const sorters = {
  high: (a, b) => b.price - a.price,
  low: (a, b) => a.price - b.price,
  large: (a, b) => b.area - a.area,
}

export default function Properties() {
  const [params, setParams] = useSearchParams()
  const root = useRef(null)
  const get = (key) => params.get(key) ?? ''
  const status = get('status')
  const heading = headings[status] ?? 'All properties'

  const results = properties.filter((p) =>
    (!status || p.status === status) &&
    (!get('community') || p.community === get('community')) &&
    (!get('type') || p.type === get('type')))
  if (sorters[get('sort')]) results.sort(sorters[get('sort')])

  function set(key, value) {
    setParams((prev) => {
      const next = new URLSearchParams(prev)
      value ? next.set(key, value) : next.delete(key)
      return next
    }, { replace: true, preventScrollReset: true })
  }

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION, () => {
      gsap.from('.grid .card', { autoAlpha: 0, y: 28, duration: 0.8, stagger: 0.06, clearProps: 'all' })
    })
    ScrollTrigger.refresh()
  }, { scope: root, dependencies: [params.toString()], revertOnUpdate: true })

  return (
    <div className="page wrap" ref={root}>
      <title>{`${heading} in Dubai | Melford Real Estate`}</title>
      <Reveal as="h1" key={heading}>{heading}</Reveal>
      <div className="filters">
        <div className="tabs" role="group" aria-label="Listing type">
          {[{ id: '', label: 'All' }, ...statuses].map((s) => (
            <button key={s.id} type="button" aria-pressed={status === s.id} onClick={() => set('status', s.id)}>{s.label}</button>
          ))}
        </div>
        <Select label="Community" empty="Any community" value={get('community')} onChange={(v) => set('community', v)} options={communities.map((c) => [c.name, c.name])} />
        <Select label="Property type" empty="Any type" value={get('type')} onChange={(v) => set('type', v)} options={types.map((t) => [t, t])} />
        <Select label="Sort by" empty="Our order" value={get('sort')} onChange={(v) => set('sort', v)} options={[['high', 'Highest price'], ['low', 'Lowest price'], ['large', 'Largest first']]} />
      </div>
      <p className="small" role="status">{results.length} {results.length === 1 ? 'home' : 'homes'}. Sample listings.</p>
      {results.length ? (
        <div className="grid">{results.map((p) => <PropertyCard key={p.slug} property={p} />)}</div>
      ) : (
        <div className="empty">
          <h2>Nothing listed that matches</h2>
          <p>Try a wider search, or clear the filters to see everything we have.</p>
          <button className="btn" type="button" onClick={() => setParams({}, { replace: true })}>Clear filters</button>
        </div>
      )}
    </div>
  )
}

function Select({ label, empty, value, onChange, options }) {
  return (
    <label className="field">
      <span className="sr">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">{empty}</option>
        {options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
      </select>
    </label>
  )
}
