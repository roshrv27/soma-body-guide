import { Link } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowUpRight,
  BookOpen,
  CalendarClock,
  Check,
  Eye,
  HeartPulse,
  Phone,
  ShieldCheck,
  Siren,
} from 'lucide-react'
import { Breadcrumbs, Eyebrow } from '../components/ui.jsx'
import { usePageMeta } from '../hooks/usePageMeta.js'
import { EXERCISES, MUSCLES, ORGANS, PAINS } from '../lib/content.js'
import { CREDITS, SOURCES } from '../data/sources.js'

const PRINCIPLES = [
  {
    num: '01',
    Icon: BookOpen,
    title: 'Practical before poetic',
    text: 'Every guide answers the same questions in the same order: what is this, why does it matter, what do I do today, and what does progress look like? No hedging, no filler.',
  },
  {
    num: '02',
    Icon: HeartPulse,
    title: 'Whole-body, not siloed',
    text: 'Muscles link to the exercises that train them and the pain they refer to. Organs link to the symptoms they cause. Pain guides link back to muscles and gentle moves. Everything connects.',
  },
  {
    num: '03',
    Icon: ShieldCheck,
    title: 'Safety is part of the content',
    text: 'Every guide carries three tiers of red flags. They are never buried in a footnote. We would much rather you got checked for nothing than waited on something serious.',
  },
  {
    num: '04',
    Icon: Eye,
    title: 'Open by default',
    text: 'No sign-up, no paywall, no social gate, no ads and no analytics. Your saved plan lives privately in your browser. Every guide has a direct link you can share.',
  },
]

const NUMBERS = [
  { value: '56', label: 'practical guides' },
  { value: '89', label: 'illustrated exercises' },
  { value: '70', label: 'references checked' },
  { value: '0', label: 'locked pages' },
]

const TIER_INFO = [
  {
    key: 'emergency',
    Icon: Siren,
    label: 'Emergency',
    time: 'Right now',
    text: 'Call your local emergency number or go to A&E. Do not drive yourself. Examples: chest pressure, face drooping or arm weakness, sudden severe breathlessness, anaphylaxis, a rigid swollen belly, or new numbness around the saddle area with trouble peeing.',
  },
  {
    key: 'urgent',
    Icon: AlertTriangle,
    label: 'Urgent',
    time: 'Same day',
    text: 'Contact a clinician, urgent care or an out-of-hours service today. In the UK, NHS 111 can direct you to the right service. Examples: fever with severe pain, a hot swollen joint, worsening breathlessness, or a calf that is newly swollen, warm and tender without an injury.',
  },
  {
    key: 'book',
    Icon: CalendarClock,
    label: 'Book a clinician',
    time: 'Coming days',
    text: 'Make a routine appointment soon. Examples: pain lasting more than a few weeks, night pain, unexplained weight loss, recurring symptoms, or anything that is clearly not settling the way you would expect.',
  },
]

const allSources = (() => {
  const seen = new Set()
  const list = []
  for (const [label, href] of Object.values(SOURCES)) {
    if (seen.has(href)) continue
    seen.add(href)
    let host = ''
    try {
      host = new URL(href).hostname.replace(/^www\./, '')
    } catch {
      host = ''
    }
    list.push({ label, href, host })
  }
  return list.sort((a, b) => a.label.localeCompare(b.label))
})()

