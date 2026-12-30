import { useState } from 'react'
import { Link } from 'react-router-dom'
import { launches } from '../data/properties'
import { useMoney } from '../lib/money'
import RateNote from '../components/RateNote'
import Reveal from '../components/Reveal'
import Schedule from '../components/Schedule'

export default function Planner() {
  const [index, setIndex] = useState(0)
  const { priceLabel } = useMoney()
  const home = launches[index]
  return (
    <section className="planner section">
      <div className="wrap planner-grid">
        <div>
          <Reveal>See every payment before you commit</Reveal>
          <p className="lede" data-rise>Off-plan homes are paid for in stages while they are built. Choose one to see what is due and when.</p>
          <fieldset className="planner-homes" data-rise>
            <legend className="sr">Choose a development</legend>
            {launches.map((p, i) => (
              <label key={p.slug}>
                <input type="radio" name="planner" checked={i === index} onChange={() => setIndex(i)} />
                <span><b>{p.title}</b><small>{priceLabel(p)}</small></span>
              </label>
            ))}
          </fieldset>
        </div>
        <div className="planner-result" data-rise>
          <div key={home.slug}><Schedule property={home} /></div>
          <RateNote />
          <Link className="btn btn-light" to={`/properties/${home.slug}`}>See {home.title.toLowerCase()}</Link>
        </div>
      </div>
    </section>
  )
}
