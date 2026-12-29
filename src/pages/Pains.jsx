import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Phone, Siren } from 'lucide-react'
import { Breadcrumbs, Eyebrow, Reveal } from '../components/ui.jsx'
import { usePageMeta } from '../hooks/usePageMeta.js'
import { PAINS, PAIN_GROUPS } from '../lib/content.js'

const GROUPS = ['All', ...Object.keys(PAIN_GROUPS)]

export default function Pains() {
  const [group, setGroup] = useState('All')
  usePageMeta(
    'Pain guides — 15 guides',
    'Action-first guides to 15 common aches and pains: likely causes, what to do today, gentle movement, prevention and clear red-flag symptoms.',
  )

  const list = useMemo(
    () => (group === 'All' ? PAINS : PAINS.filter((p) => PAIN_GROUPS[group].includes(p.id))),
    [group],
  )

  return (
    <div className="lib-page">
      <header className="lib-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Pain guides' }]} />
          <div className="lib-hero-grid">
            <div>
              <Eyebrow>Library · 03</Eyebrow>
              <h1 className="lib-title">
                Pain guides<span className="lib-title-count">15</span>
              </h1>
            </div>
            <div className="lib-hero-aside">
              <p className="lib-lede">
                Something hurts. Start here: what it usually is, what to do today, simple movement to keep it calm —
                and the red flags that mean stop reading and get help.
              </p>
              <div className="lib-filters" role="group" aria-label="Filter pain guides by body area">
                {GROUPS.map((g) => {
                  const count = g === 'All' ? PAINS.length : PAIN_GROUPS[g].length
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
        <div className="pain-grid">
          {list.map((p, i) => {
            const idx = PAINS.findIndex((x) => x.id === p.id) + 1
            return (
              <Reveal key={p.id} delay={Math.min(i, 5) * 45}>
                <article className={`pain-card ${p.hot ? 'is-hot' : ''}`}>
                  <Link to={`/pain/${p.id}`} className="pain-card-link">
                    <div className="pc-top">
                      <span className="pc-num">{String(idx).padStart(2, '0')}</span>
                      {p.hot ? (
                        <span className="hot-flag">
                          <Siren size={12} strokeWidth={2} /> Emergency first
                        </span>
                      ) : (
                        <span className="pc-meta">
                          {p.today.length} steps today · {p.moves.length} moves
                        </span>
                      )}
                    </div>
                    <h2 className="pc-name">{p.short}</h2>
                    <p className="pc-tagline">{p.tagline}</p>
                    <p className="pc-likely">{p.likely}</p>
                    <div className="pc-foot">
                      <span className="pc-causes">
                        {p.causes.slice(0, 2).map((c) => (
                          <span key={c} className="pc-cause">
                            {c}
                          </span>
                        ))}
                      </span>
                      <span className="pc-arrow" aria-hidden="true">
                        <ArrowUpRight size={20} strokeWidth={1.8} />
                      </span>
                    </div>
                  </Link>
                </article>
              </Reveal>
            )
          })}
        </div>

        <div className="pain-safety">
          <div className="pain-safety-icon" aria-hidden="true">
            <Phone size={22} strokeWidth={1.8} />
          </div>
          <div className="pain-safety-body">
            <h2>If it’s sudden, severe or frightening, don’t browse — call.</h2>
            <p>
              Chest pressure, face drooping, arm weakness, slurred speech, sudden severe breathlessness, a numb saddle
              area or a rigid, swollen belly are emergencies. Call <strong>999 or 112</strong> in the UK, <strong>911</strong>{' '}
              in the US and Canada, or <strong>112</strong> across the EU. Every guide lists red flags in plain
              language.
            </p>
            <Link to="/about#redflags" className="text-link">
              <span>How red flags work at SOMA</span>
              <ArrowUpRight size={16} strokeWidth={1.9} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
