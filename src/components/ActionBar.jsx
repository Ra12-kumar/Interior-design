import { Link, useLocation } from 'react-router'
import { telHref, whatsappHref } from '../lib/contact.js'

/** Thumb-reach contact actions on small screens. */
export default function ActionBar() {
  const { pathname } = useLocation()
  const whatsapp = whatsappHref()
  if (pathname === '/contact') return null

  return (
    <nav className="action-bar" aria-label="Quick contact">
      {telHref && <a href={telHref}>Call</a>}
      {whatsapp && <a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>}
      <Link className="primary" to="/contact">Start a project</Link>
    </nav>
  )
}
