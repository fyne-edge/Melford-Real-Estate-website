import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { lockScroll } from '../lib/smoothScroll'
import { site, tel } from '../data/site'
import { currencies, setCurrency, useMoney } from '../lib/money'
import { useSaved } from '../lib/saved'
import { Heart } from './Icons'

const links = [
  { to: '/properties?status=off-plan', label: 'Off-plan' },
  { to: '/properties?status=buy', label: 'Ready homes' },
  { to: '/properties?status=rent', label: 'Rent' },
  { to: '/buying-from-abroad', label: 'Buying from abroad' },
  { to: '/about', label: 'About' },
]

export default function Header() {
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const [state, setState] = useState('top') // top | shown | hidden
  const toggle = useRef(null)
  const saved = useSaved().length
  const { unit } = useMoney()
  const here = location.pathname + location.search

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (y < 40) setState('top')
      else if (Math.abs(y - last) > 6) setState(y > last && y > 240 ? 'hidden' : 'shown')
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [here])

  useEffect(() => {
    lockScroll(open)
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    const wide = window.matchMedia('(min-width: 900px)')
    const onWide = () => wide.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  return (
    <>
      <header className={`header is-${open ? 'open' : state} ${location.pathname === '/' ? 'on-photo' : ''}`}>
        <Link className="logo" to="/" aria-label="Melford Real Estate, home">Melford</Link>
        <nav className="nav" aria-label="Main">
          {links.map((l) => (
            <Link key={l.to} to={l.to} aria-current={here === l.to ? 'page' : undefined}>{l.label}</Link>
          ))}
        </nav>
        <Currency unit={unit} />
        <Link className="saved-link" to="/properties?saved=1" aria-label={`Saved homes, ${saved}`}><Heart filled={saved > 0} />{saved > 0 && <span>{saved}</span>}</Link>
        <Link className="btn header-cta" to="/contact">Speak to an advisor</Link>
        <button ref={toggle} className="menu-toggle" type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </header>
      <div id="menu" className={`menu ${open ? 'is-open' : ''}`} inert={!open}>
        <nav aria-label="Mobile">
          {[...links, { to: '/contact?about=selling', label: 'Sell' }, { to: '/contact', label: 'Contact' }].map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)}>{l.label}</Link>
          ))}
        </nav>
        <div className="menu-foot"><a className="menu-phone" href={tel}>{site.phone}</a><Currency unit={unit} /></div>
      </div>
    </>
  )
}

function Currency({ unit }) {
  return (
    <div className="currency" role="group" aria-label="Show prices in">
      {currencies.map((c) => (
        <button key={c} type="button" aria-pressed={unit === c} onClick={() => setCurrency(c)}>{c}</button>
      ))}
    </div>
  )
}
