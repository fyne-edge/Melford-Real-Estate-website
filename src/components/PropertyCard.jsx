import { useState } from 'react'
import { Link } from 'react-router-dom'
import Picture from './Picture'
import SaveButton from './SaveButton'
import { useMoney } from '../lib/money'
import { metres } from '../lib/size'

const label = { buy: 'Ready', rent: 'To rent', 'off-plan': 'Off-plan' }

/* Pointing at a card shows the home from the inside. The second photo is only fetched when that happens. */
export default function PropertyCard({ property: p, sizes = '(min-width: 1100px) 31vw, (min-width: 640px) 46vw, 92vw', eager = false }) {
  const [inside, setInside] = useState(false)
  const { priceLabel } = useMoney()
  return (
    <article className="card" onPointerEnter={(e) => e.pointerType === 'mouse' && setInside(true)}>
      <div className="card-media">
        <Picture name={p.images[0]} sizes={sizes} eager={eager} />
        {inside && <div className="card-inside"><Picture name={p.images[1]} sizes={sizes} eager /></div>}
        <p className="tags"><span>{label[p.status]}</span>{(p.plan || p.tags[0]) && <span>{p.plan ? `${p.plan.join(' / ')} plan` : p.tags[0]}</span>}</p>
        <SaveButton property={p} />
      </div>
      <h3><Link to={`/properties/${p.slug}`} state={{ fromList: true }}>{p.title}</Link></h3>
      <p className="card-meta">{p.community}{p.handover && `, handover ${p.handover}`}</p>
      <div className="card-foot">
        <p className="price">{priceLabel(p)}</p>
        <p className="card-meta">{p.beds} bed · {p.baths} bath · {metres(p.area)}</p>
      </div>
    </article>
  )
}
