import { useRef } from 'react'
import { gsap, SplitText, useGSAP, MOTION } from '../lib/gsap'
import SearchBar from '../components/SearchBar'

/* The skyline is a cutout, so the headline can stand behind the Burj and sink into the city on scroll. */
export default function Hero() {
  const root = useRef(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION, () => {
      const split = SplitText.create('.hero h1 span', { type: 'chars' })
      gsap.timeline({ defaults: { ease: 'expo.out' } })
        .from('.skyline-rise', { yPercent: 42, duration: 2.2 }, 0)
        .from('.skyline-rise', { autoAlpha: 0, duration: 0.7, ease: 'none' }, 0)
        .from(split.chars, { yPercent: 75, autoAlpha: 0, duration: 1.6, stagger: 0.035 }, 0.35)
        .from('.hero-copy', { autoAlpha: 0, y: 18, duration: 1.2 }, 1)
        .from('.hero .search', { autoAlpha: 0, duration: 1, ease: 'power1.out' }, 1.1)

      gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }, defaults: { ease: 'none' } })
        .to('.hero-title', { y: () => window.innerHeight * 0.5 }, 0)
        .to('.hero-copy-wrap', { y: () => window.innerHeight * 0.22, autoAlpha: 0, duration: 0.3 }, 0)
        .to('.skyline', { scale: 1.08 }, 0)
      return () => split.revert()
    })
  }, { scope: root })

  return (
    <section className="hero" ref={root}>
      <div className="hero-title">
        <h1 aria-label="Rooted in Dubai"><span aria-hidden="true">Rooted</span> <span aria-hidden="true">in Dubai</span></h1>
      </div>
      <div className="hero-copy-wrap">
        <p className="hero-copy">A private property advisory for people who intend to live in, or hold on to, what they buy.</p>
      </div>
      <div className="skyline-rise">
        <img
          className="skyline"
          src="/images/skyline-2600.webp"
          srcSet="/images/skyline-1400.webp 1400w, /images/skyline-2600.webp 2600w"
          sizes="100vw"
          fetchPriority="high"
          alt="The Dubai skyline with the Burj Khalifa"
        />
      </div>
      <SearchBar />
    </section>
  )
}
