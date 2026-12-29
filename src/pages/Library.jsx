import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Siren } from 'lucide-react'
import { Breadcrumbs, Eyebrow } from '../components/ui.jsx'
import { usePageMeta } from '../hooks/usePageMeta.js'
import {
  EQUIPMENT,
  EXERCISES,
  MUSCLES,
  ORGANS,
  PAINS,
  groupOf,
  MUSCLE_GROUPS,
  ORGAN_GROUPS,
  PAIN_GROUPS,
} from '../lib/content.js'

const CATS = [
  {
    key: 'muscles',
    num: '01',
    label: 'Muscles',
    count: MUSCLES.length,
    to: '/muscles',
    blurb: 'Training recipes, form fixes and stretches for 18 muscle groups.',
  },
  {
    key: 'organs',
    num: '02',
    label: 'Organs',
    count: ORGANS.length,
    to: '/organs',
    blurb: 'Function, everyday damage and protection plans for 23 organs.',
  },
  {
    key: 'pains',
    num: '03',
    label: 'Pain guides',
    count: PAINS.length,
    to: '/pains',
    blurb: 'Likely causes, relief today, gentle movement and red flags for 15 aches.',
  },
  {
    key: 'exercises',
    num: '04',
    label: 'Exercises',
    count: EXERCISES.length,
    to: '/exercises',
    blurb: 'Illustrated home, dumbbell and gym moves with real coaching cues.',
  },
]

export default function Library() {
  usePageMeta(
    'Library index',
    'Every SOMA guide and exercise in one place: 18 muscles, 23 organs, 15 pain guides and 89 illustrated exercises.',
  )

  return (
    <div className="lib-page">
      <header className="lib-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Library index' }]} />
          <div className="lib-hero-grid">
            <div>
              <Eyebrow>The index</Eyebrow>
              <h1 className="lib-title">
                Everything,<span className="lib-title-count lib-title-count-wide">145</span>
              </h1>
            </div>
            <div className="lib-hero-aside">
              <p className="lib-lede">
                56 guides and 89 exercises, listed end to end. Jump to a section or scroll the lot — every entry is one
                click from the full guide.
              </p>
              <div className="lib-filters">
                <a className="filter-chip" href="#index-muscles">
                  Muscles <span>18</span>
                </a>
                <a className="filter-chip" href="#index-organs">
                  Organs <span>23</span>
                </a>
                <a className="filter-chip" href="#index-pains">
                  Pain guides <span>15</span>
                </a>
                <a className="filter-chip" href="#index-exercises">
                  Exercises <span>89</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="container lib-body">
        <div className="index-cats">
          {CATS.map((c) => (
            <Link key={c.key} to={c.to} className="index-cat">
              <span className="index-cat-num">{c.num}</span>
              <span className="index-cat-label">
                {c.label} <span>{c.count}</span>
              </span>
              <span className="index-cat-blurb">{c.blurb}</span>
              <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
            </Link>
          ))}
        </div>

        {/* Muscles */}
        <section className="index-section" id="index-muscles" aria-labelledby="idx-muscles-title">
          <div className="index-head">
            <h2 id="idx-muscles-title">
              Muscles <span>{MUSCLES.length}</span>
            </h2>
            <Link to="/muscles" className="text-link">
              <span>Open the muscle library</span>
              <ArrowUpRight size={16} strokeWidth={1.9} />
            </Link>
          </div>
          <ul className="index-list index-cols-3">
            {MUSCLES.map((m) => (
              <li key={m.id}>
                <Link to={`/muscle/${m.id}`}>
                  <span className="il-name">{m.name}</span>
                  <span className="il-meta">
                    {groupOf(MUSCLE_GROUPS, m.id)} · {m.latin}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Organs */}
        <section className="index-section" id="index-organs" aria-labelledby="idx-organs-title">
          <div className="index-head">
            <h2 id="idx-organs-title">
              Organs <span>{ORGANS.length}</span>
            </h2>
            <Link to="/organs" className="text-link">
              <span>Open the organ library</span>
              <ArrowUpRight size={16} strokeWidth={1.9} />
            </Link>
          </div>
          <ul className="index-list index-cols-3">
            {ORGANS.map((o) => (
              <li key={o.id}>
                <Link to={`/organ/${o.id}`}>
                  <span className="il-name">{o.name}</span>
                  <span className="il-meta">
                    {groupOf(ORGAN_GROUPS, o.id)} · {o.system}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Pains */}
        <section className="index-section" id="index-pains" aria-labelledby="idx-pains-title">
          <div className="index-head">
            <h2 id="idx-pains-title">
              Pain guides <span>{PAINS.length}</span>
            </h2>
            <Link to="/pains" className="text-link">
              <span>Open the pain library</span>
              <ArrowUpRight size={16} strokeWidth={1.9} />
            </Link>
          </div>
          <ul className="index-list index-cols-3">
            {PAINS.map((p) => (
              <li key={p.id}>
                <Link to={`/pain/${p.id}`}>
                  <span className="il-name">
                    {p.short}
                    {p.hot && <Siren size={13} strokeWidth={2} className="il-hot" aria-label="Emergency possible" />}
                  </span>
                  <span className="il-meta">
                    {groupOf(PAIN_GROUPS, p.id)} · {p.today.length} steps today
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Exercises */}
        <section className="index-section" id="index-exercises" aria-labelledby="idx-exercises-title">
          <div className="index-head">
            <h2 id="idx-exercises-title">
              Exercises <span>{EXERCISES.length}</span>
            </h2>
            <Link to="/exercises" className="text-link">
              <span>Open the exercise library</span>
              <ArrowUpRight size={16} strokeWidth={1.9} />
            </Link>
          </div>
          <ul className="index-list index-cols-4">
            {EXERCISES.map((e) => (
              <li key={e.id}>
                <Link to={`/exercise/${e.id}`}>
                  <span className="il-name">{e.name}</span>
                  <span className="il-meta">
                    {EQUIPMENT[e.equip].label} · {e.kit}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </section>
    </div>
  )
}
