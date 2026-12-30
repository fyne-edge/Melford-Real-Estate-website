import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useDrift } from '../lib/motion'
import Picture from '../components/Picture'
import Reveal from '../components/Reveal'

const steps = [
  ['We listen first', 'One conversation about how you live, what you can spend and how long you plan to stay. No listings are sent before it.'],
  ['We narrow it down', 'You receive a handful of homes, each with a short note on what is good about it and what is not.'],
  ['We check the papers', 'Title, service charges, developer record and recent sales nearby, all gathered before you make an offer.'],
  ['We stay to the end', 'The same advisor handles the negotiation, the transfer and the handover of keys.'],
]

export default function About() {
  const root = useRef(null)
  useDrift(root, '.about-photo img', 5)
  return (
    <div className="page" ref={root}>
      <title>About | Melford Real Estate, Dubai</title>
      <div className="wrap about-head">
        <Reveal as="h1">An olive tree takes years to root. So does good advice.</Reveal>
        <p className="lede" data-rise>Melford is a Dubai property advisory for buyers, tenants and owners who would rather have one honest opinion than a hundred listings.</p>
      </div>
      <div className="about-photo"><div><Picture name="lake-aerial" eager alt="Villas and gardens beside a lake in Dubai, seen from above" /></div></div>
      <section className="wrap section about-steps">
        <Reveal>From first call to keys</Reveal>
        <ol>{steps.map(([title, text]) => <li key={title} data-rise><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </section>
      <section className="about-cta section">
        <div className="wrap">
          <Reveal>Start with a conversation</Reveal>
          <Link className="btn btn-light" to="/contact">Speak to an advisor</Link>
        </div>
      </section>
    </div>
  )
}
