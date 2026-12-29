import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Breadcrumbs, Eyebrow, Reveal } from '../components/ui.jsx'
import { usePageMeta } from '../hooks/usePageMeta.js'
import { EXERCISES, MUSCLES, MUSCLE_GROUPS } from '../lib/content.js'

const GROUPS = ['All', ...Object.keys(MUSCLE_GROUPS)]

export default function Muscles() {
  const [group, setGroup] = useState('All')
  usePageMeta(
    'Muscles — 18 guides',
    'Practical guides to 18 muscle groups: what each one does, how to train it, the form mistakes that stall progress, and the stretch that helps.',
  )

  const list = useMemo(
    () => (group === 'All' ? MUSCLES : MUSCLES.filter((m) => MUSCLE_GROUPS[group].includes(m.id))),
    [group],
  )

  return (
    <div className="lib-page">
      <header className="lib-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Muscles' }]} />
          <div className="lib-hero-grid">
            <div>
              <Eyebrow>Library · 01</Eyebrow>
              <h1 className="lib-title">
                Muscles<span className="lib-title-count">18</span>
              </h1>
            </div>
            <div className="lib-hero-aside">
              <p className="lib-lede">
                Train smarter. Every muscle guide gives you a simple training recipe, the form mistakes that quietly
                stall progress, a stretch that helps — and every exercise in the library that works it.
              </p>
              <div className="lib-filters" role="group" aria-label="Filter muscles by region">
                {GROUPS.map((g) => {
                  const count = g === 'All' ? MUSCLES.length : MUSCLE_GROUPS[g].length
                  return (
                    <button
                      key={g}
                      type="button"
                      className={`filter-chip ${group === g ? 'is-active' : ''}`}
                      aria-pressed={group === g}
                      onClick={() => setGroup(g)}
                    >
                      {g} <span>{count}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="container lib-body" aria-live="polite">
        <div className="muscle-grid">
          {list.map((m, i) => {
            const idx = MUSCLES.findIndex((x) => x.id === m.id) + 1
            const exCount = EXERCISES.filter((e) => e.muscles.includes(m.id)).length
            return (
              <Reveal key={m.id} delay={Math.min(i, 5) * 50}>
                <article className="muscle-card">
                  <Link to={`/muscle/${m.id}`} className="muscle-card-link">
                    <div className="mc-top">
                      <span className="mc-num">{String(idx).padStart(2, '0')}</span>
                      <span className="mc-region">{m.region}</span>
                    </div>
                    <h2 className="mc-name">{m.name}</h2>
                    <p className="mc-latin">{m.latin}</p>
                    <p className="mc-tagline">{m.tagline}</p>
                    <div className="mc-foot">
                      <span className="mc-ex">
                        {exCount} exercise{exCount === 1 ? '' : 's'}
                        <span className="mc-dot" aria-hidden="true">
                          ·
                        </span>
                        {' '}3 form fixes
                      </span>
                      <span className="mc-arrow" aria-hidden="true">
                        <ArrowUpRight size={20} strokeWidth={1.8} />
                      </span>
                    </div>
                  </Link>
                </article>
              </Reveal>
            )
          })}
        </div>

        <div className="lib-foot-cta">
          <div>
            <Eyebrow>Put it into practice</Eyebrow>
            <h2 className="lib-foot-title">
              Every muscle, <em>put to work.</em>
            </h2>
            <p>Browse 89 illustrated exercises — filter by home, dumbbells or gym, or by the muscle you want to train.</p>
          </div>
          <Link to="/exercises" className="btn btn-forest">
            Open the exercise library <ArrowRight size={17} strokeWidth={2} />
          </Link>
        </div>
      </section>
    </div>
  )
}
