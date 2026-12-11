import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { site } from '../content/site.js'
import { services } from '../content/services.js'
import { telHref } from '../lib/contact.js'
import Logo from './Logo.jsx'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const dropdown = useRef(null)
  const toggle = useRef(null)
  const { key } = useLocation()

  const closeAll = () => {
    setMenuOpen(false)
    setServicesOpen(false)
  }

  useEffect(closeAll, [key])

  useEffect(() => {
    if (!menuOpen && !servicesOpen) return undefined
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      const trigger = menuOpen ? toggle.current : dropdown.current.querySelector('button')
      closeAll()
      trigger.focus()
    }
    const onPointer = (event) => {
      if (!dropdown.current.contains(event.target)) setServicesOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    document.body.classList.toggle('menu-locked', menuOpen)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
      document.body.classList.remove('menu-locked')
    }
  }, [menuOpen, servicesOpen])

  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Logo />
        <button
          ref={toggle}
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" className="site-nav" data-open={menuOpen} aria-label="Main">
          <div className="dropdown" ref={dropdown}>
            <button
              type="button"
              className="nav-link"
              aria-expanded={servicesOpen}
              aria-controls="services-menu"
              onClick={() => setServicesOpen((open) => !open)}
            >
              Services
            </button>
            <ul id="services-menu" className="dropdown-panel" data-open={servicesOpen}>
              {services.map((service) => (
                <li key={service.slug}>
                  <Link to={`/services/${service.slug}`}>
                    <strong>{service.name}</strong>
                    <span>{service.navHint}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Link className="nav-link" to="/#process">Process</Link>
          <Link className="nav-link" to="/#questions">Questions</Link>
          <Link className="nav-link" to="/contact">Contact</Link>
          {telHref && <a className="nav-link" href={telHref}>{site.phone}</a>}
          <Link className="button button-small" to="/contact">Start a project</Link>
        </nav>
      </div>
    </header>
  )
}
