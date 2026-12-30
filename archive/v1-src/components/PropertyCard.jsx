import { Link } from 'react-router-dom'
import Picture from './Picture'
import { priceLabel } from '../data/properties'

export default function PropertyCard({ property: p, sizes = '(min-width: 1100px) 31vw, (min-width: 640px) 46vw, 92vw', ...rest }) {
  return (
    <Link className="card" to={`/properties/${p.slug}`} {...rest}>
      <div className="card-media"><Picture name={p.images[0]} sizes={sizes} /></div>
      <div className="card-head">
        <h3>{p.title}</h3>
        <p className="price">{priceLabel(p)}</p>
      </div>
      <p className="card-meta">{p.community} · {p.beds} bed · {p.area.toLocaleString('en-US')} sq ft</p>
    </Link>
  )
}
