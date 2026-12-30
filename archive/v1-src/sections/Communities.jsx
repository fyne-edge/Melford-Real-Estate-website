import { useState } from 'react'
import { Link } from 'react-router-dom'
import { communities, properties } from '../data/properties'
import Picture from '../components/Picture'
import Reveal from '../components/Reveal'

const count = (name) => {
  const n = properties.filter((p) => p.community === name).length
  return `${n} ${n === 1 ? 'home' : 'homes'}`
}

export default function Communities() {
  const [active, setActive] = useState(0)
  return (
    <section className="communities wrap section">
      <div className="communities-list">
        <Reveal>Start with the neighbourhood</Reveal>
        <ul>
          {communities.map((c, i) => (
            <li key={c.name}>
              <Link
                to={`/properties?community=${encodeURIComponent(c.name)}`}
                className={i === active ? 'is-active' : ''}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
              >
                <Picture className="community-thumb" name={c.image} sizes="120px" />
                <span className="community-name">{c.name}</span>
                <span className="community-note">{c.note}</span>
                <span className="community-count">{count(c.name)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="communities-view" aria-hidden="true">
        {communities.map((c, i) => (
          <div key={c.name} className={i === active ? 'is-active' : ''}><Picture name={c.image} sizes="45vw" /></div>
        ))}
      </div>
    </section>
  )
}
