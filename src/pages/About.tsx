import { Link } from 'react-router-dom'
import { about, profile } from '../content'
import { PageHead } from '../components/bits'
import { usePageMeta } from '../lib/seo'

export default function About() {
  usePageMeta(
    'About Suraj Laxman Shanbhag — security engineer',
    'Suraj Laxman Shanbhag is a security engineer from Karwar, Karnataka — a 2026 B.Tech graduate of Presidency University, Bangalore — working on detection, incident investigation and applied machine learning for security.',
  )

  return (
    <>
      <PageHead eyebrow="About me" title={<>Suraj Laxman Shanbhag.</>} />

      <section style={{ paddingBottom: 'clamp(30px, 4vw, 52px)' }}>
        <div className="shell">
          <div className="about-grid">
            <div className="reveal">
              <p className="about-lead">{about.intro}</p>
              {about.paragraphs.map((paragraph) => (
                <p className="about-body" key={paragraph.slice(0, 18)}>
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="facts reveal">
              {about.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${profile.email}`} style={{ color: 'var(--indigo)' }}>
                    {profile.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Links</dt>
                <dd style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  {profile.socials.map((social) => (
                    <a
                      key={social.href}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: 'var(--indigo)' }}
                    >
                      {social.name}
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="shell">
          <div className="reveal" style={{ marginBottom: 20 }}>
            <span className="label">What I work on</span>
            <h2 style={{ marginTop: 12 }}>Three areas, one thread.</h2>
          </div>
          <div className="grid grid--3">
            {about.work.map((area) => (
              <div className="card reveal" key={area.title}>
                <h3>{area.title}</h3>
                <p>{area.body}</p>
                <div className="card__foot">
                  <span className="pill" style={{ whiteSpace: 'normal', lineHeight: 1.5 }}>
                    {area.tools}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="shell">
          <div className="reveal" style={{ marginBottom: 18 }}>
            <span className="label">Tools</span>
            <h2 style={{ marginTop: 12 }}>What I use day to day.</h2>
          </div>
          <div className="tag-cloud reveal">
            {about.tools.map((tool) => (
              <span className="tag" key={tool}>
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="shell">
          <div className="reveal" style={{ marginBottom: 18 }}>
            <span className="label">Skills</span>
            <h2 style={{ marginTop: 12 }}>Where I am strong, and what I have worked with.</h2>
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
          <div className="reveal" style={{ marginBottom: 18 }}>
            <span className="label">What I have built</span>
            <h2 style={{ marginTop: 12 }}>Repositories you can read.</h2>
          </div>
          <div className="built-list">
            {about.built.map((item) => (
              <a key={item.href} href={item.href} target="_blank" rel="noreferrer" className="built-row">
                <span className="built-row__name">{item.name}</span>
                <span className="built-row__note">{item.note}</span>
                <span className="built-row__arrow">↗</span>
              </a>
            ))}
          </div>

          <p className="label" style={{ marginTop: 18, textTransform: 'none', letterSpacing: '0.02em' }}>
            The Sentinel lab and One Attack Family are written up in full.{' '}
            <Link to="/work" style={{ color: 'var(--indigo)' }}>
              Read them
            </Link>
          </p>
        </div>
      </section>
    </>
  )
}
