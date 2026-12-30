import { useState } from 'react'
import { fees, totalToBuy } from '../lib/fees'
import { useMoney } from '../lib/money'
import Reveal from '../components/Reveal'

export default function Costs() {
  const [price, setPrice] = useState(8000000)
  const { money } = useMoney()
  return (
    <section className="costs">
      <div className="costs-grid">
        <div>
          <Reveal>What a home really costs to buy</Reveal>
          <p className="lede" data-rise>The asking price is not the final figure. Move the slider to see what is usually added.</p>
          <label className="range" data-rise>
            <span>Purchase price</span>
            <output>{money(price)}</output>
            <input
              type="range" min="1000000" max="60000000" step="250000" value={price}
              aria-valuetext={money(price)}
              style={{ '--fill': `${((price - 1e6) / 59e6) * 100}%` }}
              onChange={(e) => setPrice(Number(e.target.value))}
            />
          </label>
        </div>
        <div>
          <dl className="fees" data-rise>
            {fees(price).map((r) => <div key={r.label}><dt>{r.label}</dt><dd>{money(r.value)}</dd></div>)}
            <div className="fees-total"><dt>Total to have ready</dt><dd>{money(totalToBuy(price))}</dd></div>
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
