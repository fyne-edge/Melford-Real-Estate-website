import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="page wrap empty">
      <title>Page not found | Melford Real Estate</title>
      <h1>This page is not here</h1>
      <p>The home may have been sold or the link may be out of date.</p>
      <Link className="btn" to="/properties">See current properties</Link>
    </div>
  )
}
