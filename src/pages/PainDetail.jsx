import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check, CircleCheck, Phone, Siren } from 'lucide-react'
import ExerciseCard from '../components/ExerciseCard.jsx'
import NotFound from './NotFound.jsx'
import {
  Breadcrumbs,
  Eyebrow,
  PrevNext,
  RedFlagTiers,
  SaveButton,
  SectionHead,
  SourceList,
} from '../components/ui.jsx'
import { usePageMeta } from '../hooks/usePageMeta.js'
import {
  EXERCISES,
  MUSCLE_BY_ID,
  PAINS,
  PAIN_BY_ID,
  groupOf,
  PAIN_GROUPS,
} from '../lib/content.js'

export default function PainDetail() {
  const { id } = useParams()
  const pain = PAIN_BY_ID[id]
  usePageMeta(
    pain ? `${pain.short} — Pain guide` : 'Pain guide not found',
    pain ? `${pain.likely} What to do today, gentle movement, red flags and prevention.` : undefined,
  )

  const resilienceExercises = useMemo(() => {
    if (!pain || pain.hot) return []
    const picked = []
    const seen = new Set()
    for (const muscleId of pain.relatedMuscles) {
      for (const e of EXERCISES) {
        if (seen.has(e.id)) continue
        if (e.muscles[0] === muscleId || e.muscles.includes(muscleId)) {
          seen.add(e.id)
          picked.push(e)
          if (picked.length >= 4) return picked
        }
      }
    }
    return picked
  }, [pain])

  if (!pain) return <NotFound />

  const idx = PAINS.findIndex((p) => p.id === pain.id)
  const prev = idx > 0 ? PAINS[idx - 1] : null
  const next = idx < PAINS.length - 1 ? PAINS[idx + 1] : null
  const group = groupOf(PAIN_GROUPS, pain.id)

  return (
    <article className={`detail detail-pain ${pain.hot ? 'is-hot' : ''}`}>
      <div className="container">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Pain guides', to: '/pains' },
            { label: pain.short },
          ]}
        />

        <header className="detail-hero detail-hero-pain">
          <div className="detail-hero-main">
            <Eyebrow>
              Pain guide · {String(idx + 1).padStart(2, '0')} / {PAINS.length} · {group}
            </Eyebrow>
            <h1 className="detail-title">{pain.short}</h1>
            <p className="detail-tagline">{pain.tagline}</p>
            <div className="detail-actions">
              <SaveButton type="pain" id={pain.id} />
              <a href="#redflags" className="btn btn-ghost btn-sm">
                Red flags <ArrowRight size={15} strokeWidth={2} />
              </a>
              <a href="#moves" className="btn btn-ghost btn-sm">
                Gentle movement <ArrowRight size={15} strokeWidth={2} />
              </a>
            </div>
          </div>

          {pain.hot ? (
            <aside className="emergency-banner" role="alert">
              <div className="eb-top">
                <span className="eb-icon" aria-hidden="true">
                  <Siren size={22} strokeWidth={2} />
                </span>
                <span className="eyebrow">Emergency first</span>
              </div>
              <h2>Chest pain can be a heart attack.</h2>
              <p>
                If you have pressure, tightness or heaviness in your chest that lasts more than a few minutes or comes
                and goes; pain spreading to your arm, jaw, neck or back; cold sweat, nausea, breathlessness or fainting
                — <strong>call emergency services now</strong>. Do not drive yourself.
              </p>
              <div className="eb-numbers">
                <span>
                  <strong>999</strong> or <strong>112</strong> UK
                </span>
                <span>
                  <strong>911</strong> US &amp; Canada
                </span>
                <span>
                  <strong>112</strong> EU
                </span>
              </div>
            </aside>
          ) : (
            <aside className="pain-glance">
              <span className="eyebrow">At a glance</span>
              <dl>
                <div>
                  <dt>Steps today</dt>
                  <dd>{pain.today.length}</dd>
                </div>
                <div>
                  <dt>Gentle moves</dt>
                  <dd>{pain.moves.length}</dd>
                </div>
                <div>
                  <dt>Prevention habits</dt>
                  <dd>{pain.prevention.length}</dd>
                </div>
              </dl>
              <p>Educational guidance only — if you are worried, get assessed.</p>
            </aside>
          )}
        </header>

        {/* Likely causes */}
        <section className="detail-section about-grid" id="about" aria-labelledby="pain-about-title">
          <div className="about-rail">
            <Eyebrow>What’s probably going on</Eyebrow>
            <h2 className="detail-h2" id="pain-about-title">
              What it
              <br />
              <em>usually is.</em>
            </h2>
          </div>
          <div className="about-body">
            <p className="about-lead">{pain.likely}</p>
            <div className="causes-box">
              <span className="eyebrow">Common causes</span>
              <ul className="causes-list">
                {pain.causes.map((c, i) => (
                  <li key={c}>
                    <span className="cause-num">{String(i + 1).padStart(2, '0')}</span>
                    {c}
                  </li>
                ))}
              </ul>
              <p className="causes-note">
                This is a starting point for understanding, not a diagnosis. A clinician can examine you and rule
                things in or out properly.
              </p>
            </div>
          </div>
        </section>

        {/* Today */}
        <section className="detail-section" id="today" aria-labelledby="today-title">
          <SectionHead
            kicker="Start here"
            title={<span id="today-title">{pain.hot ? 'What to do right now' : 'What to do today'}</span>}
            intro={
              pain.hot
                ? 'If any emergency symptom above applies, call for help first. Once a serious cause has been ruled out, these steps help.'
                : 'Four practical steps you can take in the next hour. None of them needs special equipment.'
            }
          />
          <div className="today-grid">
            {pain.today.map(([title, detail], i) => (
              <article className="today-step" key={title}>
                <span className="today-step-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <p>{detail}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Moves */}
        <section className="detail-section" id="moves" aria-labelledby="moves-title">
          <SectionHead
            kicker="Gentle movement"
            title={<span id="moves-title">{pain.hot ? 'Movement after your heart has been checked' : 'Moves that help it settle'}</span>}
            intro={
              pain.moves.length
                ? 'Slow, comfortable ranges only. A little ache is fine if it eases within 24 hours; sharp pain is a stop sign.'
                : undefined
            }
          />
          {pain.moves.length > 0 ? (
            <>
              <div className="moves-grid">
                {pain.moves.map(([name, how, dose], i) => (
                  <article className="move-card" key={name}>
                    <div className="move-top">
                      <span className="move-num">{String(i + 1).padStart(2, '0')}</span>
                      {dose && <span className="move-dose">{dose}</span>}
                    </div>
                    <h3 className="move-name">{name}</h3>
                    <p className="move-how">{how}</p>
                  </article>
                ))}
              </div>
              {pain.moveNote && (
                <div className="move-note">
                  <span className="move-note-icon" aria-hidden="true">
                    <CircleCheck size={18} strokeWidth={1.9} />
                  </span>
                  <p>{pain.moveNote}</p>
                </div>
              )}
            </>
          ) : (
            <div className="move-note move-note-solo">
              <span className="move-note-icon" aria-hidden="true">
                <Phone size={18} strokeWidth={1.9} />
              </span>
              <p>{pain.moveNote}</p>
            </div>
          )}
        </section>

        {/* Red flags */}
        <div className="detail-section" id="redflags">
          <RedFlagTiers red={pain.red} heading={`${pain.short}: when to get help`} id="pain-redflags" />
        </div>

        {/* Prevention */}
        <section className="detail-section" id="prevention" aria-labelledby="prevention-title">
          <SectionHead
            kicker="Stop it coming back"
            title={<span id="prevention-title">Build resilience</span>}
            intro="Once the acute episode has settled, these habits reduce the chance of a repeat."
          />
          <div className="prevention-grid">
            {pain.prevention.map(([title, detail], i) => (
              <article className="prevention-card" key={title}>
                <span className="prevention-icon" aria-hidden="true">
                  <Check size={16} strokeWidth={2.4} />
                </span>
                <div>
                  <span className="prevention-num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Related muscles */}
        <section className="detail-section" id="muscles" aria-labelledby="muscles-title">
          <SectionHead
            kicker="The supporting cast"
            title={<span id="muscles-title">Muscles involved</span>}
            intro="These are the muscles most often involved in this area — and the ones worth strengthening once things settle."
          />
          <div className="mini-muscle-grid">
            {pain.relatedMuscles.map((m) => {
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

        {/* Resilience exercises */}
        {resilienceExercises.length > 0 && (
          <section className="detail-section" id="resilience" aria-labelledby="resilience-title">
            <SectionHead
              kicker="Build it back"
              title={<span id="resilience-title">Exercises that support this area</span>}
              intro="Start once pain is settling and daily movement feels manageable. Use the easier variation first."
              action={
                <Link to="/exercises" className="text-link">
                  <span>All 89 exercises</span>
                  <ArrowUpRight size={17} strokeWidth={1.9} />
                </Link>
              }
            />
            <div className="ex-grid ex-grid-4">
              {resilienceExercises.map((e) => (
                <ExerciseCard key={e.id} exercise={e} />
              ))}
            </div>
          </section>
        )}

        <SourceList keys={pain.sources} />

        <PrevNext
          prev={prev ? { to: `/pain/${prev.id}`, kicker: 'Pain guide', title: prev.short } : null}
          next={next ? { to: `/pain/${next.id}`, kicker: 'Pain guide', title: next.short } : null}
        />
      </div>
    </article>
  )
}
