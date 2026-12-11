import { Link } from 'react-router'
import { site } from '../content/site.js'
import './Disciplines.css'

/** Confirm each discipline is one you offer before launch. */
const disciplines = [
  {
    eyebrow: 'The built shell',
    title: 'Architecture',
    text: 'Walls, openings and daylight decide how a building feels long before furniture arrives. We shape structure and plan around the site, the climate and the people using it.',
    to: '/contact',
  },
  {
    eyebrow: 'Rooms with a purpose',
    title: 'Interior Design',
    text: 'Layout, lighting, materials and services worked out together, so each room does its job well and still feels connected to the rooms around it.',
    to: '/#services',
  },
  {
    eyebrow: 'The finishing layer',
    title: 'Interior Styling',
    text: 'Colour, textiles, art and objects chosen with restraint. This is the layer that turns a finished room into one that is recognisably yours.',
    to: '/contact',
  },
  {
    eyebrow: 'Drawn to fit',
    title: 'Furniture Design',
    text: 'Pieces drawn for the wall, the corner and the way you sit, store and work, when nothing off the shelf is quite the right size.',
    to: '/services/kitchens-and-wardrobes',
  },
]

export default function Disciplines() {
  return (
    <section className="disciplines" aria-labelledby="disciplines-heading">
      <header className="wrap disciplines-head">
        <h2 id="disciplines-heading">From the first line to the last detail</h2>
        <p>Four disciplines that are usually bought separately, considered as one piece of work.</p>
      </header>
      <ol className="wrap disciplines-grid">
        {disciplines.map((item, index) => {
          const number = String(index + 1).padStart(2, '0')
          return (
            <li className="discipline" key={item.title} data-reveal="">
              <span className="discipline-number" aria-hidden="true">{number}</span>
              <span className="discipline-arrow" aria-hidden="true">↗</span>
              <p className="discipline-eyebrow">{item.eyebrow}</p>
              <h3>
                <Link to={item.to}>{item.title}</Link>
                <i aria-hidden="true">.</i>
              </h3>
              <p className="discipline-text">{item.text}</p>
              <p className="discipline-foot" aria-hidden="true">{number} / {site.name}</p>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
