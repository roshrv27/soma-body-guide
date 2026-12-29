import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Pause,
  Play,
  ShieldAlert,
  TrendingDown,
  TrendingUp,
  Wind,
} from 'lucide-react'
import ExerciseCard from '../components/ExerciseCard.jsx'
import ExerciseSprite from '../components/ExerciseSprite.jsx'
import NotFound from './NotFound.jsx'
import {
  Breadcrumbs,
  EquipBadge,
  Eyebrow,
  PrevNext,
  SaveButton,
  SectionHead,
} from '../components/ui.jsx'
import { usePageMeta } from '../hooks/usePageMeta.js'
import {
  EQUIPMENT,
  EXERCISES,
  EXERCISE_BY_ID,
  MUSCLE_BY_ID,
  PAIN_BY_ID,
  muscleNamesFor,
  relatedExercisesFor,
} from '../lib/content.js'

export default function ExerciseDetail() {
  const { id } = useParams()
  const exercise = EXERCISE_BY_ID[id]
  const [paused, setPaused] = useState(false)
  usePageMeta(
    exercise ? `${exercise.name} — Exercise` : 'Exercise not found',
    exercise ? `${exercise.desc} Steps, breathing, dosage and the form fix.` : undefined,
  )

  if (!exercise) return <NotFound />

  const idx = EXERCISES.findIndex((e) => e.id === exercise.id)
  const prev = idx > 0 ? EXERCISES[idx - 1] : null
  const next = idx < EXERCISES.length - 1 ? EXERCISES[idx + 1] : null
  const related = relatedExercisesFor(exercise, 4)
  const primaryMuscle = MUSCLE_BY_ID[exercise.muscles[0]]
  const relatedPain = primaryMuscle ? PAIN_BY_ID[primaryMuscle.relatedPain] : null

  return (
    <article className="detail detail-exercise">
      <div className="container">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Exercises', to: '/exercises' },
            { label: exercise.name },
          ]}
        />

        <header className="ex-hero">
          <div className="ex-hero-media">
            <div className="ex-stage">
              <div className="ex-stage-top">
                <EquipBadge equip={exercise.equip} />
                <span className="ex-stage-id">Exercise №&nbsp;{exercise.id}</span>
              </div>
              <div className="ex-stage-sprite">
                <ExerciseSprite id={exercise.id} name={exercise.name} paused={paused} />
              </div>
              <div className="ex-stage-foot">
                <span className="ex-stage-caption">
                  <span className="demo-dot" aria-hidden="true" /> Two-phase demo · start / finish
                </span>
                <button
                  type="button"
                  className="sprite-toggle"
                  onClick={() => setPaused((p) => !p)}
                  aria-pressed={paused}
                >
                  {paused ? <Play size={14} strokeWidth={2} /> : <Pause size={14} strokeWidth={2} />}
                  {paused ? 'Play demo' : 'Pause demo'}
                </button>
              </div>
            </div>
          </div>

          <div className="ex-hero-info">
            <Eyebrow>
              {EQUIPMENT[exercise.equip].long} · {exercise.kit}
            </Eyebrow>
            <h1 className="detail-title">{exercise.name}</h1>
            <p className="detail-lede">{exercise.desc}</p>

            <div className="ex-hero-tags">
              {exercise.muscles.map((m) => (
                <Link key={m} to={`/muscle/${m}`} className="tag-link">
                  {MUSCLE_BY_ID[m]?.name}
                  <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                </Link>
              ))}
            </div>

            <div className="detail-actions">
              <SaveButton type="exercise" id={exercise.id} />
              <Link to="/plan" className="btn btn-ghost btn-sm">
                Open my plan <ArrowRight size={15} strokeWidth={2} />
              </Link>
            </div>
          </div>
        </header>

        <div className="ex-detail-grid">
          <div className="ex-detail-main">
            <section className="detail-block" aria-labelledby="how-to-title">
              <Eyebrow>The technique</Eyebrow>
              <h2 className="detail-h2" id="how-to-title">
                How to do it
              </h2>
              <ol className="steps-list">
                {exercise.steps.map((step, i) => (
                  <li key={step}>
                    <span className="step-num" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <p>{step}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section className="mistake-card" aria-labelledby="mistake-title">
              <div className="mistake-head">
                <Eyebrow>Form fix</Eyebrow>
                <h2 className="detail-h2" id="mistake-title">
                  The mistake that stalls progress
                </h2>
              </div>
              <div className="mistake-rows">
                <div className="mistake-row">
                  <span className="mistake-label">The mistake</span>
                  <p className="mistake-strong">{exercise.mistake.title}</p>
                </div>
                <div className="mistake-row">
                  <span className="mistake-label">Why it stalls you</span>
                  <p>{exercise.mistake.detail}</p>
                </div>
                <div className="mistake-row mistake-fix">
                  <span className="mistake-label">
                    <Check size={14} strokeWidth={2.4} aria-hidden="true" /> The fix
                  </span>
                  <p>{exercise.mistake.fix}</p>
                </div>
              </div>
            </section>
          </div>

          <aside className="ex-rail">
            <div className="glance-card">
              <h2 className="glance-title">At a glance</h2>
              <dl className="glance-list">
                <div>
                  <dt>Equipment</dt>
                  <dd>{EQUIPMENT[exercise.equip].long}</dd>
                </div>
                <div>
                  <dt>Kit</dt>
                  <dd>{exercise.kit}</dd>
                </div>
                <div>
                  <dt>Works</dt>
                  <dd className="glance-muscles">
                    {exercise.muscles.map((m) => (
                      <Link key={m} to={`/muscle/${m}`}>
                        {MUSCLE_BY_ID[m]?.name}
                      </Link>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt>
                    <Wind size={14} strokeWidth={2} aria-hidden="true" /> Breathing
                  </dt>
                  <dd>{exercise.breath}</dd>
                </div>
                <div>
                  <dt>Dose</dt>
                  <dd>{exercise.rx}</dd>
                </div>
              </dl>
            </div>

            {relatedPain && (
              <div className="rail-pain">
                <span className="rail-pain-icon" aria-hidden="true">
                  <ShieldAlert size={18} strokeWidth={1.8} />
                </span>
                <div>
                  <span className="eyebrow">If this movement hurts</span>
                  <h3>{relatedPain.short}</h3>
                  <p>{relatedPain.tagline}</p>
                  <Link to={`/pain/${relatedPain.id}`} className="text-link">
                    <span>Open the pain guide</span>
                    <ArrowUpRight size={16} strokeWidth={1.9} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )}
          </aside>
        </div>

        <div className="scale-grid">
          <div className="scale-card scale-easier">
            <span className="scale-icon" aria-hidden="true">
              <TrendingDown size={20} strokeWidth={1.8} />
            </span>
            <div>
              <Eyebrow>Regress it</Eyebrow>
              <h2 className="scale-title">Make it easier</h2>
              <p>{exercise.easier}</p>
            </div>
          </div>
          <div className="scale-card scale-harder">
            <span className="scale-icon" aria-hidden="true">
              <TrendingUp size={20} strokeWidth={1.8} />
            </span>
            <div>
              <Eyebrow light>Progress it</Eyebrow>
              <h2 className="scale-title">Make it harder</h2>
              <p>{exercise.harder}</p>
            </div>
          </div>
        </div>

        <section className="section-block" aria-labelledby="muscles-worked-title">
          <SectionHead
            kicker="Under the hood"
            title={<span id="muscles-worked-title">Muscles behind the movement</span>}
          />
          <div className={`mini-muscle-grid is-${Math.min(exercise.muscles.length, 4)}`}>
            {exercise.muscles.map((m) => {
              const muscle = MUSCLE_BY_ID[m]
              if (!muscle) return null
              return (
                <Link key={m} to={`/muscle/${m}`} className="mini-muscle">
                  <span className="mini-muscle-latin">{muscle.latin}</span>
                  <span className="mini-muscle-name">{muscle.name}</span>
                  <span className="mini-muscle-tag">{muscle.tagline}</span>
                  <span className="mini-muscle-more">
                    Muscle guide <ArrowUpRight size={15} strokeWidth={2} />
                  </span>
                </Link>
              )
            })}
          </div>
        </section>

        {related.length > 0 && (
          <section className="section-block" aria-labelledby="related-ex-title">
            <SectionHead
              kicker="Keep building"
              title={<span id="related-ex-title">Related exercises</span>}
              action={
                <Link to="/exercises" className="text-link">
                  <span>All 89 exercises</span>
                  <ArrowUpRight size={17} strokeWidth={1.9} />
                </Link>
              }
            />
            <div className="ex-grid ex-grid-4">
              {related.map((e) => (
                <ExerciseCard key={e.id} exercise={e} />
              ))}
            </div>
          </section>
        )}

        <PrevNext
          prev={
            prev
              ? { to: `/exercise/${prev.id}`, kicker: `Exercise № ${prev.id}`, title: prev.name }
              : null
          }
          next={
            next
              ? { to: `/exercise/${next.id}`, kicker: `Exercise № ${next.id}`, title: next.name }
              : null
          }
        />
      </div>
    </article>
  )
}
