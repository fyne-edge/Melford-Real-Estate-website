import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { gsap, ScrollTrigger, useGSAP, MOTION } from '../lib/gsap'
import { collections, communities, properties, statuses, types } from '../data/properties'
import { format, useMoney } from '../lib/money'
import { site } from '../data/site'
import { useSaved } from '../lib/saved'
import PropertyCard from '../components/PropertyCard'
import RateNote from '../components/RateNote'
import Reveal from '../components/Reveal'

const headings = { buy: 'Ready homes', rent: 'Homes to rent', 'off-plan': 'Off-plan homes' }
const budgets = {
  buy: [10e6, 25e6, 40e6, 60e6],
  rent: [300e3, 700e3, 1e6],
  'off-plan': [1.5e6, 2.5e6, 5e6, 10e6],
}
// Round figures in euros, for people choosing in euros. The filter itself always works in dirhams.
const euroBudgets = {
  buy: [2.5e6, 5e6, 10e6, 15e6],
  rent: [75e3, 150e3, 250e3],
  'off-plan': [400e3, 750e3, 1.25e6, 2.5e6],
}
function budgetsFor(status, unit, chosen) {
  const list = unit === 'EUR' ? euroBudgets[status].map((n) => Math.round(n * site.euro)) : budgets[status]
  // Keep a limit that was picked in the other currency on the list.
  return chosen && !list.includes(chosen) ? [...list, chosen].sort((a, b) => a - b) : list
}
const sorters = {
  high: (a, b) => b.price - a.price,
  low: (a, b) => a.price - b.price,
  large: (a, b) => b.area - a.area,
}
const narrowing = ['community', 'type', 'beds', 'max']

export default function Properties() {
  const [params, setParams] = useSearchParams()
  const root = useRef(null)
  const [open, setOpen] = useState(false)
  const { unit } = useMoney()
  const saved = useSaved()
  const get = (key) => params.get(key) ?? ''
  const status = get('status')
  const onlySaved = params.has('saved')
  const collection = collections.find((c) => c.tag === get('tag'))
  const heading = onlySaved ? 'Saved homes' : headings[status] ?? collection?.title ?? 'All properties'
  const active = narrowing.filter((key) => get(key)).length

  const results = properties.filter((p) =>
    (!onlySaved || saved.includes(p.slug)) &&
    (!status || p.status === status) &&
    (!get('tag') || p.tags.includes(get('tag'))) &&
    (!get('community') || p.community === get('community')) &&
    (!get('type') || p.type === get('type')) &&
    (!get('beds') || p.beds >= Number(get('beds'))) &&
    (!get('max') || p.price <= Number(get('max'))))
  if (sorters[get('sort')]) results.sort(sorters[get('sort')])

  function change(edit) {
    setParams((prev) => {
      const next = new URLSearchParams(prev)
      edit(next)
      return next
    }, { replace: true })
  }
  const set = (key, value) => change((next) => (value ? next.set(key, value) : next.delete(key)))
  // A rental budget means nothing for a sale, so switching between them drops it.
  const setStatus = (id) => change((next) => {
    id ? next.set('status', id) : next.delete('status')
    next.delete('max')
  })
  const clear = () => change((next) => narrowing.forEach((key) => next.delete(key)))

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION, () => {
      gsap.from('.grid .card', { autoAlpha: 0, y: 28, duration: 0.9, stagger: 0.06, clearProps: 'all' })
    })
    ScrollTrigger.refresh()
  }, { scope: root, dependencies: [params.toString()], revertOnUpdate: true })

  return (
    <div className="page wrap" ref={root}>
      <title>{`${heading} in Dubai | Melford Real Estate`}</title>
      <Reveal as="h1" key={heading}>{heading}</Reveal>
      <div className={`filters ${open ? 'is-open' : ''}`}>
        <div className="tabs" role="group" aria-label="Listing type">
          {[{ id: '', label: 'All' }, ...statuses].map((s) => (
            <button key={s.id} type="button" aria-pressed={status === s.id} onClick={() => setStatus(s.id)}>{s.label}</button>
          ))}
        </div>
        <button className="filters-toggle" type="button" aria-expanded={open} aria-controls="filter-fields" onClick={() => setOpen(!open)}>
          {open ? 'Hide filters' : `Filters${active ? ` (${active})` : ''}`}
        </button>
        <div className="filter-fields" id="filter-fields">
          <Select label="Community" empty="Any community" value={get('community')} onChange={(v) => set('community', v)} options={communities.map((c) => [c.name, c.name])} />
          <Select label="Property type" empty="Any type" value={get('type')} onChange={(v) => set('type', v)} options={types.map((t) => [t, t])} />
          <Select label="Bedrooms" empty="Any beds" value={get('beds')} onChange={(v) => set('beds', v)} options={[1, 2, 3, 4, 5].map((n) => [String(n), `${n}+ beds`])} />
          {budgets[status] && <Select label="Highest price" empty="Any price" value={get('max')} onChange={(v) => set('max', v)} options={budgetsFor(status, unit, Number(get('max'))).map((n) => [String(n), `Up to ${format(n, unit)}`])} />}
          <Select label="Sort by" empty="Our order" value={get('sort')} onChange={(v) => set('sort', v)} options={[['high', 'Highest price'], ['low', 'Lowest price'], ['large', 'Largest first']]} />
        </div>
      </div>
      <div className="result-line small">
        <p role="status">{results.length} {results.length === 1 ? 'home' : 'homes'}. Sample listings.</p>
        {(collection || onlySaved) && <button className="chip" type="button" onClick={() => set(onlySaved ? 'saved' : 'tag', '')}>{onlySaved ? 'Saved only' : collection.title}<span aria-hidden="true"> ×</span><span className="sr">, remove filter</span></button>}
        {active > 0 && <button className="chip" type="button" onClick={clear}>Clear filters</button>}
      </div>
      {results.length ? (
        <><div className="grid">{results.map((p) => <PropertyCard key={p.slug} property={p} />)}</div><RateNote /></>
      ) : (
        <div className="empty">
          <h2>{onlySaved && !saved.length ? 'You have not saved a home yet' : 'Nothing listed that matches'}</h2>
          <p>{onlySaved && !saved.length ? 'Use the heart on any home to keep it here.' : 'Try a wider search, or clear the filters to see everything we have.'}</p>
          <button className="btn" type="button" onClick={() => setParams({}, { replace: true })}>See all homes</button>
        </div>
      )}
    </div>
  )
}

function Select({ label, empty, value, onChange, options }) {
  return (
    <label className={`field ${value ? 'is-set' : ''}`}>
      <span className="sr">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">{empty}</option>
        {options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
      </select>
    </label>
  )
}
