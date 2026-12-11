import { site } from '../content/site.js'
import { whatsappHref } from './contact.js'

const ENDPOINT = import.meta.env.VITE_ENQUIRY_ENDPOINT

/** How an enquiry leaves the browser, in order of preference. */
export const deliveryChannel = ENDPOINT ? 'endpoint' : site.whatsapp ? 'whatsapp' : site.email ? 'email' : 'none'

export function validateEnquiry({ name, phone, email }) {
  const errors = {}
  if (name.trim().length < 2) errors.name = 'Enter your name.'
  const count = phone.replace(/\D/g, '').length
  if (!/^[+\d\s()-]+$/.test(phone.trim()) || count < 7 || count > 15) {
    errors.phone = 'Enter a phone number we can reach you on, 7 to 15 digits.'
  }
  if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = 'This email address looks incomplete.'
  }
  return errors
}

export function formatEnquiry({ name, phone, email, space, stage, message }) {
  return [
    `New enquiry for ${site.name}`,
    `Name: ${name}`,
    `Phone: ${phone}`,
    email && `Email: ${email}`,
    `Space: ${space}`,
    stage && `Stage: ${stage}`,
    message && `Details: ${message}`,
  ]
    .filter(Boolean)
    .join('\n')
}

/** Resolves with the channel used; rejects if delivery fails. */
export async function sendEnquiry(values) {
  if (deliveryChannel === 'endpoint') {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(values),
      signal: AbortSignal.timeout(15000),
    })
    if (!response.ok) throw new Error(`Enquiry endpoint returned ${response.status}`)
  } else if (deliveryChannel === 'whatsapp') {
    window.open(whatsappHref(formatEnquiry(values)), '_blank', 'noopener')
  } else if (deliveryChannel === 'email') {
    const subject = encodeURIComponent(`Interior enquiry from ${values.name}`)
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${encodeURIComponent(formatEnquiry(values))}`
  }
  return deliveryChannel
}
