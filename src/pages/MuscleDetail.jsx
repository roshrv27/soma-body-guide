import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check, Clock, Wind } from 'lucide-react'
import ExerciseCard from '../components/ExerciseCard.jsx'
import NotFound from './NotFound.jsx'
import {
  Breadcrumbs,
  Eyebrow,
  PrevNext,
  SaveButton,
  SectionHead,
  SourceList,
} from '../components/ui.jsx'
import { usePageMeta } from '../hooks/usePageMeta.js'
import { EQUIPMENT, EXERCISES, MUSCLES, MUSCLE_BY_ID, PAIN_BY_ID } from '../lib/content.js'

const EQUIP_ORDER = ['h', 'd', 'g']

export default function MuscleDetail() {
  const { id } = useParams()
  const muscle = MUSCLE_BY_ID[id]
  const [equip, setEquip] = useState('all')

  useEffect(() => {
    setEquip('all')
  }, [id])

  usePageMeta(
    muscle ? `${muscle.name} — Muscle guide` : 'Muscle not found',
    muscle ? `${muscle.tagline} What it does, how to train it, stretches and the three form mistakes that stall progress.` : undefined,
  )

  const allEx = useMemo(
    () => (muscle ? EXERCISES.filter((e) => e.muscles.includes(muscle.id)) : []),
    [muscle],
  )

  if (!muscle) return <NotFound />

  const idx = MUSCLES.findIndex((m) => m.id === muscle.id)
  const prev = idx > 0 ? MUSCLES[idx - 1] : null
  const next = idx < MUSCLES.length - 1 ? MUSCLES[idx + 1] : null
  const pain = PAIN_BY_ID[muscle.relatedPain]
  const list = equip === 'all' ? allEx : allEx.filter((e) => e.equip === equip)
  const counts = Object.fromEntries(EQUIP_ORDER.map((k) => [k, allEx.filter((e) => e.equip === k).length]))
  const available = EQUIP_ORDER.filter((k) => counts[k] > 0)

  const toc = [
    ['about', 'What it is & why it matters'],
    ['recipe', 'Training recipe & stretch'],
    ['mistakes', 'Three form mistakes'],
    ['exercises', `${allEx.length} exercises`],
    ['complains', 'When it hurts'],
    ['sources', 'Sources'],
  ]

  return (
    <article className="detail detail-muscle">
      <div className="container">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Muscles', to: '/muscles' },
            { label: muscle.name },
          ]}
        />

        <header className="detail-hero">
          <div className="detail-hero-main">
            <Eyebrow>
              Muscle · {String(idx + 1).padStart(2, '0')} / {MUSCLES.length} · {muscle.region}
            </Eyebrow>
            <h1 className="detail-title">{muscle.name}</h1>
            <p className="detail-latin">{muscle.latin}</p>
            <p className="detail-tagline">{muscle.tagline}</p>
            <div className="detail-actions">
              <SaveButton type="muscle" id={muscle.id} />
              <a href="#exercises" className="btn btn-ghost btn-sm">
                See the exercises <ArrowRight size={15} strokeWidth={2} />
              </a>
            </div>
          </div>

          <aside className="toc-card" aria-label="In this guide">
            <span className="eyebrow">In this guide</span>
            <ol className="toc-list">
              {toc.map(([anchor, label], i) => (
                <li key={anchor}>
                  <a href={`#${anchor}`}>
                    <span>{String(i + 1).padStart(2, '0')}</span>
                    {label}
                  </a>
                </li>
              ))}
            </ol>
          </aside>
        </header>

        {/* What & why */}
        <section className="detail-section about-grid" id="about" aria-labelledby="about-title">
          <div className="about-rail">
            <Eyebrow>The essentials</Eyebrow>
            <h2 className="detail-h2" id="about-title">
              What it is &amp;
              <br />
              <em>why it matters.</em>
            </h2>
          </div>
          <div className="about-body">
            <p className="about-lead">{muscle.what}</p>
            <p className="about-text">{muscle.why}</p>
            <blockquote className="trainer-note">
              <span className="trainer-label">Trainer’s note</span>
              <p>{muscle.trainerNote}</p>
            </blockquote>
          </div>
        </section>

        {/* Recipe & stretch */}
        <section className="detail-section" id="recipe" aria-labelledby="recipe-title">
          <SectionHead
            kicker="The prescription"
            title={<span id="recipe-title">Training recipe</span>}
            intro="A simple starting dose that works. Progress the effort or the load slowly — never both at once."
          />
          <div className="recipe-layout">
            <div className="recipe-grid">
              {muscle.recipe.map(([label, value, note]) => (
                <div className="recipe-card" key={label}>
                  <span className="recipe-label">{label}</span>
                  <span className="recipe-value">{value}</span>
                  <p className="recipe-note">{note}</p>
                </div>
              ))}
            </div>

            <aside className="stretch-card">
              <div className="stretch-top">
                <span className="stretch-icon" aria-hidden="true">
                  <Wind size={20} strokeWidth={1.8} />
                </span>
                <span className="stretch-pill">
                  <Clock size={13} strokeWidth={2} aria-hidden="true" /> {muscle.stretch.duration}
                </span>
              </div>
              <Eyebrow>The stretch</Eyebrow>
              <h3 className="stretch-name">{muscle.stretch.name}</h3>
              <p className="stretch-how">{muscle.stretch.how}</p>
              <p className="stretch-tip">Hold gently and breathe. Never bounce or force the range.</p>
            </aside>
          </div>
        </section>

        {/* Mistakes */}
        <section className="detail-section" id="mistakes" aria-labelledby="mistakes-title">
          <SectionHead
            kicker="Form fixes"
            title={<span id="mistakes-title">Three mistakes that stall progress</span>}
            intro={`The most common ways people under-train their ${muscle.name.toLowerCase()} — and the exact cue that fixes each one.`}
          />
          <div className="mistakes-grid">
            {muscle.mistakes.map(([title, detail, fix], i) => (
              <article className="mistake-item" key={title}>
                <div className="mi-top">
                  <span className="mi-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="mi-tag">Mistake</span>
                </div>
                <h3 className="mi-title">{title}</h3>
                <div className="mi-row">
                  <span className="mi-label">Why it stalls you</span>
                  <p>{detail}</p>
                </div>
                <div className="mi-fix">
                  <span className="mi-label">
                    <Check size={14} strokeWidth={2.4} aria-hidden="true" /> The fix
                  </span>
                  <p>{fix}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Exercises */}
        <section className="detail-section" id="exercises" aria-labelledby="exercises-title">
          <SectionHead
            kicker="Exercise library"
            title={<span id="exercises-title">Train your {muscle.name.toLowerCase()}</span>}
            intro={`Every one of these ${allEx.length} exercises works your ${muscle.name.toLowerCase()}. Filter by the kit you have.`}
          />

          {available.length > 1 && (
            <div className="lib-filters detail-filters" role="group" aria-label="Filter exercises by equipment">
              <button
                type="button"
                className={`filter-chip ${equip === 'all' ? 'is-active' : ''}`}
                aria-pressed={equip === 'all'}
                onClick={() => setEquip('all')}
              >
                All <span>{allEx.length}</span>
              </button>
              {available.map((k) => (
                <button
                  key={k}
                  type="button"
                  className={`filter-chip ${equip === k ? 'is-active' : ''}`}
                  aria-pressed={equip === k}
                  onClick={() => setEquip(k)}
                >
                  {EQUIPMENT[k].label} <span>{counts[k]}</span>
                </button>
              ))}
            </div>
          )}

          <div className="ex-grid ex-grid-3">
            {list.map((e) => (
              <ExerciseCard key={e.id} exercise={e} />
            ))}
          </div>
          <p className="detail-ex-foot">
            Want the full directory with search and muscle filters?{' '}
            <Link to="/exercises" className="inline-link">
              Browse all 89 exercises <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
            </Link>
          </p>
        </section>

        {/* Related pain */}
        {pain && (
          <section className="detail-section" id="complains" aria-labelledby="complains-title">
            <div className="related-pain-card">
              <div className="rpc-main">
                <Eyebrow light>When it complains</Eyebrow>
                <h2 className="rpc-title" id="complains-title">
                  {pain.short}
                </h2>
                <p className="rpc-tagline">{pain.tagline}</p>
              </div>
              <div className="rpc-side">
                <p>
                  Tight, tired or overloaded {muscle.name.toLowerCase()} often show up as pain elsewhere. Our guide covers
                  what’s usually going on, what to do today and when to get help.
                </p>
                <Link to={`/pain/${pain.id}`} className="btn btn-lime">
                  Open the {pain.short.toLowerCase()} guide <ArrowRight size={17} strokeWidth={2} />
                </Link>
              </div>
            </div>
          </section>
        )}

        <div id="sources">
          <SourceList keys={muscle.sources} />
        </div>

        <PrevNext
          prev={prev ? { to: `/muscle/${prev.id}`, kicker: 'Muscle guide', title: prev.name } : null}
          next={next ? { to: `/muscle/${next.id}`, kicker: 'Muscle guide', title: next.name } : null}
        />
      </div>
    </article>
  )
}
