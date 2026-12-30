import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, useGSAP, MOTION } from '../lib/gsap'
import { team } from '../data/team'
import Picture from '../components/Picture'
import Reveal from '../components/Reveal'

/* Short on the home page; `full` adds each person's background and languages for the About page. */
export default function Leadership({ full }) {
  const root = useRef(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION, () => {
      gsap.utils.toArray('.portrait').forEach((el, i) => {
        gsap.from(el, { clipPath: 'inset(100% 0% 0% 0% round 18px)', duration: 1.4, delay: i * 0.12, ease: 'expo.out', clearProps: 'clipPath', scrollTrigger: { trigger: root.current.querySelector('.people'), start: 'top 82%', once: true } })
      })
    })
  }, { scope: root })

  return (
    <section className="leadership section" id="leadership" ref={root}>
      <div className="wrap head">
        <Reveal>The people who answer for our advice</Reveal>
        <p data-rise>You will know who you are dealing with before you send any money, and you can speak to them directly.</p>
      </div>
      <ul className={`wrap people ${full ? 'is-full' : ''}`}>
        {team.map((p, i) => (
          <li key={p.role}>
            <div className="portrait">
              {p.photo
                ? <Picture name={p.photo} alt={`${p.name}, ${p.role}`} sizes="(min-width: 900px) 42vw, 92vw" />
                : <><Picture name="olive-wall" className={`stand-in-${i % 3}`} sizes="(min-width: 900px) 70vw, 150vw" /><span>Portrait to be added</span></>}
            </div>
            <h3>{p.name || 'Name to be added'}</h3>
            <p className="person-role">{p.role}</p>
            <p>{p.duty}</p>
            {full && (
              <dl>
                <div><dt>Background</dt><dd>{p.about || 'To be added'}</dd></div>
                <div><dt>Languages</dt><dd>{p.languages || 'To be added'}</dd></div>
              </dl>
            )}
          </li>
        ))}
      </ul>
      {!full && <div className="wrap"><Link className="btn btn-line" to="/about#leadership">Meet the leadership</Link></div>}
    </section>
  )
}
