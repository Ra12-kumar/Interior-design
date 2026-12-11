import { mailHref, whatsappHref } from '../lib/contact.js'
import './ContactDock.css'

/** Always-available contact shortcuts on larger screens; phones already have the bottom action bar. */
export default function ContactDock() {
  const whatsapp = whatsappHref()
  if (!whatsapp && !mailHref) return null

  return (
    <nav className="contact-dock" aria-label="Contact shortcuts">
      {whatsapp && (
        <a className="dock-whatsapp" href={whatsapp} target="_blank" rel="noreferrer">
          <span>WhatsApp us</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.6-1.2A9 9 0 1 0 12 3Z" />
            <path d="M9 8.2c-.6.3-1 1-.9 1.9.4 2.8 3 5.4 5.8 5.8.9.1 1.600-.3 1.9-.9l.1-.9-2-1-.9.9c-1.200-.5-2.200-1.500-2.700-2.700l.9-.9-1-2z" />
          </svg>
        </a>
      )}
      {mailHref && (
        <a className="dock-mail" href={mailHref}>
          <span>Mail us</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 6h18v12H3zM3.500 6.500 12 13l8.500-6.500" />
          </svg>
        </a>
      )}
    </nav>
  )
}
