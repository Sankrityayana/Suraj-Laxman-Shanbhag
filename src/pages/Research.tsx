import { Link } from 'react-router-dom'
import { papers } from '../content'
import { PageHead } from '../components/bits'
import { usePageMeta } from '../lib/seo'

export default function Research() {
  usePageMeta(
    'Research — Suraj Laxman Shanbhag',
    'Papers, preprints and write-ups. Nothing published yet — the shelf is honest about it.',
  )

  return (
    <>
      <PageHead
        eyebrow="Research"
        title={<>Papers, preprints and write-ups.</>}
        lede="Write-ups on the research side of the work: datasets, evaluation choices, and what the results actually showed."
      />

      <section style={{ paddingBottom: 'clamp(40px, 6vw, 80px)' }}>
        <div className="shell">
          {papers.length === 0 ? (
            <div
              className="panel"
              style={{ maxWidth: 620 }}
            >
              <h3>A first write-up is in preparation</h3>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: 'var(--ink-2)' }}>
                I am preparing a paper on the attack-forecasting work: the dataset, the 60-second windowing,
                and why the linear baseline belongs alongside the model. It will be listed here once it is
                ready to read.
              </p>
              <p style={{ margin: '14px 0 0', fontSize: 15, color: 'var(--muted)' }}>
                If you would like to be told when it is published, please email me.
              </p>
              <p style={{ margin: '18px 0 0' }}>
                <Link to="/work" className="btn btn--primary" style={{ height: 38, fontSize: 13 }}>
                  See the projects instead
                </Link>
              </p>
            </div>
          ) : (
            <div className="index">
              {papers.map((paper) => (
                <div className="paper" key={paper.title}>
                  <div className="paper__top">
                    <span className="label">{paper.status}</span>
                    <span className="label">
                      {paper.venue} · {paper.year}
                    </span>
                  </div>
                  <h3>{paper.title}</h3>
                  <p className="paper__authors">{paper.authors}</p>
                  <p className="paper__abstract">{paper.abstract}</p>
                  {paper.link && (
                    <a href={paper.link} target="_blank" rel="noreferrer" className="paper__link">
                      Read ↗
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
