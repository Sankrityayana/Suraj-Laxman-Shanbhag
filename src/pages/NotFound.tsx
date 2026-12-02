import { Link } from 'react-router-dom'
import { usePageMeta } from '../lib/seo'

export default function NotFound() {
  usePageMeta('Page not found — Suraj Laxman Shanbhag', 'That page does not exist.')

  return (
    <section className="page-head">
      <div className="shell">
        <span className="label">404</span>
        <h1 style={{ marginTop: 16 }}>Nothing here.</h1>
        <p className="lede" style={{ marginTop: 14 }}>
          The link is wrong, or the page moved. Both are fixable.
        </p>
        <div className="hero__actions">
          <Link to="/" className="btn btn--primary">
            Back to the index
          </Link>
          <Link to="/work" className="btn">
            See the work
          </Link>
        </div>
      </div>
    </section>
  )
}
