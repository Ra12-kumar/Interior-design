# Interior studio website

React + Vite. Every route is pre-rendered to static HTML, so it can be hosted on any static host.

```
npm install
npm run dev       # local development
npm run build     # production site in dist/
npm run preview   # serve dist/ locally
```

## Before launch

1. `src/content/site.js`: name, phone, WhatsApp, email, address, service area, social links.
2. `src/content/services.js` and `src/content/home.js`: confirm the services, process and commitments describe how you really work.
3. `src/content/projects.js`: add real projects; the "Selected work" section then appears.
4. Replace the stock photos in `public/images/` (sources in `PHOTO-CREDITS.md`) and `public/og.jpg`, then set `illustrativePhotography: false`.
5. Copy `.env.example` to `.env` and set `VITE_SITE_URL` and `VITE_ENQUIRY_ENDPOINT`.
6. Have the privacy page checked against the services you use.
7. Set `readyToLaunch: true` and run `npm run build`. The build lists anything still missing.

Without an enquiry endpoint, the form hands the message to WhatsApp, then email. With none configured it tells the visitor nothing was sent.

On your host, enable clean URLs (`/contact` serves `contact.html`; default on Netlify and Cloudflare Pages, `cleanUrls` on Vercel, `try_files $uri $uri.html` on nginx) and serve `404.html` for unknown addresses.
