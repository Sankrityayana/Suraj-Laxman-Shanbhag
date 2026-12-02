import { Link, useParams } from 'react-router-dom'
import { projects } from '../content'
import { usePageMeta } from '../lib/seo'
import NotFound from './NotFound'

export default function Project() {
  const { slug } = useParams<{ slug: string }>()
  const project = projects.find((p) => p.slug === slug)

  usePageMeta(
    project
      ? `${project.title} — SOC / SIEM project — Suraj Laxman Shanbhag`
      : 'Not found — Suraj Laxman Shanbhag',
    project?.summary ?? 'That page does not exist.',
  )

  if (!project) return <NotFound />

  const others = projects.filter((p) => p.slug !== project.slug)
  const next = others[0]

  return (
    <article>
      <header className="page-head">
        <div className="shell">
          <Link to="/work" className="back">
            ← All projects
          </Link>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10 }}>
            <span className="label">
              {project.num} / {project.category}
            </span>
            <span className="label">{project.year}</span>
          </div>

          <h1 style={{ marginTop: 16, maxWidth: '22ch' }}>{project.title}</h1>
          <p className="lede" style={{ marginTop: 14 }}>
            {project.summary}
          </p>

          <div className="hero__actions">
            {project.link && (
              <a href={project.link} target="_blank" rel="noreferrer" className="btn btn--primary">
                View repository ↗
              </a>
            )}
            <Link to="/work" className="btn">
              All projects
            </Link>
          </div>

          <dl className="meta-grid">
            {project.meta.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>

          {project.figures.length > 0 && (
            <div className="figures">
              {project.figures.map((figure) => (
                <div className="figure" key={figure.label}>
                  <b>{figure.value}</b>
                  <span>{figure.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </header>

      <div className="shell">
        <section className="para reveal">
          <h2>Overview</h2>
          <p>{project.overview}</p>
        </section>

        <section className="para reveal">
          <h2>What I built</h2>
          <ol className="steps">
            {project.steps.map((step) => (
              <li key={step}>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </section>

        {project.detections && project.detections.length > 0 && (
          <section className="para reveal">
            <h2>Detection use cases</h2>
            <div className="detections">
              {project.detections.map((detection, i) => (
                <div className="detection" key={detection.name}>
                  <span className="detection__num">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{detection.name}</h3>
                    <p>{detection.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {project.eventIds && project.eventIds.length > 0 && (
          <section className="para reveal">
            <h2>Event IDs covered</h2>
            <ul className="event-ids">
              {project.eventIds.map((event) => (
                <li key={event.id}>
                  <code>{event.id}</code>
                  <span>{event.use}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {project.skills && project.skills.length > 0 && (
          <section className="para reveal">
            <h2>Skills demonstrated</h2>
            <ul className="skills">
              {project.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </section>
        )}

        {project.outcomes && project.outcomes.length > 0 && (
          <section className="para reveal">
            <h2>Outcomes</h2>
            <ul className="outcomes">
              {project.outcomes.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>
          </section>
        )}

        {project.limitations && (
          <section className="para reveal">
            <h2>Scope and limitations</h2>
            <p className="limitation">{project.limitations}</p>
          </section>
        )}

        <section className="para reveal">
          <h2>What this taught me</h2>
          <p
            style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontSize: 21,
              lineHeight: 1.35,
              color: 'var(--ink)',
            }}
          >
            {project.learned}
          </p>
        </section>

        {project.keywords && project.keywords.length > 0 && (
          <section className="para reveal">
            <h2>Keywords</h2>
            <p className="keywords">{project.keywords.join(' · ')}</p>
          </section>
        )}

        {next && (
          <Link to={`/work/${next.slug}`} className="next">
            <span className="label">Next project</span>
            <span className="next__title">{next.title}</span>
            <span className="label" style={{ color: 'var(--indigo)' }}>
              →
            </span>
          </Link>
        )}
      </div>
    </article>
  )
}
