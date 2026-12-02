import type { Experience as Job } from '../content'
import { experience, experienceStats, professionalExperience } from '../content'
import { PageHead } from '../components/bits'
import { usePageMeta } from '../lib/seo'

function RoleCard({ job, index }: { job: Job; index: number }) {
  return (
    <article className="exp-card reveal">
      <header className="exp-card__head">
        <span className="exp-card__num">
          {String(index).padStart(2, '0')} — {job.role.includes('Leader') ? 'Leadership' : 'Role'}
        </span>
        <h3 className="exp-card__title">{job.role}</h3>
        <p className="exp-card__org">{job.org}</p>
        <span className="exp-card__period">
          {job.period}
          {job.location ? ` · ${job.location.split(',')[0]}` : ''}
        </span>
      </header>

      <div className="exp-card__body">
        <p className="exp-card__summary">{job.summary}</p>

        {job.points.length > 0 && (
          <>
            <p className="exp-card__label">What it involved</p>
            <ul className="exp-card__points">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </>
        )}

        {job.stack && job.stack.length > 0 && (
          <div className="exp-card__skills">
            {job.stack.map((item) => (
              <span className="pill" key={item}>
                {item}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

export default function Experience() {
  usePageMeta(
    'Experience — Suraj Laxman Shanbhag',
    'Professional and leadership experience, including NSS Unit Leader at Presidency University, Bengaluru.',
  )

  return (
    <>
      <PageHead
        eyebrow="Experience"
        title={<>Two years of leading people, not just projects.</>}
        lede="Community service at Presidency University: first as a volunteer, then leading a unit of more than eighty students through camps, drives and a university-level youth parliament."
      />

      <section style={{ paddingBottom: 'clamp(30px, 4vw, 56px)' }}>
        <div className="shell">
          <div className="exp-figures reveal">
            {experienceStats.map((stat) => (
              <div className="exp-figure" key={stat.label}>
                <b>{stat.value}</b>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>

          <div className="exp-grid">
            {experience.map((job, i) => (
              <RoleCard job={job} index={i + 1} key={`${job.org}-${job.period}`} />
            ))}
          </div>
        </div>
      </section>

      <section style={{ paddingBottom: 'clamp(40px, 6vw, 80px)' }}>
        <div className="shell">
          <div className="exp-section-head reveal">
            <span className="label">Professional experience</span>
            <h2>Corporate and industry roles.</h2>
          </div>

          {professionalExperience.length === 0 ? (
            <div className="exp-empty reveal">
              <p>
                No professional roles listed yet. I am looking for my first security role — SOC operations,
                detection engineering or security research — and this section will be updated the moment
                there is something to add.
              </p>
              <a href="mailto:shanbhagsuraj@outlook.com" className="btn">
                Get in touch
              </a>
            </div>
          ) : (
            <div className="exp-grid">
              {professionalExperience.map((job, i) => (
                <RoleCard job={job} index={i + 1} key={`${job.org}-${job.period}`} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
