import { site } from '../content/site.js'
import { services, findService } from '../content/services.js'

const area = site.serviceArea ? ` in ${site.serviceArea}` : ''

const staticPages = {
  '/': {
    title: `${site.name} | Interior Design and Fit-Out${area}`,
    description: `Interior design and fit-out for homes and workplaces${area}, from the first measured drawing to handover.`,
  },
  '/contact': {
    title: `Discuss your project | ${site.name}`,
    description: 'Tell us about your home or workplace and ask for a consultation or an itemised quotation.',
  },
  '/privacy': {
    title: `Privacy | ${site.name}`,
    description: `How ${site.name} handles the details you send through this website.`,
  },
}

export const routes = [...Object.keys(staticPages), ...services.map((s) => `/services/${s.slug}`)]

export function getMeta(pathname) {
  const path = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname
  if (staticPages[path]) return { path, ...staticPages[path] }
  const service = path.startsWith('/services/') && findService(path.slice('/services/'.length))
  if (service) {
    return { path, service, title: `${service.metaTitle}${area} | ${site.name}`, description: service.metaDescription }
  }
  return { path, notFound: true, title: `Page not found | ${site.name}`, description: 'This page does not exist.' }
}

export function structuredData({ path, service }, siteUrl) {
  const url = (to) => (siteUrl ? `${siteUrl}${to}` : undefined)
  const business = {
    '@type': 'HomeAndConstructionBusiness',
    name: site.name,
    description: staticPages['/'].description,
    url: url('/'),
    telephone: site.phone || undefined,
    email: site.email || undefined,
    address: site.address || undefined,
    areaServed: site.serviceArea || undefined,
    sameAs: site.social.length ? site.social.map((s) => s.url) : undefined,
  }
  if (path === '/') return { '@context': 'https://schema.org', ...business }
  if (!service) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.metaTitle,
    description: service.metaDescription,
    url: url(path),
    provider: business,
  }
}
