import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, SplitText, useGSAP, MOTION } from '../lib/gsap'
import Picture from '../components/Picture'

export default function Statement() {
  const root = useRef(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION, () => {
      const split = SplitText.create('.statement-text', { type: 'words' })
      gsap.fromTo(split.words, { opacity: 0.18 }, {
        opacity: 1, stagger: 0.1, ease: 'none',
        scrollTrigger: { trigger: '.statement-text', start: 'top 78%', end: 'bottom 52%', scrub: true },
      })
      gsap.fromTo('.statement img', { yPercent: -7 }, {
        yPercent: 7, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
      })
      return () => split.revert()
    })
  }, { scope: root })

  return (
    <section className="statement" ref={root}>
      <Picture name="olive-wall" />
      <div className="wrap">
        <div className="statement-body">
          <h2 className="statement-text">We show fewer homes than most agencies. We visit each one, check its papers, and tell you plainly when it is not worth the price.</h2>
          <Link className="link" to="/about">How we work</Link>
        </div>
      </div>
    </section>
  )
}
