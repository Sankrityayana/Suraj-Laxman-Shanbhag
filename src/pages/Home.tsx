import { Link } from 'react-router-dom'
import { about, colophon, profile, projects } from '../content'
import { FeaturedProject, WorkCard } from '../components/bits'
import { usePageMeta } from '../lib/seo'

const stats = [
  { value: '03', label: 'Projects documented' },
  { value: '08', label: 'KQL hunting queries' },
  { value: '03', label: 'Scheduled detections' },
  { value: '06', label: 'Case records' },
]

export default function Home() {
  usePageMeta(
    `${profile.name} — security engineer`,
    'Detection engineering and security tooling. Three projects documented in detail, described honestly.',
  )

  return (
    <>
      <section className="hero">
        <div className="shell">
          <span className="badge">
            <i />
            {profile.status} · {profile.location}
          </span>

          <div className="hero__grid">
            <div>
              <h1>I turn security telemetry into detections an analyst can trust.</h1>
              <p className="hero__sub">{profile.standfirst}</p>
              <div className="hero__actions">
                <Link to="/work" className="btn btn--primary">
                  See the work
                </Link>
                <Link to="/contact" className="btn">
                  Contact me
                </Link>
              </div>
            </div>

            <aside className="panel hero__aside">
              <h3>At a glance</h3>
              <ul className="list">
                <li>
                  Focus
                  <span>Detection engineering</span>
                </li>
                <li>
                  Also
                  <span>Applied ML · tooling</span>
                </li>
                <li>
                  Open to
                  <span>Opportunities</span>
                </li>
                <li>
                  Based
                  <span>India, remote</span>
                </li>
              </ul>
            </aside>
          </div>

          <div className="stats" style={{ marginTop: 'clamp(36px, 5vw, 64px)' }}>
            {stats.map((stat) => (
              <div className="stat" key={stat.label}>
                <b>{stat.value}</b>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="shell">
          <div className="reveal" style={{ marginBottom: 26 }}>
            <span className="label">Selected work</span>
            <h2 style={{ marginTop: 12, maxWidth: '20ch' }}>
              A SOC lab, a detector, and a retrieval system, each measured honestly.
            </h2>
          </div>

          {projects.length === 1 ? (
            <FeaturedProject project={projects[0]} />
          ) : (
            <div className="grid grid--2">
              {projects.map((project, i) => (
                <div className="reveal" key={project.slug}>
                  <WorkCard project={project} i={i} />
                </div>
              ))}
            </div>
          )}

          <p className="label" style={{ marginTop: 18, textTransform: 'none', letterSpacing: '0.02em' }}>
            {colophon.note}
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="shell">
          <div className="reveal" style={{ marginBottom: 22 }}>
            <span className="label">Leadership</span>
            <h2 style={{ marginTop: 12 }}>Two years running a student unit.</h2>
          </div>

          <div className="lead-strip">
            <div className="lead-strip__text reveal">
              <p>
                At Presidency University I volunteered with the National Service Scheme, then led a unit of
                more than eighty students: camps in three districts, blood donation and tree plantation
                drives, and a district-level youth parliament hosted on campus.
              </p>
              <Link to="/experience" className="btn">
                Read the experience
              </Link>
            </div>
            <div className="lead-strip__figures reveal">
              {[
                { value: '80+', label: 'Students led' },
                { value: '40+', label: 'Events supported' },
                { value: '40', label: 'Camp volunteers' },
              ].map((item) => (
                <div className="lead-strip__figure" key={item.label}>
                  <b>{item.value}</b>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="shell">
          <div className="reveal" style={{ marginBottom: 22 }}>
            <span className="label">Range</span>
            <h2 style={{ marginTop: 12 }}>Where I am strong, and where I am still learning.</h2>
          </div>
          <div className="panels">
            <div className="panel panel--tint">
              <h3>Comfortable going deep</h3>
              <ul className="list">
                {about.range.mastering.map((item) => (
                  <li key={item.name}>{item.name}</li>
                ))}
              </ul>
            </div>
            <div className="panel panel--tint">
              <h3>Have worked with</h3>
              <ul className="list">
                {about.range.touched.map((item) => (
                  <li key={item.name}>{item.name}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="shell">
          <div className="reveal" style={{ marginBottom: 22 }}>
            <span className="label">Now</span>
            <h2 style={{ marginTop: 12 }}>What I am working on right now.</h2>
          </div>
          <div className="panel">
            <ul className="list">
              {profile.currently.map((item) => (
                <li key={item.what}>
                  {item.what}
                  <span>{item.when}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="shell">
          <div
            className="reveal"
            style={{
              border: '1px solid var(--line)',
              borderRadius: '20px',
              background: 'linear-gradient(140deg, rgba(241,197,170,0.35), rgba(193,204,245,0.4))',
              padding: 'clamp(26px, 4vw, 48px)',
            }}
          >
            <h2 style={{ maxWidth: '20ch' }}>If you are hiring, or think there is a fit, I would be glad to talk.</h2>
            <p className="lede" style={{ marginTop: 12 }}>
              Send a role, a repository, or a problem you are working through. I usually reply within a day.
            </p>
            <div className="hero__actions">
              <a href={`mailto:${profile.email}`} className="btn btn--dark">
                {profile.email}
              </a>
              <Link to="/about" className="btn">
                More about me
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
