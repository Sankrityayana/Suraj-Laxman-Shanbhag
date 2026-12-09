import { useMemo, useState } from 'react'
import { categories, colophon, projects, type Category } from '../content'
import { FeaturedProject, PageHead, WorkCard } from '../components/bits'
import { usePageMeta } from '../lib/seo'

type Filter = 'All' | Category
const filters: Filter[] = ['All', ...categories]

export default function Work() {
  const [active, setActive] = useState<Filter>('All')
  usePageMeta('Work — Suraj Laxman Shanbhag', 'Security, machine learning and tooling projects, with the numbers that decided them.')

  const shown = useMemo(
    () => (active === 'All' ? projects : projects.filter((p) => p.category === active)),
    [active],
  )

  return (
    <>
      <PageHead
        eyebrow="Work"
        title={<>Detection work, documented end to end.</>}
        lede="Three projects, all about what the evidence supports. The Sentinel lab is the fullest example of how I work: telemetry collected and verified, detections written and tuned, investigations recorded, and the limits of the evidence written down alongside the results. One Attack Family does the same for a detector — ranking 1.11M network flows and measuring what an analyst actually catches at a realistic alert budget. The RAG system does it for retrieval: every stage written by hand, then measured on questions designed to fail. My other repositories are listed on the About page."
      />

      <section style={{ paddingBottom: 'clamp(40px, 6vw, 80px)' }}>
        <div className="shell">
          {projects.length > 2 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 22 }}>
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActive(filter)}
                aria-pressed={active === filter}
                className="btn"
                style={
                  active === filter
                    ? { background: 'var(--ink)', borderColor: 'var(--ink)', color: '#fff' }
                    : { height: 36, padding: '0 14px', fontSize: 13 }
                }
              >
                {filter}
              </button>
            ))}
          </div>
          )}

          {shown.length === 1 ? (
            <FeaturedProject project={shown[0]} />
          ) : (
            <div className="grid grid--2">
              {shown.map((project, i) => (
                <WorkCard key={project.slug} project={project} i={i} />
              ))}
            </div>
          )}

          <p className="label" style={{ marginTop: 18, textTransform: 'none', letterSpacing: '0.02em' }}>
            {colophon.note}
          </p>
        </div>
      </section>
    </>
  )
}
