import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Check,
  Plus,
  Printer,
  Trash2,
  X,
} from 'lucide-react'
import ExerciseCard from '../components/ExerciseCard.jsx'
import { Breadcrumbs, Eyebrow, SectionHead } from '../components/ui.jsx'
import { usePageMeta } from '../hooks/usePageMeta.js'
import { usePlan } from '../context/PlanContext.jsx'
import {
  EQUIPMENT,
  EXERCISE_BY_ID,
  MUSCLE_BY_ID,
  ORGAN_BY_ID,
  PAIN_BY_ID,
  STARTER_WEEK,
} from '../lib/content.js'

export default function Plan() {
  usePageMeta('My plan', 'Your saved SOMA guides and exercises, plus a balanced three-day starter week — stored privately in this browser.')
  const { items, has, remove, addMany, clear } = usePlan()
  const [addedDay, setAddedDay] = useState(null)

  const saved = useMemo(() => {
    const ex = []
    const guides = []
    for (const it of items) {
      if (it.type === 'exercise' && EXERCISE_BY_ID[it.id]) ex.push(EXERCISE_BY_ID[it.id])
      else if (it.type === 'muscle' && MUSCLE_BY_ID[it.id]) {
        const m = MUSCLE_BY_ID[it.id]
        guides.push({ type: 'muscle', id: m.id, label: 'Muscle', title: m.name, sub: m.latin, to: `/muscle/${m.id}` })
      } else if (it.type === 'organ' && ORGAN_BY_ID[it.id]) {
        const o = ORGAN_BY_ID[it.id]
        guides.push({ type: 'organ', id: o.id, label: 'Organ', title: o.name, sub: o.system, to: `/organ/${o.id}` })
      } else if (it.type === 'pain' && PAIN_BY_ID[it.id]) {
        const p = PAIN_BY_ID[it.id]
        guides.push({ type: 'pain', id: p.id, label: 'Pain guide', title: p.short, sub: p.tagline, to: `/pain/${p.id}` })
      }
    }
    return { ex, guides }
  }, [items])

  const guideCounts = useMemo(() => {
    const c = { muscle: 0, organ: 0, pain: 0 }
    saved.guides.forEach((g) => {
      c[g.type] += 1
    })
    return c
  }, [saved.guides])

  const starterIds = useMemo(() => STARTER_WEEK.flatMap((d) => d.ids), [])
  const starterAdded = starterIds.filter((id) => has('exercise', id)).length

  const onClear = () => {
    if (window.confirm('Clear everything from your plan? This cannot be undone.')) clear()
  }

  return (
    <div className="plan-page">
      <header className="page-hero plan-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'My plan' }]} />
          <div className="plan-hero-grid">
            <div>
              <Eyebrow>My plan</Eyebrow>
              <h1 className="page-title">
                Your body,
                <br />
                <em>your shortlist.</em>
              </h1>
              <p className="page-lede">
                The guides you want to remember and the exercises you plan to do. Everything is saved privately in this
                browser — no account, no email, no cloud.
              </p>
            </div>

            <aside className="plan-summary">
              <div className="plan-summary-top">
                <div>
                  <span className="plan-summary-num">{items.length}</span>
                  <span className="plan-summary-label">{items.length === 1 ? 'item saved' : 'items saved'}</span>
                </div>
                <span className="plan-summary-icon" aria-hidden="true">
                  <Bookmark size={22} strokeWidth={1.7} />
                </span>
              </div>
              <dl className="plan-breakdown">
                <div>
                  <dt>Exercises</dt>
                  <dd>{saved.ex.length}</dd>
                </div>
                <div>
                  <dt>Muscles</dt>
                  <dd>{guideCounts.muscle}</dd>
                </div>
                <div>
                  <dt>Organs</dt>
                  <dd>{guideCounts.organ}</dd>
                </div>
                <div>
                  <dt>Pain guides</dt>
                  <dd>{guideCounts.pain}</dd>
                </div>
              </dl>
              {items.length > 0 && (
                <div className="plan-summary-actions">
                  <button type="button" className="btn btn-lime btn-sm" onClick={() => window.print()}>
                    <Printer size={15} strokeWidth={2} /> Print / save PDF
                  </button>
                  <button type="button" className="plan-clear" onClick={onClear}>
                    <Trash2 size={14} strokeWidth={1.9} /> Clear all
                  </button>
                </div>
              )}
              <p className="plan-summary-note">Stored on this device only. Clearing your browser data removes it.</p>
            </aside>
          </div>
        </div>
      </header>

      <div className="container page-body">
        {items.length === 0 ? (
          <section className="plan-empty">
            <span className="plan-empty-icon" aria-hidden="true">
              <Bookmark size={24} strokeWidth={1.6} />
            </span>
            <h2>Nothing saved yet — and that’s fine.</h2>
            <p>
              Tap <strong>Save to plan</strong> on any muscle, organ, pain guide or exercise and it will appear here.
              Or jump-start things with the balanced three-day starter week below.
            </p>
            <div className="plan-empty-actions">
              <button
                type="button"
                className="btn btn-forest"
                onClick={() => {
                  addMany('exercise', starterIds)
                  setAddedDay('all')
                }}
              >
                <Plus size={17} strokeWidth={2} /> Add the full starter week
              </button>
              <Link to="/exercises" className="btn btn-ghost">
                Browse exercises <ArrowRight size={16} strokeWidth={2} />
              </Link>
              <Link to="/#atlas" className="btn btn-ghost">
                Open the body atlas <ArrowRight size={16} strokeWidth={2} />
              </Link>
            </div>
          </section>
        ) : (
          <div className="plan-saved">
            {saved.ex.length > 0 && (
              <section className="plan-block" aria-labelledby="plan-ex-title">
                <SectionHead
                  kicker={`Saved exercises · ${saved.ex.length}`}
                  title={<span id="plan-ex-title">Your training shortlist</span>}
                  intro="Open any move for the full technique, or print this page to take it with you."
                />
                <div className="ex-grid ex-grid-3">
                  {saved.ex.map((e) => (
                    <ExerciseCard key={e.id} exercise={e} />
                  ))}
                </div>
              </section>
            )}

            {saved.guides.length > 0 && (
              <section className="plan-block" aria-labelledby="plan-guides-title">
                <SectionHead
                  kicker={`Saved guides · ${saved.guides.length}`}
                  title={<span id="plan-guides-title">Guides to come back to</span>}
                />
                <ul className="plan-guide-list">
                  {saved.guides.map((g) => (
                    <li key={`${g.type}-${g.id}`}>
                      <Link to={g.to} className="pgl-main">
                        <span className={`pgl-tag kind-${g.type}`}>{g.label}</span>
                        <span className="pgl-text">
                          <span className="pgl-title">{g.title}</span>
                          <span className="pgl-sub">{g.sub}</span>
                        </span>
                      </Link>
                      <div className="pgl-actions">
                        <Link to={g.to} className="pgl-open" aria-label={`Open ${g.title}`}>
                          Open <ArrowUpRight size={15} strokeWidth={2} />
                        </Link>
                        <button
                          type="button"
                          className="pgl-remove"
                          onClick={() => remove(g.type, g.id)}
                          aria-label={`Remove ${g.title} from my plan`}
                        >
                          <X size={17} strokeWidth={2} />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        )}

        {/* Starter week */}
        <section className="plan-block starter" id="starter-week" aria-labelledby="starter-title">
          <SectionHead
            kicker="The SOMA starter week"
            title={<span id="starter-title">Three days to get going.</span>}
            intro="A balanced beginner week built from 20 of the 89 exercises: one home day, one dumbbell day and one gym day. Each takes 25–45 minutes. Add a full day, or steal the moves you like."
            action={
              starterAdded === starterIds.length ? (
                <span className="starter-complete">
                  <Check size={16} strokeWidth={2.4} /> Full week in your plan
                </span>
              ) : (
                <button
                  type="button"
                  className="btn btn-forest btn-sm"
                  onClick={() => {
                    addMany('exercise', starterIds)
                    setAddedDay('all')
                  }}
                >
                  <Plus size={16} strokeWidth={2} /> Add all {starterIds.length - starterAdded} remaining
                </button>
              )
            }
          />

          <div className="day-grid">
            {STARTER_WEEK.map((day) => {
              const remaining = day.ids.filter((id) => !has('exercise', id))
              const done = remaining.length === 0
              return (
                <article className={`day-card ${done ? 'is-done' : ''}`} key={day.id}>
                  <div className="day-top">
                    <span className="day-label">{day.day}</span>
                    <span className="day-min">{day.minutes} min</span>
                  </div>
                  <h3 className="day-title">{day.title}</h3>
                  <p className="day-focus">{day.focus}</p>
                  <ol className="day-list">
                    {day.ids.map((id) => {
                      const e = EXERCISE_BY_ID[id]
                      const inPlan = has('exercise', id)
                      return (
                        <li key={id} className={inPlan ? 'is-added' : ''}>
                          <Link to={`/exercise/${id}`}>
                            <span className={`day-dot dot-${e.equip}`} aria-hidden="true" />
                            <span className="day-ex-name">{e.name}</span>
                            <span className="day-ex-equip">{EQUIPMENT[e.equip].label}</span>
                            {inPlan && <Check size={14} strokeWidth={2.6} className="day-check" aria-label="In your plan" />}
                          </Link>
                        </li>
                      )
                    })}
                  </ol>
                  <p className="day-note">{day.note}</p>
                  <button
                    type="button"
                    className={`btn ${done ? 'btn-done' : 'btn-lime'} btn-sm day-add`}
                    disabled={done}
                    onClick={() => {
                      addMany('exercise', remaining)
                      setAddedDay(day.id)
                    }}
                  >
                    {done ? (
                      <>
                        <Check size={16} strokeWidth={2.4} /> Day added
                      </>
                    ) : (
                      <>
                        <Plus size={16} strokeWidth={2.2} />
                        {remaining.length === day.ids.length ? 'Add this day' : `Add ${remaining.length} remaining`}
                      </>
                    )}
                  </button>
                </article>
              )
            })}
          </div>
          <p className="starter-foot">
            New to training or returning after a break? Start with Day 1 twice a week for two weeks before adding the
            others. If something hurts, open the matching <Link to="/pains">pain guide</Link> before pushing through.
          </p>
        </section>

        <p className="plan-print-note">
          Tip: the <strong>Print / save PDF</strong> button turns your saved exercises and starter week into a clean
          one-page handout for your gym bag.
        </p>
      </div>
    </div>
  )
}
