import { Link } from 'react-router'
import { services } from '../content/services.js'
import Photo from './Photo.jsx'

/** Each service gets its own composition, chosen by the CSS class for its slug. */
export default function ServiceShowcase() {
  return (
    <section className="services" id="services" aria-labelledby="services-heading">
      <div className="wrap services-head">
        <h2 id="services-heading">What we take on</h2>
        <p className="lead">Four ways to work with us. Each starts with the problem in the room.</p>
      </div>
      {services.map((service) => (
        <article className={`service service-${service.slug}`} key={service.slug}>
          <div className="service-media">
            <Photo name={service.photo} alt={service.alt} sizes="(min-width: 900px) 60vw, 100vw" />
            {service.secondPhoto && (
              <Photo className="service-inset" name={service.secondPhoto} alt={service.secondAlt} sizes="(min-width: 900px) 20vw, 40vw" />
            )}
          </div>
          <div className="service-text" data-reveal="">
            <p className="service-name">{service.name}</p>
            <h3>{service.heading}</h3>
            <p className="problem">{service.problem}</p>
            <p className="solution">{service.solution}</p>
            <p className="value">{service.value}</p>
            <Link className="arrow-link" to={`/services/${service.slug}`}>{service.cta}</Link>
          </div>
        </article>
      ))}
    </section>
  )
}
