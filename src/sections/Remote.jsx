import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'

const points = [
  ['Talk by video', 'Choose a time in your own time zone. We go through the plans, the payment dates and the contract with you.'],
  ['Pay into escrow', 'Your instalments go into the project’s own regulated account. We check that it is registered before you pay.'],
  ['Own it outright', 'People of any nationality can own a home in Dubai’s freehold areas. You do not need to live in the UAE.'],
]

export default function Remote() {
  return (
    <section className="remote section wrap">
      <div className="head">
        <Reveal>You can buy here without living here</Reveal>
        <p data-rise>Many of our buyers live abroad. Most of the work can be done from home, and we tell you when it cannot.</p>
      </div>
      <ul>{points.map(([title, text]) => <li key={title} data-rise><h3>{title}</h3><p>{text}</p></li>)}</ul>
      <Link className="btn btn-line" to="/buying-from-abroad">How buying from abroad works</Link>
    </section>
  )
}
