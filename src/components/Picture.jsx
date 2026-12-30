import { useEffect, useRef, useState } from 'react'

export default function Picture({ name, alt = '', sizes = '100vw', eager = false, className = '' }) {
  const ref = useRef(null)
  const [ready, setReady] = useState(false)

  // A cached image can finish before React attaches onLoad.
  useEffect(() => {
    if (ref.current.complete) setReady(true)
  }, [])

  return (
    <img
      ref={ref}
      className={`photo ${ready ? 'is-ready' : ''} ${className}`}
      src={`/images/${name}-1800.webp`}
      srcSet={`/images/${name}-800.webp 800w, /images/${name}-1800.webp 1800w`}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onLoad={() => setReady(true)}
      onError={() => setReady(true)}
    />
  )
}
