import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap, SplitText, useGSAP, MOTION, SCRUB } from '../lib/gsap'
import { useMoney } from '../lib/money'
import { scrollToY } from '../lib/smoothScroll'
import { properties } from '../data/properties'
import Picture from '../components/Picture'
import SearchBar from '../components/SearchBar'
import { Arrow } from '../components/Icons'

/* The open doorway in villa-pool-3000.webp, as fractions of the photo.
   Swapping the hero photo means measuring its doorway again. */
const PHOTO = { ratio: 3000 / 2000, focusX: 0.385, focusY: 0.5 }
const DOOR = { left: 0.309, right: 0.4635, top: 0.475, bottom: 0.641 }

const clamp = gsap.utils.clamp(0, 1)

function measure(w, h) {
  const width = Math.max(w, h * PHOTO.ratio)
  const height = width / PHOTO.ratio
  const x = (w - width) * PHOTO.focusX
  const y = (h - height) * PHOTO.focusY
  const door = { x: x + DOOR.left * width, y: y + DOOR.top * height, w: (DOOR.right - DOOR.left) * width, h: (DOOR.bottom - DOOR.top) * height }
  door.cx = door.x + door.w / 2
  door.cy = door.y + door.h / 2
  return door
}

export default function Hero() {
  const root = useRef(null)
  const walk = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION, () => {
      const house = root.current.querySelector('.house')
      const room = root.current.querySelector('.room')
      const spot = root.current.querySelector('.step-in')
      const camera = { p: 0 }
      let door, w, h, full, exit

      const size = () => {
        w = root.current.clientWidth
        h = root.current.querySelector('.stage').clientHeight
        door = measure(w, h)
        // On short screens the headline reaches the doorway, so the button stays clear of it.
        const headline = h - root.current.querySelector('.hero-ui').offsetHeight
        gsap.set(spot, { left: door.cx, top: Math.min(door.y + door.h * 0.28, headline - 40) })
        full = Math.min(w / door.w, h / door.h) // zoom at which the room fills the screen
        exit = Math.max(w / door.w, h / door.h) * 1.05 // zoom at which the door frame has left it
      }

      // The camera moves to the doorway; the room is drawn inside the door opening at the same scale.
      const draw = () => {
        const zoom = Math.pow(exit, camera.p)
        const f = clamp((zoom - 1) / (full - 1))
        const cx = door.cx + (w / 2 - door.cx) * f
        const cy = door.cy + (h / 2 - door.cy) * f
        gsap.set(house, { x: cx - door.cx * zoom, y: cy - door.cy * zoom, scale: zoom })
        const k = Math.min(1, Math.max(door.w / w, door.h / h) * zoom)
        gsap.set(room, {
          x: cx - (w / 2) * k, y: cy - (h / 2) * k, scale: k,
          opacity: Math.max(0.001, clamp((camera.p - 0.02) / 0.16)),
          clipPath: `inset(${Math.max(0, (1 - (door.h * zoom) / (h * k)) / 2) * 100}% ${Math.max(0, (1 - (door.w * zoom) / (w * k)) / 2) * 100}%)`,
        })
      }
      size()
      draw()
      // Unpack the interior photo early so it does not hitch the first time it appears.
      room.querySelector('img').decode().catch(() => {})

      const split = SplitText.create('.hero h1', { type: 'lines', mask: 'lines', linesClass: 'line' })
      gsap.timeline({ defaults: { ease: 'expo.out' } })
        .from('.house img', { scale: 1.14, duration: 2.4 }, 0)
        .from(split.lines, { yPercent: 110, duration: 1.4, stagger: 0.1 }, 0.35)
        .from('.hero-in', { autoAlpha: 0, y: 22, duration: 1.2, stagger: 0.1 }, 0.7)
        .from('.step-in button', { autoAlpha: 0, scale: 0.6, duration: 1.2 }, 1.5)

      walk.current = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: '.stage', pin: true, scrub: SCRUB, start: 'top top', end: () => `+=${window.innerHeight * 2.1}`,
          invalidateOnRefresh: true, onRefreshInit: size, onRefresh: draw,
        },
      })
        .to('.hero-ui', { autoAlpha: 0, y: -50, duration: 0.16 }, 0)
        .to('.step-in', { autoAlpha: 0, duration: 0.07 }, 0.02)
        .to('.stage-shade', { opacity: 0, duration: 0.3 }, 0.04)
        .to(camera, { p: 1, duration: 0.7, ease: 'sine.inOut', onUpdate: draw }, 0)
        .fromTo('.room img', { scale: 1 }, { scale: 1.1, duration: 0.4 }, 0.6)
        .to('.room-shade', { opacity: 1, duration: 0.12 }, 0.68)
        .fromTo('.room-copy > *', { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, stagger: 0.04, duration: 0.12 }, 0.7)
      return () => {
        walk.current = null
        split.revert()
      }
    })
  }, { scope: root })

  // Walk the visitor all the way in, at an unhurried pace.
  function stepIn() {
    const st = walk.current?.scrollTrigger
    if (st) scrollToY(st.start + (st.end - st.start) * 0.93, { duration: 4, easing: (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2) })
  }

  return (
    <section className="hero" ref={root}>
      <div className="stage">
        <div className="house">
          <img src="/images/villa-pool-3000.webp" srcSet="/images/villa-pool-1800.webp 1800w, /images/villa-pool-3000.webp 3000w" sizes="max(100vw, 150vh)" fetchPriority="high" alt="A white villa with timber ceilings and an open doorway beside a pool" />
        </div>
        <div className="stage-shade" />
        <div className="room">
          <img src="/images/living-glass-2600.webp" srcSet="/images/living-glass-800.webp 800w, /images/living-glass-1800.webp 1800w, /images/living-glass-2600.webp 2600w" sizes="max(100vw, 150vh)" alt="" />
          <div className="room-shade" />
        </div>
        <div className="step-in"><button type="button" onClick={stepIn}><i aria-hidden="true" />Step inside</button></div>
        <div className="hero-ui wrap">
          <div className="hero-main">
            <h1>Dubai homes,<br />seen from the inside</h1>
            <p className="hero-in">We walk through every property before you do, and tell you what we found.</p>
            <div className="hero-in"><SearchBar /></div>
          </div>
          <div className="hero-in hero-side"><Spotlight /></div>
        </div>
        <div className="room-copy wrap">
          <h2>Come in. This is the part listings leave out.</h2>
          <p>How the light moves, what the neighbours hear, what the service charge really covers. You get our notes before you book a viewing.</p>
          <Link className="btn btn-light" to="/about">See how we work</Link>
        </div>
      </div>
    </section>
  )
}

