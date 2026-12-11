import Photo from './Photo.jsx'
import EnquiryForm from './EnquiryForm.jsx'

export default function EnquirySection({ defaultSpace }) {
  return (
    <section className="enquiry" id="enquire" aria-labelledby="enquire-heading">
      <div className="enquiry-photo">
        <Photo name="evening-stair" alt="Timber staircase above a dining table lit by a black pendant lamp" sizes="(min-width: 900px) 42vw, 100vw" />
      </div>
      <div className="enquiry-body" data-reveal="">
        <h2 id="enquire-heading">Tell us about the space</h2>
        <p className="lead">
          A few details are enough to start. Next comes a conversation, then a site visit if it makes sense for both of us.
        </p>
        <EnquiryForm defaultSpace={defaultSpace} />
      </div>
    </section>
  )
}
