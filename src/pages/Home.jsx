import { Link } from 'react-router-dom'
import {
  Activity,
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarClock,
  Check,
  Dumbbell,
  HeartPulse,
  Siren,
  X,
} from 'lucide-react'
import BodyMap from '../components/BodyMap.jsx'
import ExerciseCard from '../components/ExerciseCard.jsx'
import Seal from '../components/Seal.jsx'
import { Eyebrow, Reveal, SectionHead, TextLink } from '../components/ui.jsx'
import { usePageMeta } from '../hooks/usePageMeta.js'
import { EXERCISE_BY_ID, MUSCLE_BY_ID } from '../lib/content.js'
import { SOURCES } from '../data/sources.js'

const FEATURED_IDS = ['077', '107', '122', '098']
const SOURCE_COUNT = new Set(Object.values(SOURCES).map((s) => s[1])).size

const PILLARS = [
  {
    num: '01',
    key: 'muscles',
    icon: Dumbbell,
    title: 'Muscles',
    count: 18,
    unit: 'guides',
    lede: 'Know what each muscle does, how to train it, and the form mistakes quietly capping your progress.',
    bullets: [
      'Training recipe — effort, volume, frequency, rest',
      'Three form mistakes that stall progress — and the fix',
      'A stretch, a trainer’s rule and every exercise that hits it',
    ],
    quick: [
      { id: 'shoulders', label: 'Shoulders' },
      { id: 'lowback', label: 'Lower back' },
      { id: 'glutes', label: 'Glutes' },
    ],
    to: '/muscles',
    cta: 'Explore all 18 muscles',
    accent: 'lime',
  },
  {
    num: '02',
    key: 'organs',
    icon: HeartPulse,
    title: 'Organs',
    count: 23,
    unit: 'guides',
    lede: 'What each organ actually does, the everyday habits that wear it down, and the practical levers that protect it.',
    bullets: [
      'Core function — explained without the textbook',
      'Everyday habits that quietly do damage',
      'What to do today, plus clear warning signs',
    ],
    quick: [
      { id: 'heart', label: 'Heart' },
      { id: 'liver', label: 'Liver' },
      { id: 'kidneys', label: 'Kidneys' },
    ],
    to: '/organs',
    cta: 'Explore all 23 organs',
    accent: 'amber',
  },
  {
    num: '03',
    key: 'pains',
    icon: Activity,
    title: 'Pain guides',
    count: 15,
    unit: 'guides',
    lede: 'When something hurts, skip the doom-scrolling. Likely causes, what to do today, gentle movement and red flags.',
    bullets: [
      'Likely causes — and what is usually harmless',
      'Immediate relief steps and 3–4 gentle moves',
      'Red-flag symptoms sorted into emergency, urgent and book',
    ],
    quick: [
      { id: 'back', label: 'Lower back' },
      { id: 'neck', label: 'Neck' },
      { id: 'knee', label: 'Knee' },
    ],
    to: '/pains',
    cta: 'Explore all 15 pain guides',
    accent: 'coral',
  },
]

const COMPARE_USUAL = [
  'Makes you post a link and follow an account before you can read a single guide',
  'One-line exercise blurbs with no coaching, no dosage and no form fix',
  'A 3 MB 3D model that takes seconds to load — and can’t be used from a keyboard',
  'No search, no saves, no deep links to the one answer you needed',
]

const COMPARE_SOMA = [
  'Open in one tap. Every guide, every exercise, no account, no gate',
  'Steps, breathing, dosage, the exact form mistake — and how to make it easier or harder',
  'A fast, clickable atlas of all 56 guides that works on any phone or keyboard',
  '⌘K search, a deep link for every page, and a personal plan saved on your device',
]

const RED_SAMPLES = [
  {
    tone: 'emergency',
    Icon: Siren,
    label: 'Emergency',
    action: 'Call emergency services',
    text: 'Chest pressure, face drooping, arm weakness, slurred speech, sudden severe breathlessness, a numb saddle area.',
  },
  {
    tone: 'urgent',
    Icon: AlertTriangle,
    label: 'Urgent',
    action: 'Get help the same day',
    text: 'Fever with severe pain, breathlessness that is getting worse, a hot swollen joint, or a leg you cannot weight-bear.',
  },
  {
    tone: 'book',
    Icon: CalendarClock,
    label: 'Book a clinician',
    action: 'Arrange an appointment soon',
    text: 'Pain lasting weeks, pain that wakes you at night, unexplained weight loss, or symptoms that keep coming back.',
  },
]

