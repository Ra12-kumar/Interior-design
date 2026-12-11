import { site } from '../content/site.js'
import { mailHref } from '../lib/contact.js'

export default function Privacy() {
  return (
    <article className="section wrap prose">
      <h1>Privacy</h1>
      <p>This page explains what happens to the details you send {site.name} through this website.</p>
      <h2>What we collect</h2>
      <p>Only what you type into the enquiry form: your name, phone number and, if you choose, your email address and notes about your project.</p>
      <h2>Why we use it</h2>
      <p>To reply to your enquiry, arrange a consultation and prepare a quotation. We do not sell it or use it for unrelated marketing.</p>
      <h2>Who handles it</h2>
      <p>Your message may pass through the form, email or messaging service we use to receive it. Those services have their own privacy terms.</p>
      <h2>Cookies and tracking</h2>
      <p>This website sets no advertising or analytics cookies.</p>
      <h2>Your choices</h2>
      <p>
        You can ask us to show, correct or delete the details you sent
        {mailHref ? <> by writing to <a href={mailHref}>{site.email}</a></> : ' by contacting us'}.
      </p>
    </article>
  )
}
