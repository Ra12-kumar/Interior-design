import { site } from '../content/site.js'

const digits = (value) => value.replace(/\D/g, '')

export const telHref = site.phone ? `tel:+${digits(site.phone)}` : ''
export const mailHref = site.email ? `mailto:${site.email}` : ''

export function whatsappHref(message = `Hello ${site.name}, I would like to discuss an interior project.`) {
  return site.whatsapp ? `https://wa.me/${digits(site.whatsapp)}?text=${encodeURIComponent(message)}` : ''
}
