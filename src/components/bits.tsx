import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { Project } from '../content'

const tiles = ['', 'tile--indigo', 'tile--lime', '']

export function WorkCard({ project, i = 0 }: { project: Project; i?: number }) {
  const tags = project.meta.find((m) => m.label === 'Stack')?.value.split(',').slice(0, 3) ?? []
  return (
    <Link to={`/work/${project.slug}`} className="card">
      <div className="card__top">
        <span className={`tile ${tiles[i % tiles.length]}`}>{project.num}</span>
        <span className="label" style={{ letterSpacing: '0.06em' }}>
          {project.category}
        </span>
      </div>
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
      <div className="card__foot">
        {tags.map((tag) => (
          <span className="pill" key={tag}>
            {tag.trim()}
          </span>
        ))}
        <span className="card__go">Read →</span>
      </div>
    </Link>
  )
}

export function FeaturedProject({ project }: { project: Project }) {
  const stack = project.meta.find((m) => m.label === 'Stack')?.value ?? ''
  const tags = stack ? stack.split(',').map((t) => t.trim()).filter(Boolean) : []

  return (
    <Link to={`/work/${project.slug}`} className="featured">
      <div className="featured__rail">
        <span className="featured__num">{project.num}</span>
        <span className="featured__rail-line" aria-hidden="true" />
        <span className="label">{project.category}</span>
        <span className="label">{project.year}</span>
      </div>

      <div className="featured__main">
        <h3>{project.title}</h3>
        <p className="featured__summary">{project.summary}</p>

        {tags.length > 0 && (
          <div className="featured__tags">
            {tags.map((tag) => (
              <span className="pill" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="featured__foot">
          <div className="featured__stats">
            {project.figures.map((figure) => (
              <div className="featured__stat" key={figure.label}>
                <b>{figure.value}</b>
                <span>{figure.label}</span>
              </div>
            ))}
          </div>

          <span className="btn btn--primary featured__cta">
            Read the case study
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="square" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  )
}

export function Row({ project }: { project: Project }) {
  return (
    <Link to={`/work/${project.slug}`} className="row">
      <span className="row__num">{project.num}</span>
      <span>
        <span className="row__title">{project.title}</span>
        <span className="row__desc" style={{ display: 'block' }}>
          {project.summary}
        </span>
      </span>
      <span className="row__cat">{project.category}</span>
      <span className="row__year">{project.year}</span>
    </Link>
  )
}

export function PageHead({
  eyebrow,
  title,
  lede,
  note,
}: {
  eyebrow: string
  title: ReactNode
  lede?: string
  note?: string
}) {
  return (
    <section className="page-head">
      <div className="shell">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10 }}>
          <span className="label">{eyebrow}</span>
          {note && <span className="label">{note}</span>}
        </div>
        <h1>{title}</h1>
        {lede && <p className="lede" style={{ marginTop: 16 }}>{lede}</p>}
      </div>
    </section>
  )
}