export default function About() {
  usePageMeta(
    'About & sources',
    'How SOMA is written, checked and kept open — plus our medical disclaimer, how red flags work and the full list of verified references.',
  )

  return (
    <div className="about-page">
      <header className="page-hero about-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About & sources' }]} />
          <div className="about-hero-grid">
            <div>
              <Eyebrow>About SOMA</Eyebrow>
              <h1 className="page-title">
                The body, explained.
                <br />
                <em>Openly.</em>
              </h1>
            </div>
            <div className="about-hero-aside">
              <p className="page-lede">
                SOMA is a complete, free field manual to the body you live in. It exists because understanding your own
                body should not depend on your willingness to post, subscribe or pay.
              </p>
              <p className="about-hero-note">
                Written in plain English, checked against NHS, physiotherapy and eye-health references, and built as a
                fast, accessible web app.
              </p>
            </div>
          </div>
          <dl className="about-numbers">
            {NUMBERS.map((n) => (
              <div key={n.label}>
                <dd>{n.value}</dd>
                <dt>{n.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div className="container about-body">
        {/* Mission */}
        <section className="about-section about-mission" id="mission" aria-labelledby="mission-title">
          <div className="about-rail">
            <Eyebrow>Why this exists</Eyebrow>
            <h2 className="detail-h2" id="mission-title">
              Most people meet their body only
              <br />
              <em>when something goes wrong.</em>
            </h2>
          </div>
          <div className="about-copy">
            <p className="about-lead">
              A twinge in the back. A weird headache. A blood test result that mentions the liver. Suddenly you are
              searching at midnight, wading through forum theories and eight-page articles that never quite answer the
              question you actually asked.
            </p>
            <p>
              SOMA is the resource we wanted in that moment: three clear routes into the body — the muscles you train,
              the organs that keep you running, and the pains that slow you down. Each route gives you the essentials
              first, then practical steps, then a short list of trusted references if you want to go deeper.
            </p>
            <p>
              It also fixes the small things that make health sites frustrating. Everything is open in one tap. Every
              exercise has real coaching — steps, breathing, dosage and the specific mistake that stalls progress. Every
              page has a direct link. You can search the whole thing with <kbd>⌘K</kbd> and save what matters to a
              personal plan that never leaves your device.
            </p>
            <div className="about-inline-cta">
              <Link to="/#atlas" className="btn btn-forest">
                Try the interactive atlas <ArrowUpRight size={17} strokeWidth={2} />
              </Link>
              <Link to="/library" className="btn btn-ghost">
                Browse the full index
              </Link>
            </div>
          </div>
        </section>

        {/* Principles */}
        <section className="about-section" id="method" aria-labelledby="method-title">
          <div className="about-rail">
            <Eyebrow>How we write</Eyebrow>
            <h2 className="detail-h2" id="method-title">
              Four rules
              <br />
              <em>behind every guide.</em>
            </h2>
          </div>
          <div className="principles-grid">
            {PRINCIPLES.map(({ num, Icon, title, text }) => (
              <article className="principle-card" key={num}>
                <div className="principle-top">
                  <span className="principle-num">{num}</span>
                  <span className="principle-icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Disclaimer */}
        <section className="about-section" id="disclaimer" aria-labelledby="disclaimer-title">
          <div className="disclaimer-card">
            <div className="disclaimer-main">
              <Eyebrow light>Medical disclaimer</Eyebrow>
              <h2 className="detail-h2" id="disclaimer-title">
                General education,
                <br />
                <em>not medical advice.</em>
              </h2>
              <p>
                SOMA is written for curious, generally healthy adults. It cannot examine you, take your history or see
                your test results, so it cannot diagnose you or replace care from a qualified clinician. If something
                in a guide does not match your experience, trust your clinician — and your instinct — over a web page.
              </p>
              <p>
                Always speak to a healthcare professional before starting a new exercise programme if you have a heart
                condition, uncontrolled blood pressure, a recent injury or operation, a long-term condition, are pregnant
                or have been told to avoid certain movements. The exercises are demonstrations, not a prescription for
                everyone.
              </p>
            </div>
            <aside className="disclaimer-side">
              <span className="disclaimer-side-icon" aria-hidden="true">
                <Phone size={22} strokeWidth={1.8} />
              </span>
              <h3>If it could be an emergency</h3>
              <ul>
                <li>
                  <strong>999</strong> or <strong>112</strong> — UK
                </li>
                <li>
                  <strong>911</strong> — US &amp; Canada
                </li>
                <li>
                  <strong>112</strong> — European Union
                </li>
              </ul>
              <p>
                Do not use this website to decide whether to call. If you think you may be having an emergency, call
                first. <Link to="/pains">See the pain guides</Link> for symptom-specific red flags.
              </p>
            </aside>
          </div>
        </section>

        {/* Red flags */}
        <section className="about-section" id="redflags" aria-labelledby="redflags-title">
          <div className="about-rail">
            <Eyebrow>How red flags work</Eyebrow>
            <h2 className="detail-h2" id="redflags-title">
              Three tiers.
              <br />
              <em>No ambiguity.</em>
            </h2>
            <p className="about-rail-text">
              Every pain and organ guide sorts warning signs into the same three buckets. They are written so you can
              act on them at 2 a.m., not decode them.
            </p>
          </div>
          <div className="tiers-explain">
            {TIER_INFO.map(({ key, Icon, label, time, text }) => (
              <article className={`tier-explain is-${key}`} key={key}>
                <div className="te-top">
                  <span className="te-icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.9} />
                  </span>
                  <span className="te-label">{label}</span>
                  <span className="te-time">{time}</span>
                </div>
                <p>{text}</p>
              </article>
            ))}
            <p className="tiers-rule">
              <Check size={16} strokeWidth={2.4} aria-hidden="true" />
              <span>
                <strong>The rule:</strong> if you are unsure which tier something belongs to, treat it as the higher
                one. You are never wasting anyone’s time by getting checked.
              </span>
            </p>
          </div>
        </section>

        {/* Credits */}
        <section className="about-section" id="credits" aria-labelledby="credits-title">
          <div className="about-rail">
            <Eyebrow>Credits &amp; technology</Eyebrow>
            <h2 className="detail-h2" id="credits-title">
              Built on generous
              <br />
              <em>open work.</em>
            </h2>
          </div>
          <div className="credits-body">
            <div className="credits-grid">
              {CREDITS.map((c) => (
                <a key={c.href} href={c.href} target="_blank" rel="noopener noreferrer" className="credit-card">
                  <span className="credit-note">{c.note}</span>
                  <span className="credit-label">{c.label}</span>
                  <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
                </a>
              ))}
            </div>
            <ul className="credits-list">
              <li>
                <strong>Exercise illustrations</strong> — adapted from Everkinetic’s exercise dataset and shared under
                CC BY-SA 4.0. Every sprite shows a start and finish position and is stored locally for speed.
              </li>
              <li>
                <strong>Typography</strong> — Instrument Serif, Manrope and DM Mono, self-hosted via Fontsource under
                the SIL Open Font License.
              </li>
              <li>
                <strong>Icons</strong> — Lucide, under the ISC license.
              </li>
              <li>
                <strong>Build</strong> — React 19 and Vite, shipped as a static single-page app. No backend, no
                analytics, no cookies. The only thing stored is your plan, in <code>localStorage</code>.
              </li>
              <li>
                <strong>Editorial</strong> — All guide text was written specifically for this edition and checked
                against the references below. Exercise descriptions are coaching cues, not a substitute for form
                coaching from a qualified professional.
              </li>
            </ul>
          </div>
        </section>

        {/* Sources */}
        <section className="about-section about-sources" id="sources" aria-labelledby="sources-title">
          <div className="sources-head">
            <Eyebrow>Checked references</Eyebrow>
            <h2 className="detail-h2" id="sources-title">
              {allSources.length} sources.
              <br />
              <em>All verified.</em>
            </h2>
            <p className="sources-sub">
              Every guide links directly to the references it was written against. Sources are NHS pages, the Chartered
              Society of Physiotherapy exercise libraries, the National Eye Institute and the World Health Organization.
              Links were checked at launch; external pages can change over time.
            </p>
          </div>
          <ol className="about-source-grid">
            {allSources.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  <span className="asg-label">{s.label}</span>
                  <span className="asg-host">
                    {s.host}
                    <ArrowUpRight size={14} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                </a>
              </li>
            ))}
          </ol>
          <div className="about-counts">
            <span>
              <strong>{MUSCLES.length}</strong> muscles
            </span>
            <span>
              <strong>{EXERCISES.length}</strong> exercises
            </span>
            <span>
              <strong>{ORGANS.length}</strong> organs
            </span>
            <span>
              <strong>{PAINS.length}</strong> pain guides
            </span>
          </div>
        </section>
      </div>
    </div>
  )
}