const picks = ['frond-villa-with-private-beach', 'penthouse-facing-the-burj', 'park-edge-villas', 'garden-townhouse-by-the-sea'].map((s) => properties.find((p) => p.slug === s))

function Spotlight() {
  const [index, setIndex] = useState(0)
  const [held, setHeld] = useState(false)
  const [still] = useState(() => !window.matchMedia(MOTION).matches)
  const p = picks[index]
  const { priceLabel } = useMoney()

  useEffect(() => {
    if (held || still) return
    const id = setTimeout(() => setIndex((index + 1) % picks.length), 6000)
    return () => clearTimeout(id)
  }, [index, held, still])

  return (
    <div className={`spotlight ${held || still ? 'is-held' : ''}`} onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
      <Link to={`/properties/${p.slug}`} key={p.slug}>
        <Picture name={p.images[1]} sizes="320px" eager />
        <span className="spotlight-title">{p.title}</span>
        <span className="spotlight-meta">{p.community}</span>
        <span className="spotlight-price">{priceLabel(p)}<Arrow /></span>
      </Link>
      <div className="spotlight-nav">
        {picks.map((o, i) => (
          <button key={o.slug} type="button" aria-label={`Show ${o.title}`} aria-current={i === index} onClick={() => setIndex(i)}><i /></button>
        ))}
      </div>
    </div>
  )
}
