import { Link } from 'react-router'
import { services } from '../content/services.js'
import { commitments, questions } from '../content/home.js'
import Photo from '../components/Photo.jsx'
import ServiceShowcase from '../components/ServiceShowcase.jsx'
import Process from '../components/Process.jsx'
import Projects from '../components/Projects.jsx'
import Disciplines from '../components/Disciplines.jsx'
import CinematicHero from '../components/CinematicHero.jsx'
import SpacePlanner from '../components/SpacePlanner.jsx'
import EnquirySection from '../components/EnquirySection.jsx'

export default function Home() {
  return (
    <>
      <CinematicHero />

      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-text">
          <h1 id="hero-heading">Interiors planned around how you <em>actually</em> live and work.</h1>
          <p className="lead">
            Design and fit-out for homes and workplaces, from the first measured drawing to the final walkthrough.
          </p>
          <div className="actions">
            <Link className="button" to="/#enquire">Discuss your project</Link>
            <Link className="arrow-link" to="/#process">See how it works</Link>
          </div>
        </div>
        <div className="hero-photo">
          <Photo name="hero-dining" priority alt="Long timber dining table beside full-height cabinetry and a window onto green hills" sizes="(min-width: 900px) 46vw, 100vw" />
        </div>
        <nav className="hero-index" aria-label="Our services">
          {services.map((service) => (
            <Link key={service.slug} to={`/services/${service.slug}`}>
              <strong>{service.name}</strong>
              <span>{service.navHint}</span>
            </Link>
          ))}
        </nav>
      </section>

      <section className="intro section wrap" aria-labelledby="intro-heading">
        <figure className="intro-photo" data-reveal="">
          <Photo name="light-wall" alt="Window shadows falling across a pale wall above a sofa and round timber table" sizes="(min-width: 900px) 24vw, 62vw" />
        </figure>
        <div className="intro-text" data-reveal="">
          <h2 id="intro-heading">Most rooms don’t need more things. They need better decisions, made in the right order.</h2>
          <div className="columns">
            <p>
              We are an interior design and fit-out studio for homeowners and businesses who want a space considered as a
              whole: where the table goes, where the light comes from, where the clutter will live.
            </p>
            <p>
              So we plan before we buy. Layout first, then wiring and plumbing, then materials and furniture, with the
              cost in front of you before anything is built. It is how you avoid paying twice for the same wall.
            </p>
          </div>
        </div>
      </section>

      <Disciplines />
      <ServiceShowcase />

      <SpacePlanner />

      <figure className="band">
        <Photo name="dining-window" alt="Oak dining table and chairs in front of wide glazed doors facing autumn woodland" />
      </figure>

      <section className="ledger section wrap" aria-labelledby="ledger-heading">
        <h2 id="ledger-heading">The worries people have, and what we put in writing</h2>
        <ul>
          {commitments.map((item) => (
            <li key={item.answer} data-reveal="">
              <p className="worry">{item.worry}</p>
              <h3>{item.answer}</h3>
              <p>{item.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <Process />
      <Projects />

      <section className="faq section wrap" id="questions" aria-labelledby="faq-heading">
        <h2 id="faq-heading">Before you get in touch</h2>
        <div>
          {questions.map((item) => (
            <details key={item.q} name="faq">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <EnquirySection />
    </>
  )
}
