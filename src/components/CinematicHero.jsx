import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { site } from '../content/site.js'
import { whatsappHref } from '../lib/contact.js'
import Photo from './Photo.jsx'
import './CinematicHero.css'

const scenes = [
  { photo: 'scene-lounge', label: 'Panelled lounge', alt: 'Timber-panelled lounge with a buttoned sofa between two lit table lamps' },
  { photo: 'scene-apartment', label: 'City apartment', alt: 'Evening apartment with a low grey sofa, a kitchen island and softly lit ceiling coves' },
  { photo: 'scene-dusk', label: 'Dusk living room', alt: 'Open living and dining room with full-width glazing at dusk' },
]

/** Slowly moving, depth-tilting opening scene. Motion is CSS only, so reduced-motion settings stop it. */
export default function CinematicHero() {
  const [{ active, previous }, setSlides] = useState({ active: 0, previous: null })
  const [playing, setPlaying] = useState(true)
  const [live, setLive] = useState(false)
  const whatsapp = whatsappHref()

  useEffect(() => setLive(true), [])

  const show = (index) =>
    setSlides((current) => (index === current.active ? current : { active: index, previous: current.active }))

  // The room turns very slightly towards the mouse, which gives the photograph depth.
  const tilt = (event) => {
    if (event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--mx', ((event.clientX - box.left) / box.width - 0.5).toFixed(3))
    event.currentTarget.style.setProperty('--my', ((event.clientY - box.top) / box.height - 0.5).toFixed(3))
  }

  return (
    <section
      className="cinema"
      aria-label="Featured interiors"
      data-live={live || undefined}
      data-playing={playing}
      onPointerMove={tilt}
    >
      <div className="cinema-stage">
        {scenes.map((scene, index) => (
          <div
            key={scene.photo}
            className={`scene ${index === active ? 'is-active' : ''} ${index === previous ? 'is-previous' : ''}`}
            aria-hidden={index !== active}
          >
            <Photo name={scene.photo} alt={scene.alt} priority={index === 0} />
          </div>
        ))}
      </div>

      <div className="wrap cinema-content">
        <p className="cinema-eyebrow">{site.descriptor}</p>
        <p className="cinema-title">
          <strong>See the room</strong> <span>before it’s built.</span>
        </p>
        <p className="cinema-sub">Layouts and material samples first. Site work only once you approve.</p>
        <div className="cinema-actions">
          <Link className="button" to="/#planner">Plan your space</Link>
          {whatsapp && (
            <a className="cinema-ghost" href={whatsapp} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
          )}
        </div>

        <div className="cinema-controls">
          {scenes.map((scene, index) => (
            <button
              key={scene.photo}
              type="button"
              className="cinema-tab"
              aria-pressed={index === active}
              onClick={() => show(index)}
            >
              {scene.label}
              <span className="cinema-track">
                {index === active && (
                  <span className="cinema-progress" onAnimationEnd={() => show((active + 1) % scenes.length)} />
                )}
              </span>
            </button>
          ))}
          <button type="button" className="cinema-pause" onClick={() => setPlaying((on) => !on)}>
            {playing ? 'Pause' : 'Play'}
          </button>
        </div>
      </div>
    </section>
  )
}
