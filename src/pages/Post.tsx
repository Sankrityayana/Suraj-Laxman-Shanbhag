import { Link, useParams } from 'react-router-dom'
import { posts } from '../content'
import { usePageMeta } from '../lib/seo'

function formatDate(iso: string) {
  const d = new Date(iso + 'T00:00:00')
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })
}

export default function Post() {
  const { slug } = useParams()
  const post = posts.find((p) => p.slug === slug)

  usePageMeta(
    post ? `${post.title} — Suraj Laxman Shanbhag` : 'Post not found — Suraj Laxman Shanbhag',
    post ? post.summary : 'That post does not exist.',
  )

  if (!post) {
    return (
      <section style={{ padding: 'clamp(60px, 10vw, 120px) 0' }}>
        <div className="shell">
          <p className="label">404</p>
          <h1 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontWeight: 400, fontSize: 'clamp(34px, 5vw, 54px)', margin: '10px 0 14px' }}>
            No post at that address.
          </h1>
          <p style={{ color: 'var(--ink-2)', marginBottom: 24 }}>
            It may have been renamed. Everything published is listed on the blog index.
          </p>
          <Link to="/blog" className="btn btn--primary" style={{ height: 40, fontSize: 13 }}>
            Back to the blog
          </Link>
        </div>
      </section>
    )
  }

  const others = posts.filter((p) => p.slug !== post.slug)

  return (
    <article className="post">
      <div className="shell">
        <Link to="/blog" className="post__back">
          ← All posts
        </Link>

        <header className="post__head">
          <div className="post__meta">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span className="post-card__dot" aria-hidden="true" />
            <span>{post.readingTime}</span>
          </div>
          <h1>{post.title}</h1>
          <p className="post__summary">{post.summary}</p>
          <ul className="post-card__tags post__tags">
            {post.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </header>

        <div className="post__body">
          {post.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        {others.length > 0 && (
          <aside className="post__more">
            <p className="label">More posts</p>
            <ul>
              {others.map((p) => (
                <li key={p.slug}>
                  <Link to={`/blog/${p.slug}`}>{p.title}</Link>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>
    </article>
  )
}
