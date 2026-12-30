import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap, SplitText, useGSAP, MOTION, SCRUB } from '../lib/gsap'
import { useMoney } from '../lib/money'
import { scrollToY } from '../lib/smoothScroll'
import { launches } from '../data/properties'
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
      const q = (selector) => root.current.querySelector(selector)
      const canvas = q('.walk')
      const stage = q('.stage')
      const ctx = canvas.getContext('2d', { alpha: false })
      const view = { p: 0, lens: 1.14, room: 1 } // steps to the door, opening zoom, slow push in the room
      const photos = {}
      let door, w, h, full, exit, density
      let gone = false

      const size = () => {
        w = root.current.clientWidth
        h = stage.clientHeight
        density = Math.min(2, window.devicePixelRatio || 1)
        const [cw, ch] = [Math.round(w * density), Math.round(h * density)]
        if (canvas.width !== cw || canvas.height !== ch) Object.assign(canvas, { width: cw, height: ch })
        door = measure(w, h)
        full = Math.min(w / door.w, h / door.h) // zoom at which the room fills the screen
        exit = Math.max(w / door.w, h / door.h) * 1.05 // zoom at which the door frame has left it
      }

      // Fill the screen with a photo, enlarged around its centre, as object-fit: cover would.
      const cover = (photo, zoom) => {
        const k = Math.max(w / photo.width, h / photo.height)
        const [pw, ph] = [photo.width * k, photo.height * k]
        ctx.translate(w / 2, h / 2)
        ctx.scale(zoom, zoom)
        ctx.drawImage(photo, (w - pw) * PHOTO.focusX - w / 2, (h - ph) * PHOTO.focusY - h / 2, pw, ph)
      }

      /* The camera moves to the doorway; the room is drawn inside the door opening at the same scale.
         This is painted on one canvas the size of the screen. Scaling the photos as page elements made
         Chrome hold them at up to seven times the screen size and drop pieces of the page. */
      const draw = () => {
        if (!photos.house) {
          gsap.set('.house img', { scale: view.lens })
          return
        }
        const zoom = Math.pow(exit, view.p)
        const f = clamp((zoom - 1) / (full - 1))
        const cx = door.cx + (w / 2 - door.cx) * f
        const cy = door.cy + (h / 2 - door.cy) * f
        const opening = { w: Math.min(w, door.w * zoom), h: Math.min(h, door.h * zoom) }
        const seen = photos.room ? clamp((view.p - 0.02) / 0.16) : 0

        if (seen < 1 || opening.w < w || opening.h < h) {
          ctx.setTransform(density, 0, 0, density, 0, 0)
          ctx.translate(cx - door.cx * zoom, cy - door.cy * zoom)
          ctx.scale(zoom, zoom)
          cover(photos.house, view.lens)
        }
        if (seen) {
          const k = Math.min(1, Math.max(door.w / w, door.h / h) * zoom)
          ctx.save()
          ctx.setTransform(density, 0, 0, density, 0, 0)
          ctx.globalAlpha = seen
          ctx.beginPath()
          ctx.rect(cx - opening.w / 2, cy - opening.h / 2, opening.w, opening.h)
          ctx.clip()
          ctx.translate(cx - (w / 2) * k, cy - (h / 2) * k)
          ctx.scale(k, k)
          cover(photos.room, view.room)
          ctx.restore()
        }
      }
      size()
      draw()

      // Unpacked copies are kept, so coming back to the top never waits for a photo to decode.
      const load = async (name) => {
        const img = q(`.${name} img`)
        await img.decode()
        const photo = await createImageBitmap(img)
        if (gone) return photo.close()
        photos[name] = photo
        draw()
        if (name === 'house') stage.classList.add('is-live')
      }
      load('house').then(() => load('room')).catch(() => {}) // without the canvas the still photo remains
      canvas.addEventListener('contextrestored', draw)

      const split = SplitText.create('.hero h1', { type: 'lines', mask: 'lines', linesClass: 'line' })
      gsap.timeline({ defaults: { ease: 'expo.out' } })
        .to(view, { lens: 1, duration: 2.4, onUpdate: draw }, 0)
        .from(split.lines, { yPercent: 110, duration: 1.4, stagger: 0.1 }, 0.35)
        .from('.hero-in', { autoAlpha: 0, y: 22, duration: 1.2, stagger: 0.1 }, 0.7)

      walk.current = gsap.timeline({
        defaults: { ease: 'none' },
        onUpdate: draw,
        scrollTrigger: {
          trigger: '.stage', pin: true, scrub: SCRUB, start: 'top top', end: () => `+=${window.innerHeight * 2.1}`,
          invalidateOnRefresh: true, onRefreshInit: size, onRefresh: draw,
        },
      })
        .to('.hero-ui', { autoAlpha: 0, y: -50, duration: 0.16 }, 0)
        .to('.stage-shade', { opacity: 0, duration: 0.3 }, 0.04)
        .to(view, { p: 1, duration: 0.7, ease: 'sine.inOut' }, 0)
        .to(view, { room: 1.1, duration: 0.4 }, 0.6)
        .to('.room-shade', { opacity: 1, duration: 0.12 }, 0.68)
        .fromTo('.room-copy > *', { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, stagger: 0.04, duration: 0.12 }, 0.7)
      return () => {
        gone = true
        walk.current = null
        canvas.removeEventListener('contextrestored', draw)
        stage.classList.remove('is-live')
        Object.values(photos).forEach((photo) => photo.close())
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
        <div className="room">
          <img src="/images/living-glass-2600.webp" srcSet="/images/living-glass-800.webp 800w, /images/living-glass-1800.webp 1800w, /images/living-glass-2600.webp 2600w" sizes="max(100vw, 150vh)" alt="" />
        </div>
        <canvas className="walk" role="img" aria-label="A white villa with timber ceilings and an open doorway beside a pool" />
        <div className="stage-shade" />
        <div className="room-shade" />
        <div className="hero-ui wrap">
          <div className="hero-main">
            <h1>New homes in Dubai,<br />clear before they are built</h1>
            <p className="hero-in">Off-plan advice, wherever you live. We go through the contract, the payment dates and the developer with you before you sign.</p>
            <div className="hero-in"><SearchBar /></div>
          </div>
          <div className="hero-in hero-side"><Spotlight /></div>
          <div className="step-in hero-in"><button type="button" onClick={stepIn}>Step inside<i aria-hidden="true" /></button></div>
        </div>
        <div className="room-copy wrap">
          <h2>You are buying a plan. Know the home first.</h2>
          <p>Which way the rooms face, what may be built next door, and what the contract says if handover is late. You get our notes before you reserve.</p>
          <Link className="btn btn-light" to="/buying-from-abroad">How buying from abroad works</Link>
        </div>
      </div>
    </section>
  )
}

const picks = launches.slice(0, 4)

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
        <span className="spotlight-meta">{p.community}, handover {p.handover}</span>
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
