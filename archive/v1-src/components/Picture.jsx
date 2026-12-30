export default function Picture({ name, alt = '', sizes = '100vw', eager = false, className }) {
  return (
    <img
      className={className}
      src={`/images/${name}-1800.webp`}
      srcSet={`/images/${name}-800.webp 800w, /images/${name}-1800.webp 1800w`}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}
