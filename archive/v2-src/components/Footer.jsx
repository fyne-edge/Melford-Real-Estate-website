import { Link } from 'react-router-dom'
import { site, tel, whatsappLink } from '../data/site'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid wrap">
        <p className="footer-lead">Tell us what you are looking for. A person will reply.</p>
        <address>
          <a href={tel}>{site.phone}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={whatsappLink('Hello Melford, I would like some advice.')} target="_blank" rel="noreferrer">WhatsApp</a>
        </address>
        <nav aria-label="Footer">
          <Link to="/properties">All properties</Link>
          <Link to="/properties?status=off-plan">New developments</Link>
          <Link to="/contact?about=selling">Request a valuation</Link>
          <Link to="/about">About Melford</Link>
        </nav>
        <p>{site.address.map((l) => <span key={l}>{l}</span>)}<span>{site.hours}</span></p>
      </div>
      <img className="footer-skyline" src="/images/skyline-2600.webp" srcSet="/images/skyline-1400.webp 1400w, /images/skyline-2600.webp 2600w" sizes="100vw" alt="" loading="lazy" />
      <p className="footer-legal wrap">© {new Date().getFullYear()} {site.name}</p>
    </footer>
  )
}
