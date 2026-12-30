import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useDrift } from '../lib/motion'
import Picture from '../components/Picture'
import Reveal from '../components/Reveal'
import Compare from '../sections/Compare'

export default function Germany() {
  const root = useRef(null)
  useDrift(root, '.about-photo img', 5)
  return (
    <div className="page" ref={root}>
      <title>Buying off-plan in Dubai from Germany | Melford Real Estate</title>
      <div className="wrap about-head">
        <Reveal as="h1">Buying in Dubai when you live in Germany</Reveal>
        <p className="lede" data-rise>Where it differs from a new-build at home, and what it means for your tax.</p>
      </div>
      <div className="about-photo"><div><Picture name="downtown" eager alt="Downtown Dubai seen from above" /></div></div>
      <Compare />
      <section className="wrap">
        <div className="tax-note" data-rise>
          <h2>Tax-free in Dubai is not tax-free in Germany</h2>
          <p>You will see Dubai property advertised as tax-free. If you live in Germany, your rent from Dubai is taxable there, and a rental loss from Dubai generally cannot be set against your salary. Work out your return after German tax, with your own tax adviser, before you choose a home.</p>
        </div>
      </section>
      <section className="about-cta section">
        <div className="wrap">
          <Reveal>See the steps from first call to keys</Reveal>
          <Link className="btn btn-light" to="/buying-from-abroad">How buying from abroad works</Link>
        </div>
      </section>
    </div>
  )
}
