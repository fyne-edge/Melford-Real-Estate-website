import { useEffect, useRef } from 'react'
import { lockScroll } from '../lib/smoothScroll'
import Picture from './Picture'
import { Arrow } from './Icons'

export default function Lightbox({ images, title, index, onMove, onClose }) {
  const dialog = useRef(null)
  const press = useRef(null)
  const total = images.length
  const step = (by) => onMove((index + by + total) % total)

  useEffect(() => {
    dialog.current.showModal()
    lockScroll(true)
    return () => lockScroll(false)
  }, [])

  function onKeyDown(e) {
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }

  function onPointerUp(e) {
    if (press.current === null) return
    const dx = e.clientX - press.current
    press.current = null
    if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1)
  }

  return (
    <dialog className="lightbox" ref={dialog} aria-label={`Photographs of ${title}`} onClose={onClose} onKeyDown={onKeyDown}>
      <div className="lightbox-stage" onPointerDown={(e) => { press.current = e.clientX }} onPointerUp={onPointerUp} onPointerCancel={() => { press.current = null }}>
        {images.map((name, i) => (
          <div key={name} className={i === index ? 'is-active' : ''} aria-hidden={i !== index}>
            <Picture name={name} eager alt={`${title}, photograph ${i + 1}`} />
          </div>
        ))}
      </div>
      <div className="lightbox-bar">
        <p aria-live="polite">{index + 1} of {total}</p>
        <div className="arrows">
          <button type="button" aria-label="Previous photograph" onClick={() => step(-1)}><Arrow back /></button>
          <button type="button" aria-label="Next photograph" onClick={() => step(1)}><Arrow /></button>
        </div>
        <button className="lightbox-close" type="button" onClick={() => dialog.current.close()}>Close</button>
      </div>
    </dialog>
  )
}
