import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react'
import { Breadcrumbs, Eyebrow, Reveal } from '../components/ui.jsx'
import { usePageMeta } from '../hooks/usePageMeta.js'
import { ORGANS, ORGAN_GROUPS } from '../lib/content.js'

const GROUPS = ['All', ...Object.keys(ORGAN_GROUPS)]

export default function Organs() {
  const [group, setGroup] = useState('All')
  usePageMeta(
    'Organs — 23 guides',
    'Plain-language guides to 23 organs: what each one does, the everyday habits that damage it, how to protect it, and when to see a doctor.',
  )

  const list = useMemo(
    () => (group === 'All' ? ORGANS : ORGANS.filter((o) => ORGAN_GROUPS[group].includes(o.id))),
    [group],
  )

  return (
    <div className="lib-page">
      <header className="lib-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Organs' }]} />
          <div className="lib-hero-grid">
            <div>
              <Eyebrow>Library · 02</Eyebrow>
              <h1 className="lib-title">
                Organs<span className="lib-title-count">23</span>
              </h1>
            </div>
            <div className="lib-hero-aside">
              <p className="lib-lede">
                Your organs rarely complain until they’re struggling. These guides explain what each one does, the
                everyday habits that wear it down, and the practical things that protect it — starting today.
              </p>
              <div className="lib-filters" role="group" aria-label="Filter organs by system">
                {GROUPS.map((g) => {
                  const count = g === 'All' ? ORGANS.length : ORGAN_GROUPS[g].length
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
        <div className="organ-grid">
          {list.map((o, i) => {
            const idx = ORGANS.findIndex((x) => x.id === o.id) + 1
            return (
              <Reveal key={o.id} delay={Math.min(i, 5) * 45}>
                <article className="organ-card">
                  <Link to={`/organ/${o.id}`} className="organ-card-link">
                    <div className="oc-top">
                      <span className="oc-num">{String(idx).padStart(2, '0')}</span>
                      <span className="oc-system">{o.system}</span>
                    </div>
                    <h2 className="oc-name">{o.name}</h2>
                    <p className="oc-tagline">{o.tagline}</p>
                    <p className="oc-func">{o.func}</p>
                    <div className="oc-foot">
                      <span className="oc-protect">
                        <ShieldCheck size={15} strokeWidth={1.9} aria-hidden="true" />
                        {o.protect.length} ways to protect it
                      </span>
                      <span className="oc-arrow" aria-hidden="true">
                        <ArrowUpRight size={19} strokeWidth={1.8} />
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
            <Eyebrow>Know the signs</Eyebrow>
            <h2 className="lib-foot-title">
              Symptoms you’re <em>not sure about?</em>
            </h2>
            <p>Our pain guides sort likely causes, at-home steps and red flags into clear, practical next actions.</p>
          </div>
          <Link to="/pains" className="btn btn-forest">
            Open the pain guides <ArrowRight size={17} strokeWidth={2} />
          </Link>
        </div>
      </section>
    </div>
  )
}
