import { useState } from 'react'
import { site } from '../content/site.js'
import { services } from '../content/services.js'
import { mailHref, whatsappHref } from '../lib/contact.js'
import Photo from './Photo.jsx'
import './SpacePlanner.css'

const feels = [
  { value: 'Warm and natural', photo: 'feel-warm', alt: 'Two olive armchairs against a lit timber slat wall' },
  { value: 'Light and calm', photo: 'feel-light', alt: 'White dining table with tan chairs in a daylit open kitchen' },
  { value: 'Dark and rich', photo: 'feel-dark', alt: 'Black cabinetry and stone framed by walnut panelling' },
]
const timings = ['As soon as possible', 'In 1 to 3 months', 'Later this year', 'Just exploring']

function Choices({ legend, name, options, value, onChange }) {
  return (
    <fieldset>
      <legend>{legend}</legend>
      <div className="chips">
        {options.map((option) => (
          <label className="chip" key={option}>
            <input type="radio" name={name} checked={value === option} onChange={() => onChange(name, option)} />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

/** Visitors tap three choices and get a ready-written message to send from their own WhatsApp or email. */
export default function SpacePlanner() {
  const [plan, setPlan] = useState({ space: '', feel: '', timing: '', name: '' })
  const set = (key, value) => setPlan((current) => ({ ...current, [key]: value }))

  const message = [
    `Hello ${site.name}, I would like to discuss an interior project.`,
    plan.space && `Space: ${plan.space}`,
    plan.feel && `Style I like: ${plan.feel}`,
    plan.timing && `Start: ${plan.timing}`,
    plan.name.trim() && `My name is ${plan.name.trim()}.`,
  ]
    .filter(Boolean)
    .join('\n')

  const whatsapp = whatsappHref(message)
  const email = mailHref && `${mailHref}?subject=${encodeURIComponent('Interior project enquiry')}&body=${encodeURIComponent(message)}`

  if (!whatsapp && !email) return null

  return (
    <section className="planner section" id="planner" aria-labelledby="planner-heading">
      <div className="wrap planner-grid">
        <div>
          <h2 id="planner-heading">Plan your space in three taps</h2>
          <p className="lead">Choose what fits. Your message writes itself, and you send it when you are ready.</p>

          <Choices legend="What are we designing?" name="space" value={plan.space} onChange={set} options={services.map((service) => service.name)} />

          <fieldset>
            <legend>Which feel is closest to what you want?</legend>
            <div className="feels">
              {feels.map((feel) => (
                <label className="feel" key={feel.value}>
                  <input type="radio" name="feel" checked={plan.feel === feel.value} onChange={() => set('feel', feel.value)} />
                  <Photo name={feel.photo} alt={feel.alt} sizes="(min-width: 900px) 18vw, 30vw" />
                  <span>{feel.value}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <Choices legend="When would you like to start?" name="timing" value={plan.timing} onChange={set} options={timings} />
        </div>

        <div className="planner-send">
          <h3>Your message</h3>
          <p className="bubble" aria-live="polite">{message}</p>
          <label className="planner-name">
            Your name <span>optional</span>
            <input value={plan.name} onChange={(event) => set('name', event.target.value)} autoComplete="name" maxLength={60} />
          </label>
          {whatsapp && <a className="button send-whatsapp" href={whatsapp} target="_blank" rel="noreferrer">Send on WhatsApp</a>}
          {email && <a className="send-email" href={email}>Send by email instead</a>}
          <p className="planner-note">Nothing is sent until you press send in WhatsApp or your email app.</p>
        </div>
      </div>
    </section>
  )
}
