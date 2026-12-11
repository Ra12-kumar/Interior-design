import { Link, useParams } from 'react-router'
import { findService, services } from '../content/services.js'
import Photo from '../components/Photo.jsx'
import EnquirySection from '../components/EnquirySection.jsx'
import NotFound from './NotFound.jsx'

export default function ServicePage() {
  const service = findService(useParams().slug)
  if (!service) return <NotFound />

  return (
    <>
      <div className="wrap page-head">
        <p className="breadcrumb">
          <Link to="/#services">Services</Link> / <span aria-current="page">{service.name}</span>
        </p>
        <h1>{service.heading}</h1>
        <Link className="button" to={`/services/${service.slug}#enquire`}>{service.cta}</Link>
      </div>
      <figure className="page-photo wrap">
        <Photo name={service.photo} alt={service.alt} priority sizes="(min-width: 1280px) 1200px, 100vw" />
      </figure>

      <section className="section wrap detail" aria-label="How we approach it">
        <dl className="detail-rows">
          <div><dt>The problem</dt><dd>{service.problem}</dd></div>
          <div><dt>What we do</dt><dd>{service.solution}</dd></div>
          <div><dt>What you gain</dt><dd>{service.value}</dd></div>
        </dl>
        <div className="detail-includes">
          <h2>What the work covers</h2>
          <ul>
            {service.includes.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <p className="muted">The exact scope is set out in your quotation. <Link to="/#process">See the five stages</Link>.</p>
          {service.secondPhoto && (
            <Photo name={service.secondPhoto} alt={service.secondAlt} sizes="(min-width: 900px) 35vw, 100vw" />
          )}
        </div>
      </section>

      <nav className="wrap other-services" aria-label="Other services">
        <h2>Also from us</h2>
        {services.filter((other) => other.slug !== service.slug).map((other) => (
          <Link key={other.slug} to={`/services/${other.slug}`}>
            <strong>{other.name}</strong>
            <span>{other.navHint}</span>
          </Link>
        ))}
      </nav>

      <EnquirySection defaultSpace={service.name} />
    </>
  )
}
