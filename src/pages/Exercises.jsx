import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ChevronDown, Search, X } from 'lucide-react'
import ExerciseCard from '../components/ExerciseCard.jsx'
import { Breadcrumbs, Eyebrow } from '../components/ui.jsx'
import { usePageMeta } from '../hooks/usePageMeta.js'
import { EQUIPMENT, EXERCISES, MUSCLES, MUSCLE_BY_ID, muscleNamesFor } from '../lib/content.js'

const EQUIP_TABS = [
  { key: 'all', label: 'All', count: EXERCISES.length },
  { key: 'h', label: 'Home', count: EXERCISES.filter((e) => e.equip === 'h').length },
  { key: 'd', label: 'Dumbbells', count: EXERCISES.filter((e) => e.equip === 'd').length },
  { key: 'g', label: 'Gym', count: EXERCISES.filter((e) => e.equip === 'g').length },
]

export default function Exercises() {
  const [searchParams, setSearchParams] = useSearchParams()
  usePageMeta(
    'Exercises — 89 illustrated moves',
    '89 exercises for home, dumbbells and gym: steps, breathing, dosage, the form mistake that stalls progress, and how to scale each move.',
  )

  const rawEquip = searchParams.get('equip')
  const equip = ['h', 'd', 'g'].includes(rawEquip) ? rawEquip : 'all'
  const rawMuscle = searchParams.get('muscle')
  const muscle = MUSCLE_BY_ID[rawMuscle] ? rawMuscle : 'all'
  const q = searchParams.get('q') || ''

  const update = (patch) => {
    const next = new URLSearchParams(searchParams)
    for (const [key, value] of Object.entries(patch)) {
      if (!value || value === 'all') next.delete(key)
      else next.set(key, value)
    }
    setSearchParams(next, { replace: true })
  }

  const filtered = useMemo(() => {
    const terms = q.trim().toLowerCase().split(/\s+/).filter(Boolean)
    return EXERCISES.filter((e) => {
      if (equip !== 'all' && e.equip !== equip) return false
      if (muscle !== 'all' && !e.muscles.includes(muscle)) return false
      if (!terms.length) return true
      const hay = [
        e.name,
        e.desc,
        e.kit,
        EQUIPMENT[e.equip].label,
        ...muscleNamesFor(e),
        e.mistake.title,
      ]
        .join(' ')
        .toLowerCase()
      return terms.every((t) => hay.includes(t))
    })
  }, [equip, muscle, q])

  const activeCount = (equip !== 'all' ? 1 : 0) + (muscle !== 'all' ? 1 : 0) + (q.trim() ? 1 : 0)
  const clearAll = () => setSearchParams(new URLSearchParams(), { replace: true })

  // Group the muscle select by region for easier scanning.
  const regionOrder = [...new Set(MUSCLES.map((m) => m.region))]

  return (
    <div className="lib-page">
      <header className="lib-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Exercises' }]} />
          <div className="lib-hero-grid">
            <div>
              <Eyebrow>Library · 04</Eyebrow>
              <h1 className="lib-title">
                Exercises<span className="lib-title-count">89</span>
              </h1>
            </div>
            <div className="lib-hero-aside">
              <p className="lib-lede">
                89 moves across home, dumbbells and gym. Every exercise includes step-by-step technique, breathing,
                dosage, the form mistake that stalls progress — and how to make it easier or harder.
              </p>
            </div>
          </div>
        </div>
      </header>

      <section className="container lib-body">
        <div className="ex-toolbar">
          <div className="ex-tabs" role="tablist" aria-label="Filter by equipment">
            {EQUIP_TABS.map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={equip === t.key}
                className={`ex-tab ${equip === t.key ? 'is-active' : ''}`}
                onClick={() => update({ equip: t.key })}
              >
                {t.label} <span>{t.count}</span>
              </button>
            ))}
          </div>

          <div className="ex-controls">
            <label className="ex-search">
              <Search size={17} strokeWidth={2} aria-hidden="true" />
              <span className="sr-only">Search exercises</span>
              <input
                type="search"
                placeholder="Search “push-up”, “glutes”, “band”…"
                value={q}
                onChange={(e) => update({ q: e.target.value })}
              />
              {q && (
                <button type="button" className="ex-search-clear" onClick={() => update({ q: '' })} aria-label="Clear search">
                  <X size={15} strokeWidth={2.2} />
                </button>
              )}
            </label>

            <label className="ex-select">
              <span className="sr-only">Filter by muscle</span>
              <select value={muscle} onChange={(e) => update({ muscle: e.target.value })} aria-label="Filter by muscle">
                <option value="all">All muscles</option>
                {regionOrder.map((region) => (
                  <optgroup key={region} label={region}>
                    {MUSCLES.filter((m) => m.region === region).map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
              <ChevronDown size={16} strokeWidth={2} aria-hidden="true" />
            </label>
          </div>
        </div>

        <div className="ex-resultbar" aria-live="polite">
          <p className="ex-result-count">
            Showing <strong>{filtered.length}</strong> of {EXERCISES.length} exercises
            {activeCount > 0 && (
              <span className="ex-active-chips">
                {equip !== 'all' && (
                  <button type="button" className="active-chip" onClick={() => update({ equip: 'all' })}>
                    {EQUIPMENT[equip].label} <X size={13} strokeWidth={2.4} />
                    <span className="sr-only">Remove equipment filter</span>
                  </button>
                )}
                {muscle !== 'all' && (
                  <button type="button" className="active-chip" onClick={() => update({ muscle: 'all' })}>
                    {MUSCLE_BY_ID[muscle].name} <X size={13} strokeWidth={2.4} />
                    <span className="sr-only">Remove muscle filter</span>
                  </button>
                )}
                {q.trim() && (
                  <button type="button" className="active-chip" onClick={() => update({ q: '' })}>
                    “{q.trim()}” <X size={13} strokeWidth={2.4} />
                    <span className="sr-only">Clear search</span>
                  </button>
                )}
              </span>
            )}
          </p>
          {activeCount > 0 && (
            <button type="button" className="clear-all" onClick={clearAll}>
              Clear all filters
            </button>
          )}
        </div>

        {filtered.length > 0 ? (
          <div className="ex-grid ex-grid-3">
            {filtered.map((e, i) => (
              <div key={e.id} className="ex-grid-item" style={{ animationDelay: `${Math.min(i, 11) * 32}ms` }}>
                <ExerciseCard exercise={e} />
              </div>
            ))}
          </div>
        ) : (
          <div className="ex-empty">
            <span className="ex-empty-mark" aria-hidden="true">
              Ø
            </span>
            <h2>No exercises match that combination.</h2>
            <p>
              Try removing one filter or searching for a broader term like “press”, “squat”, “band” or a muscle name.
            </p>
            <button type="button" className="btn btn-forest" onClick={clearAll}>
              Reset all filters
            </button>
          </div>
        )}

        <div className="lib-note">
          <p>
            Illustrations are two-phase sprites from{' '}
            <a href="https://github.com/everkinetic/data" target="_blank" rel="noopener noreferrer">
              Everkinetic
            </a>{' '}
            (CC BY-SA 4.0). Looking for a muscle-first view? <Link to="/muscles">Start with the muscle guides</Link>.
          </p>
        </div>
      </section>
    </div>
  )
}