export default function Home() {
  usePageMeta(null, 'SOMA is a free, open guide to your body: 18 muscles, 89 illustrated exercises, 23 organs and 15 pain guides — with clear steps, form fixes and red flags.')

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="hero">
        <div className="hero-rules" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="container hero-inner">
          <div className="hero-top">
            <Eyebrow>A field manual for the body you live in</Eyebrow>
            <span className="hero-edition">Open edition · Vol. 01</span>
          </div>

          <div className="hero-main">
            <div className="hero-title-wrap">
              <h1 className="hero-h1">
                The body,
                <br />
                <em>explained.</em>
              </h1>
              <Seal className="hero-seal" />
            </div>

            <div className="hero-aside">
              <p className="hero-lede">
                Understand what’s under your skin — and what to do when it complains.{' '}
                <strong>56 deeply practical guides</strong> and <strong>89 illustrated exercises</strong>, written to
                be used, not skimmed.
              </p>
              <div className="hero-actions">
                <Link to="/#atlas" className="btn btn-forest btn-lg">
                  Open the body atlas <ArrowDown size={18} strokeWidth={2} />
                </Link>
                <Link to="/pains" className="btn btn-ghost btn-lg">
                  I’m here about a pain <ArrowRight size={18} strokeWidth={2} />
                </Link>
              </div>
              <p className="hero-promise">
                <span className="promise-dot" aria-hidden="true" />
                No sign-up. No paywall. Nothing hidden behind a follow.
              </p>
            </div>
          </div>

          <dl className="hero-stats">
            <div>
              <dt>Muscles</dt>
              <dd>18</dd>
            </div>
            <div>
              <dt>Exercises</dt>
              <dd>89</dd>
            </div>
            <div>
              <dt>Organs</dt>
              <dd>23</dd>
            </div>
            <div>
              <dt>Pain guides</dt>
              <dd>15</dd>
            </div>
            <div>
              <dt>Sources checked</dt>
              <dd>{SOURCE_COUNT}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ── Interactive atlas ────────────────────────────────────────── */}
      <BodyMap />

      {/* ── Pillars ──────────────────────────────────────────────────── */}
      <section className="section pillars-section">
        <div className="container">
          <SectionHead
            kicker="Three ways in"
            title={
              <>
                Built around what you
                <br />
                <em>actually need.</em>
              </>
            }
            intro="Train something. Understand something. Fix something. Every guide follows the same promise: plain language, practical steps, no hedging."
            action={<TextLink to="/library">Browse the full library index</TextLink>}
          />

          <div className="pillars-grid">
            {PILLARS.map((p, i) => (
              <Reveal key={p.key} delay={i * 90} className="pillar-wrap">
                <article className={`pillar pillar-${p.accent}`} data-key={p.key}>
                  <div className="pillar-top">
                    <span className="pillar-num">{p.num}</span>
                    <span className="pillar-icon" aria-hidden="true">
                      <p.icon size={22} strokeWidth={1.7} />
                    </span>
                  </div>
                  <div className="pillar-heading">
                    <h3 className="pillar-title">{p.title}</h3>
                    <span className="pillar-count">
                      {p.count} <small>{p.unit}</small>
                    </span>
                  </div>
                  <p className="pillar-lede">{p.lede}</p>
                  <ul className="pillar-list">
                    {p.bullets.map((b) => (
                      <li key={b}>
                        <Check size={15} strokeWidth={2.2} aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pillar-quick">
                    <span className="pillar-quick-label">Popular</span>
                    {p.quick.map((q) => {
                      const item = p.key === 'muscles' ? MUSCLE_BY_ID[q.id] : null
                      return (
                        <Link key={q.id} to={`/${p.key === 'muscles' ? 'muscle' : p.key === 'organs' ? 'organ' : 'pain'}/${q.id}`}>
                          {item ? item.name : q.label}
                          <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                        </Link>
                      )
                    })}
                  </div>
                  <Link to={p.to} className="pillar-cta">
                    <span>{p.cta}</span>
                    <span className="pillar-cta-arrow" aria-hidden="true">
                      <ArrowRight size={18} strokeWidth={2} />
                    </span>
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured exercises ───────────────────────────────────────── */}
      <section className="section featured-section">
        <div className="container">
          <SectionHead
            kicker="Exercise library · 89 moves"
            title={
              <>
                Every move, with the cues
                <br />
                <em>that actually matter.</em>
              </>
            }
            intro="Home, dumbbells and gym variations side by side. Each exercise gets real instruction — steps, breathing, dosage, the form mistake that stalls progress, and how to scale it."
            action={<TextLink to="/exercises">Browse all 89 exercises</TextLink>}
          />

          <div className="featured-meta">
            <Link to="/exercises?equip=h" className="eq-stat eq-h">
              <strong>28</strong> <span>Home</span>
              <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
            </Link>
            <Link to="/exercises?equip=d" className="eq-stat eq-d">
              <strong>24</strong> <span>Dumbbells</span>
              <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
            </Link>
            <Link to="/exercises?equip=g" className="eq-stat eq-g">
              <strong>37</strong> <span>Gym</span>
              <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
            </Link>
            <p className="featured-meta-note">Two-phase illustrations for every move · CC BY-SA Everkinetic</p>
          </div>

          <div className="ex-grid ex-grid-4">
            {FEATURED_IDS.map((id, i) => (
              <Reveal key={id} delay={i * 70}>
                <ExerciseCard exercise={EXERCISE_BY_ID[id]} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── The difference ───────────────────────────────────────────── */}
      <section className="section diff-section">
        <div className="container">
          <Reveal>
            <div className="diff-head">
              <Eyebrow>The difference</Eyebrow>
              <h2 className="diff-title">
                You shouldn’t have to earn access
                <br />
                to <em>your own body.</em>
              </h2>
              <p className="diff-lede">
                Most “free” body guides make you pay with your attention, your data or your social account. SOMA is
                what happens when a health reference is built to be genuinely useful.
              </p>
            </div>
          </Reveal>

          <div className="diff-grid">
            <Reveal className="diff-col diff-usual" delay={60}>
              <div className="diff-col-head">
                <span className="diff-tag">The usual body guide</span>
              </div>
              <ul>
                {COMPARE_USUAL.map((line) => (
                  <li key={line}>
                    <span className="diff-x" aria-hidden="true">
                      <X size={15} strokeWidth={2.4} />
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="diff-col diff-soma" delay={140}>
              <div className="diff-col-head">
                <span className="diff-tag">The SOMA way</span>
                <span className="diff-badge">Open edition</span>
              </div>
              <ul>
                {COMPARE_SOMA.map((line) => (
                  <li key={line}>
                    <span className="diff-check" aria-hidden="true">
                      <Check size={15} strokeWidth={2.6} />
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal className="diff-strip" delay={120}>
            <span>
              <strong>0</strong> accounts required
            </span>
            <span>
              <strong>0</strong> ads or trackers
            </span>
            <span>
              <strong>0</strong> locked pages
            </span>
            <span>
              <strong>145</strong> guides &amp; exercises, all open
            </span>
          </Reveal>
        </div>
      </section>

      {/* ── Red flags band ───────────────────────────────────────────── */}
      <section className="section redband-section">
        <div className="container">
          <div className="redband">
            <Reveal className="redband-intro">
              <Eyebrow>Safety first</Eyebrow>
              <h2 className="redband-title">
                Some things
                <br />
                <em>shouldn’t wait.</em>
              </h2>
              <p>
                SOMA is built for self-care, not self-diagnosis. Every pain and organ guide ends with three clear
                tiers of warning signs, so you know exactly when to stop reading and get help.
              </p>
              <Link to="/about#redflags" className="text-link">
                <span>How we handle red flags</span>
                <ArrowUpRight size={17} strokeWidth={1.9} aria-hidden="true" />
              </Link>
            </Reveal>

            <Reveal className="redband-list" delay={100}>
              {RED_SAMPLES.map(({ tone, Icon, label, action, text }) => (
                <div className={`redband-row is-${tone}`} key={tone}>
                  <span className="redband-icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <div className="redband-row-body">
                    <div className="redband-row-top">
                      <h3>{label}</h3>
                      <span>{action}</span>
                    </div>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
