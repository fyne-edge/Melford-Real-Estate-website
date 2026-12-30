import { useState } from 'react'
import { aed } from '../data/properties'
import Reveal from '../components/Reveal'

// Usual charges on a completed home bought in cash. Check against current Dubai Land Department rates before launch.
const fees = (price) => [
  { label: 'Dubai Land Department transfer fee, 4%', value: price * 0.04 },
  { label: 'Agency fee, 2% plus VAT', value: price * 0.02 * 1.05 },
  { label: 'Trustee office and title deed', value: 4200 + 580 },
]

export default function Costs() {
  const [price, setPrice] = useState(8000000)
  const rows = fees(price)
  const extra = rows.reduce((sum, r) => sum + r.value, 0)
  return (
    <section className="costs section">
      <div className="wrap costs-grid">
        <div>
          <Reveal>What a home really costs to buy</Reveal>
          <p className="lede">The asking price is not the final figure. Move the slider to see what is usually added.</p>
          <label className="range">
            <span>Purchase price</span>
            <output>{aed(price)}</output>
            <input
              type="range" min="1000000" max="60000000" step="250000" value={price}
              aria-valuetext={aed(price)}
              style={{ '--fill': `${((price - 1e6) / 59e6) * 100}%` }}
              onChange={(e) => setPrice(Number(e.target.value))}
            />
          </label>
        </div>
        <div>
          <dl className="fees">
            {rows.map((r) => <div key={r.label}><dt>{r.label}</dt><dd>{aed(r.value)}</dd></div>)}
            <div className="fees-total"><dt>Total to have ready</dt><dd>{aed(price + extra)}</dd></div>
          </dl>
          <p className="small">
            An estimate for a completed home bought in cash. {price >= 2000000 && 'At this price you may be able to apply for a ten-year Golden Visa. '}
            We confirm every figure in writing before you make an offer.
          </p>
        </div>
      </div>
    </section>
  )
}
