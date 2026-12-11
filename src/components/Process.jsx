import { processSteps } from '../content/home.js'
import Photo from './Photo.jsx'

export default function Process() {
  return (
    <section className="process section" id="process" aria-labelledby="process-heading">
      <div className="wrap process-grid">
        <div>
          <h2 id="process-heading">Five stages, and nothing is built without your approval</h2>
          <p className="lead">You always know what is happening, what comes next and what we need from you.</p>
          <div className="process-photo">
            <Photo name="swatches" alt="Hand fanning out colour samples over a drawing on a timber desk" sizes="(min-width: 900px) 34vw, 100vw" />
          </div>
        </div>
        <ol className="steps">
          {processSteps.map((step) => (
            <li key={step.title} data-reveal="">
              <h3>{step.title}</h3>
              <p>{step.detail}</p>
              <p className="yours"><span>Your part</span> {step.yours}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
