import { projects } from '../content/projects.js'

export default function Projects() {
  if (!projects.length) return null

  return (
    <section className="section wrap" id="work" aria-labelledby="work-heading">
      <h2 id="work-heading">Selected work</h2>
      {projects.map((project) => (
        <article className="project" key={project.title} data-reveal="">
          <img src={project.image} alt={project.alt} loading="lazy" decoding="async" />
          <div>
            <h3>{project.title}</h3>
            <p className="muted">{project.location}</p>
            <dl>
              <dt>Challenge</dt><dd>{project.challenge}</dd>
              <dt>Solution</dt><dd>{project.solution}</dd>
              {project.outcome && <><dt>Outcome</dt><dd>{project.outcome}</dd></>}
            </dl>
          </div>
        </article>
      ))}
    </section>
  )
}
