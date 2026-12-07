import { Link } from 'react-router-dom'
import { posts } from '../content'
import { PageHead } from '../components/bits'
import { usePageMeta } from '../lib/seo'

function formatDate(iso: string) {
  const d = new Date(iso + 'T00:00:00')
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
}

export default function Blog() {
  usePageMeta(
    'Blog — Suraj Laxman Shanbhag',
    'Notes on detection engineering, incident investigation and building security tools that explain themselves.',
  )

  const ordered = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1))

  return (
    <>
      <PageHead
        eyebrow="Blog"
        title={<>Notes from the work.</>}
        lede="Short write-ups on detection engineering, incident investigation, and what building security tools teaches you about your own assumptions."
      />

      <section style={{ paddingBottom: 'clamp(48px, 7vw, 96px)' }}>
        <div className="shell">
          {ordered.length === 0 ? (
            <div className="panel" style={{ maxWidth: 620 }}>
              <h3>No posts yet</h3>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: 'var(--ink-2)' }}>
                The first note is being written. In the meantime, the projects are the better read.
              </p>
              <p style={{ margin: '18px 0 0' }}>
                <Link to="/work" className="btn btn--primary" style={{ height: 38, fontSize: 13 }}>
                  See the work
                </Link>
              </p>
            </div>
          ) : (
            <div className="posts">
              {ordered.map((post) => (
                <Link to={`/blog/${post.slug}`} className="post-card" key={post.slug}>
                  <div className="post-card__meta">
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                    <span className="post-card__dot" aria-hidden="true" />
                    <span>{post.readingTime}</span>
                  </div>

                  <h2>{post.title}</h2>
                  <p className="post-card__summary">{post.summary}</p>

                  <div className="post-card__foot">
                    <ul className="post-card__tags">
                      {post.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                    <span className="post-card__more">Read →</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
