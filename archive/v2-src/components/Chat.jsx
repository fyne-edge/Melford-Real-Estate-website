import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { whatsappLink } from '../data/site'
import { WhatsAppIcon } from './Icons'

/* Stays out of the way of the search bar on the home page's opening screen. */
export default function Chat() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.4)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      className={`chat ${pathname === '/' && !scrolled ? 'is-away' : ''} ${pathname.startsWith('/properties/') ? 'on-detail' : ''}`}
      href={whatsappLink('Hello Melford, I would like some advice.')}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <WhatsAppIcon />
    </a>
  )
}
