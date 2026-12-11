import { useId, useRef, useState } from 'react'
import { Link } from 'react-router'
import { services } from '../content/services.js'
import { whatsappHref, telHref } from '../lib/contact.js'
import { deliveryChannel, formatEnquiry, sendEnquiry, validateEnquiry } from '../lib/enquiry.js'

const stages = ['Just exploring', 'Have possession or a lease', 'Ready to start within three months', 'Work already under way']

const outcomes = {
  endpoint: ['Your enquiry has been sent.', 'We will contact you on the number you gave to arrange a first conversation.'],
  whatsapp: ['Press send in WhatsApp to finish.', 'We opened a message with your details. It reaches us once you send it.'],
  email: ['Send the email to finish.', 'We prepared a message in your email app. It reaches us once you send it.'],
  none: ['This form is not connected yet.', 'Nothing was sent. Copy your details below and share them with us directly.'],
}

export default function EnquiryForm({ defaultSpace = '' }) {
  const id = useId()
  const form = useRef(null)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ state: 'idle' })
  const [copied, setCopied] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const { website, ...values } = Object.fromEntries(new FormData(event.currentTarget))
    const found = validateEnquiry(values)
    setErrors(found)
    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      form.current.elements[firstInvalid].focus()
      return
    }
    if (website) return // Honeypot: only automated submissions fill this hidden field.

    setStatus({ state: 'sending' })
    setCopied(false)
    try {
      const channel = await sendEnquiry(values)
      setStatus({ state: 'done', channel, summary: formatEnquiry(values) })
    } catch (error) {
      console.error(error)
      setStatus({ state: 'failed', summary: formatEnquiry(values) })
    }
  }

  if (status.state === 'done') {
    const [title, text] = outcomes[status.channel]
    return (
      <div className="form-outcome" role="status">
        <h3>{title}</h3>
        <p>{text}</p>
        {status.channel === 'none' && (
          <>
            <pre>{status.summary}</pre>
            <button
              type="button"
              className="button"
              onClick={() => navigator.clipboard.writeText(status.summary).then(() => setCopied(true))}
            >
              {copied ? 'Copied' : 'Copy details'}
            </button>
          </>
        )}
        <button type="button" className="text-button" onClick={() => setStatus({ state: 'idle' })}>
          Write another enquiry
        </button>
      </div>
    )
  }

  const field = (name) => ({
    id: `${id}-${name}`,
    name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${id}-${name}-error` : undefined,
    onChange: errors[name] ? () => setErrors((current) => ({ ...current, [name]: undefined })) : undefined,
  })
  const errorFor = (name) =>
    errors[name] && <p className="field-error" id={`${id}-${name}-error`}>{errors[name]}</p>
  const whatsapp = status.state === 'failed' && whatsappHref(status.summary)

  return (
    <form ref={form} className="enquiry-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor={`${id}-name`}>Your name</label>
        <input {...field('name')} autoComplete="name" />
        {errorFor('name')}
      </div>
      <div className="field">
        <label htmlFor={`${id}-phone`}>Phone</label>
        <input {...field('phone')} type="tel" autoComplete="tel" />
        {errorFor('phone')}
      </div>
      <div className="field">
        <label htmlFor={`${id}-email`}>Email <span>optional</span></label>
        <input {...field('email')} type="email" autoComplete="email" />
        {errorFor('email')}
      </div>
      <div className="field">
        <label htmlFor={`${id}-space`}>What is it for?</label>
        <select id={`${id}-space`} name="space" defaultValue={defaultSpace || 'Not sure yet'}>
          {services.map((service) => <option key={service.slug}>{service.name}</option>)}
          <option>Not sure yet</option>
        </select>
      </div>
      <div className="field field-wide">
        <label htmlFor={`${id}-stage`}>Where are you now? <span>optional</span></label>
        <select id={`${id}-stage`} name="stage" defaultValue="">
          <option value="">Choose one</option>
          {stages.map((stage) => <option key={stage}>{stage}</option>)}
        </select>
      </div>
      <div className="field field-wide">
        <label htmlFor={`${id}-message`}>About the space <span>optional</span></label>
        <textarea id={`${id}-message`} name="message" rows="3" maxLength="1500" placeholder="Area, location, rooms involved, timing" />
      </div>
      <div className="trap" aria-hidden="true">
        <label htmlFor={`${id}-website`}>Website</label>
        <input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {status.state === 'failed' && (
        <p className="form-alert field-wide" role="alert">
          Your enquiry did not go through. Please try again
          {whatsapp && <>, or <a href={whatsapp} target="_blank" rel="noreferrer">send it on WhatsApp</a></>}
          {telHref && <>, or <a href={telHref}>call us</a></>}.
        </p>
      )}

      <div className="form-submit field-wide">
        <button className="button" type="submit" disabled={status.state === 'sending'}>
          {status.state === 'sending'
            ? 'Sending…'
            : deliveryChannel === 'whatsapp' ? 'Continue on WhatsApp' : 'Request a consultation'}
        </button>
        <p>We use these details only to reply to you. <Link to="/privacy">Privacy</Link></p>
      </div>
    </form>
  )
}
