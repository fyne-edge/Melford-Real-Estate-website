import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useNear } from '../lib/motion'
import { communities } from '../data/properties'
import Picture from '../components/Picture'
import Reveal from '../components/Reveal'

export default function Communities() {
  const [active, setActive] = useState(0)
  const view = useRef(null)
  const near = useNear(view)
  return (
    <section className="section wrap">
      <div className="head head-flat">
        <Reveal>Where in Dubai?</Reveal>
        <p data-rise>Seven neighbourhoods we know street by street.</p>
      </div>
      <div className="places" data-rise>
        <div className="places-view" aria-hidden="true" ref={view}>
          {communities.map((c, i) => <div key={c.name} className={i === active ? 'is-active' : ''}><Picture name={c.image} sizes="92vw" eager={near} /></div>)}
        </div>
        <ul>
          {communities.map((c, i) => (
            <li key={c.name}>
              <Link to={`/properties?community=${encodeURIComponent(c.name)}`} className={i === active ? 'is-active' : ''} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)}>
                <Picture className="place-thumb" name={c.image} sizes="110px" />
                <span className="place-name">{c.name}</span>
                <span className="place-note">{c.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
