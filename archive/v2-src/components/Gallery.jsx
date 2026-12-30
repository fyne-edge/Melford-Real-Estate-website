import { useRef, useState } from 'react'
import { gsap, useGSAP, MOTION } from '../lib/gsap'
import Lightbox from './Lightbox'
import Picture from './Picture'

/* One large photo and two smaller ones on desktop, a swipeable strip on phones. Any photo opens full screen. */
export default function Gallery({ images, title }) {
  const root = useRef(null)
  const [open, setOpen] = useState(null)
  const [seen, setSeen] = useState(1)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION, () => {
      gsap.from('.gallery-grid > button', { clipPath: 'inset(100% 0% 0% 0% round 22px)', duration: 1.5, stagger: 0.12, ease: 'expo.out', clearProps: 'clipPath' })
    })
  }, { scope: root })

  return (
    <section className="gallery" aria-label="Photographs" ref={root}>
      <div className="gallery-grid" onScroll={(e) => setSeen(Math.round(e.currentTarget.scrollLeft / e.currentTarget.children[0].offsetWidth) + 1)}>
        {images.map((name, i) => (
          <button key={name} type="button" aria-label={`Open photograph ${i + 1} of ${images.length}`} onClick={() => setOpen(i)}>
            <Picture name={name} eager={i < 3} sizes={i ? '(min-width: 900px) 30vw, 92vw' : '(min-width: 900px) 62vw, 92vw'} />
          </button>
        ))}
      </div>
      <button className="gallery-all" type="button" onClick={() => setOpen(0)}>View all {images.length} photos</button>
      <p className="gallery-count" aria-hidden="true">{Math.min(seen, images.length)} / {images.length}</p>
      {open !== null && <Lightbox images={images} title={title} index={open} onMove={setOpen} onClose={() => setOpen(null)} />}
    </section>
  )
}
