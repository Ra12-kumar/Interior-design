import { site } from '../content/site.js'
import { mailHref, telHref, whatsappHref } from '../lib/contact.js'
import EnquiryForm from '../components/EnquiryForm.jsx'

export default function Contact() {
  const whatsapp = whatsappHref()

  return (
    <section className="contact section wrap">
      <div>
        <h1>Discuss your project</h1>
        <p className="lead">Ask for a consultation or a quotation. A rough idea is enough to begin.</p>
        <ul className="contact-lines">
          {telHref && <li><span>Call</span><a href={telHref}>{site.phone}</a></li>}
          {whatsapp && <li><span>WhatsApp</span><a href={whatsapp} target="_blank" rel="noreferrer">Start a chat</a></li>}
          {mailHref && <li><span>Email</span><a href={mailHref}>{site.email}</a></li>}
          {site.address && <li><span>Studio</span>{site.address}</li>}
          {site.hours && <li><span>Hours</span>{site.hours}</li>}
        </ul>
        <h2>What happens next</h2>
        <ol className="next-steps">
          <li>We read your details and get in touch.</li>
          <li>A short conversation about the space, timing and budget.</li>
          <li>If it is a good fit, we arrange a site visit.</li>
        </ol>
      </div>
      <EnquiryForm />
    </section>
  )
}
