import { Link } from 'react-router'
import { site } from '../content/site.js'
import { services } from '../content/services.js'
import { mailHref, telHref, whatsappHref } from '../lib/contact.js'
import Logo from './Logo.jsx'

export default function Footer() {
  const whatsapp = whatsappHref()

  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Logo />
          <p>Interiors for homes and workplaces{site.serviceArea && ` in ${site.serviceArea}`}.</p>
        </div>
        <nav aria-label="Services">
          <h2>Services</h2>
          <ul>
            {services.map((service) => (
              <li key={service.slug}>
                <Link to={`/services/${service.slug}`}>{service.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Studio">
          <h2>Studio</h2>
          <ul>
            <li><Link to="/#process">How we work</Link></li>
            <li><Link to="/#questions">Common questions</Link></li>
            <li><Link to="/privacy">Privacy</Link></li>
          </ul>
        </nav>
        <div>
          <h2>Contact</h2>
          <ul>
            {telHref && <li><a href={telHref}>{site.phone}</a></li>}
            {whatsapp && <li><a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp</a></li>}
            {mailHref && <li><a href={mailHref}>{site.email}</a></li>}
            {site.address && <li>{site.address}</li>}
            {site.hours && <li>{site.hours}</li>}
            {site.social.map((item) => (
              <li key={item.url}><a href={item.url} target="_blank" rel="noreferrer">{item.label}</a></li>
            ))}
            <li><Link to="/contact">Send an enquiry</Link></li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-base">
        <p>© {new Date().getFullYear()} {site.name}</p>
        {site.illustrativePhotography && <p>Photographs are illustrative stock images, not our completed projects.</p>}
      </div>
    </footer>
  )
}
