import { useState } from 'react'
import { Link } from 'react-router-dom'
import { collections, properties } from '../data/properties'
import Picture from '../components/Picture'
import Reveal from '../components/Reveal'

export default function Collections() {
  const [open, setOpen] = useState(0)
  return (
    <section className="collections section">
      <div className="wrap head">
        <Reveal>What matters most to you?</Reveal>
        <p data-rise>Start with the one thing you will not give up, and we will work back from there.</p>
      </div>
      <div className="wrap panels" data-rise>
        {collections.map((c, i) => (
          <Link key={c.tag} to={`/properties?tag=${encodeURIComponent(c.tag)}`} className={i === open ? 'is-open' : ''} onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(i)} onFocus={() => setOpen(i)}>
            <Picture name={c.image} sizes="(min-width: 900px) 55vw, 50vw" />
            <span className="panel-text">
              <strong>{c.title}</strong>
              <span>{c.note}. {properties.filter((p) => p.tags.includes(c.tag)).length} homes.</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
