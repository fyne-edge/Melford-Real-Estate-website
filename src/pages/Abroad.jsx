import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useDrift } from '../lib/motion'
import Picture from '../components/Picture'
import Reveal from '../components/Reveal'
import Questions from '../sections/Questions'

const steps = [
  ['A video call', 'We talk about your budget, your reason for buying and how long you want to hold the home. Times are shown in your own time zone.'],
  ['A short comparison', 'Two or three projects side by side: price per square metre, payment dates, handover and what we would worry about.'],
  ['The papers', 'You receive the sales contract, the project registration and the escrow details, with time to have them checked.'],
  ['Signing and registration', 'You sign, pay the first instalment into the escrow account, and the developer registers the sale with the Land Department. The developer has 90 days from signing to do so.'],
  ['While it is built', 'We remind you before each instalment and tell you how the building is progressing.'],
  ['Handover', 'The home is inspected and the last instalment is paid. If you cannot travel, someone can act for you under a power of attorney, which must meet Dubai’s rules.'],
]

export default function Abroad() {
  const root = useRef(null)
  useDrift(root, '.about-photo img', 5)
  return (
    <div className="page" ref={root}>
      <title>Buying off-plan in Dubai from abroad | Melford Real Estate</title>
      <div className="wrap about-head">
        <Reveal as="h1">Buy in Dubai from wherever you live</Reveal>
        <p className="lede" data-rise>What happens, in which order, and what you can do without getting on a plane.</p>
      </div>
      <div className="about-photo"><div><Picture name="marina-sunset" eager alt="The towers of Dubai Marina seen from the sea in evening light" /></div></div>
      <section className="wrap section about-steps">
        <Reveal>From first call to keys</Reveal>
        <ol>{steps.map(([title, text]) => <li key={title} data-rise><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </section>
      <section className="wrap">
        <div className="tax-note" data-rise>
          <h2>Living in Germany?</h2>
          <div>
            <p>The contract, the register and the tax on your rent all work differently from a new-build purchase at home. We have put the two side by side.</p>
            <Link className="btn btn-light" to="/buying-from-germany">Compare Germany and Dubai</Link>
          </div>
        </div>
      </section>
      <Questions />
      <section className="about-cta section">
        <div className="wrap">
          <Reveal>Start with a video call</Reveal>
          <Link className="btn btn-light" to="/contact?about=off-plan">Speak to an advisor</Link>
        </div>
      </section>
    </div>
  )
}
