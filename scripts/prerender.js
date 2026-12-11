import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { loadEnv } from 'vite'

const env = loadEnv('production', process.cwd())
const siteUrl = (env.VITE_SITE_URL || '').replace(/\/$/, '')
const { render, routes, getMeta, structuredData, site } = await import(
  pathToFileURL(join(process.cwd(), 'dist-ssr/entry-server.js')).href
)
const template = await readFile('dist/index.html', 'utf8')

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function head(meta) {
  const { path, title, description, notFound } = meta
  const tags = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${escape(site.name)}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
  ]
  if (!site.readyToLaunch || notFound) tags.push('<meta name="robots" content="noindex" />')
  if (siteUrl && !notFound) {
    tags.push(
      `<link rel="canonical" href="${siteUrl}${path}" />`,
      `<meta property="og:url" content="${siteUrl}${path}" />`,
      `<meta property="og:image" content="${siteUrl}/og.jpg" />`,
    )
  }
  const data = structuredData(meta, siteUrl)
  if (data) tags.push(`<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`)
  return tags.join('\n    ')
}

async function writePage(url, file) {
  // React emits image preload hints ahead of the markup; they belong in <head>.
  const [, preloads, body] = render(url).match(/^((?:<link [^>]*>)*)([\s\S]*)$/)
  const html = template
    .replace('<!--head-->', () => `${head(getMeta(url))}\n    ${preloads}`)
    .replace('<!--app-->', () => body)
  const target = join('dist', file)
  await mkdir(dirname(target), { recursive: true })
  await writeFile(target, html)
}

for (const route of routes) {
  await writePage(route, route === '/' ? 'index.html' : `${route.slice(1)}.html`)
}
await writePage('/404', '404.html')

const robots = ['User-agent: *', 'Allow: /']
if (siteUrl && site.readyToLaunch) {
  const urls = routes.map((route) => `  <url><loc>${siteUrl}${route}</loc></url>`).join('\n')
  await writeFile(
    'dist/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  )
  robots.push(`Sitemap: ${siteUrl}/sitemap.xml`)
}
await writeFile('dist/robots.txt', `${robots.join('\n')}\n`)
await rm('dist-ssr', { recursive: true, force: true })

console.log(`Pre-rendered ${routes.length} pages and 404.html`)

const noContact = !site.phone && !site.whatsapp && !site.email
const missing = [
  !site.readyToLaunch && 'site.readyToLaunch is false: pages are marked noindex and no sitemap is written',
  !siteUrl && 'VITE_SITE_URL is not set: no canonical URLs, social image or sitemap',
  noContact && 'No phone, WhatsApp or email in src/content/site.js',
  !env.VITE_ENQUIRY_ENDPOINT && !site.whatsapp && !site.email && 'The enquiry form has nowhere to send',
].filter(Boolean)
if (missing.length) console.warn(`\nBefore launch:\n- ${missing.join('\n- ')}`)
