import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  BookmarkCheck,
  CalendarClock,
  Siren,
} from 'lucide-react'
import { SOURCES } from '../data/sources.js'
import { EQUIPMENT } from '../lib/content.js'
import { usePlan } from '../context/PlanContext.jsx'

export function Eyebrow({ children, light = false, className = '' }) {
  return <span className={`eyebrow ${light ? 'on-dark' : ''} ${className}`}>{children}</span>
}

export function EquipBadge({ equip }) {
  const info = EQUIPMENT[equip]
  if (!info) return null
  return <span className={`equip equip-${equip}`}>{info.label}</span>
}

export function SaveButton({ type, id, compact = false, className = '' }) {
  const { has, toggle } = usePlan()
  const saved = has(type, id)
  return (
    <button
      type="button"
      className={`save-btn ${saved ? 'is-saved' : ''} ${compact ? 'is-compact' : ''} ${className}`}
      aria-pressed={saved}
      title={saved ? 'Remove from my plan' : 'Save to my plan'}
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggle(type, id)
      }}
    >
      {saved ? <BookmarkCheck size={16} strokeWidth={1.9} /> : <Bookmark size={16} strokeWidth={1.9} />}
      {compact ? <span className="sr-only">{saved ? 'Remove from my plan' : 'Save to my plan'}</span> : <span>{saved ? 'Saved to plan' : 'Save to plan'}</span>}
    </button>
  )
}

export function Breadcrumbs({ items }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      {items.map((item, i) => (
        <span className="crumb" key={`${item.label}-${i}`}>
          {i > 0 && <span className="crumb-sep">/</span>}
          {item.to ? (
            <Link to={item.to}>{item.label}</Link>
          ) : (
            <span aria-current="page">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  )
}

export function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShown(true)
            io.disconnect()
          }
        })
      },
      { threshold: 0.06, rootMargin: '0px 0px -5% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? 'is-in' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}

export function SectionHead({ kicker, title, intro, action, light = false, center = false, className = '' }) {
  return (
    <div className={`section-head ${center ? 'is-center' : ''} ${light ? 'on-dark' : ''} ${className}`}>
      <div className="section-head-main">
        {kicker && <Eyebrow light={light}>{kicker}</Eyebrow>}
        <h2 className="section-title">{title}</h2>
        {intro && <p className="section-intro">{intro}</p>}
      </div>
      {action && <div className="section-head-action">{action}</div>}
    </div>
  )
}

export function TextLink({ to, children, light = false, className = '' }) {
  return (
    <Link to={to} className={`text-link ${light ? 'on-dark' : ''} ${className}`}>
      <span>{children}</span>
      <ArrowUpRight size={17} strokeWidth={1.9} aria-hidden="true" />
    </Link>
  )
}

const TIERS = [
  {
    key: 'emergency',
    label: 'Emergency',
    hint: 'Call emergency services now',
    Icon: Siren,
  },
  {
    key: 'urgent',
    label: 'Urgent',
    hint: 'Get medical help the same day',
    Icon: AlertTriangle,
  },
  {
    key: 'book',
    label: 'Book a clinician',
    hint: 'Arrange an appointment soon',
    Icon: CalendarClock,
  },
]

export function RedFlagTiers({ red, heading = 'Red flags — when to get help', id }) {
  if (!red) return null
  return (
    <section className="redflags" id={id} aria-labelledby={id ? `${id}-title` : undefined}>
      <div className="redflags-head">
        <Eyebrow>Safety first</Eyebrow>
        <h2 className="redflags-title" id={id ? `${id}-title` : undefined}>
          {heading}
        </h2>
      </div>
      <div className="redflags-grid">
        {TIERS.map(({ key, label, hint, Icon }) => (
          <article className={`rf-card rf-${key}`} key={key}>
            <div className="rf-top">
              <span className="rf-icon" aria-hidden="true">
                <Icon size={19} strokeWidth={1.8} />
              </span>
              <div>
                <h3 className="rf-label">{label}</h3>
                <p className="rf-hint">{hint}</p>
              </div>
            </div>
            <p className="rf-text">{red[key]}</p>
          </article>
        ))}
      </div>
      <p className="rf-note">
        Emergency numbers: <strong>999</strong> or <strong>112</strong> in the UK · <strong>911</strong> in the US and
        Canada · <strong>112</strong> across the EU. If you are worried and unsure how serious something is, seek
        advice — you are not wasting anyone’s time.
      </p>
    </section>
  )
}

function hostOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return ''
  }
}

export function SourceList({ keys, title = 'Sources & further reading' }) {
  const list = keys.map((k) => SOURCES[k]).filter(Boolean)
  if (!list.length) return null
  return (
    <section className="sources" aria-label={title}>
      <div className="sources-head">
        <Eyebrow>Checked references</Eyebrow>
        <h2 className="sources-title">{title}</h2>
        <p className="sources-sub">
          Every link opens in a new tab. These are the clinical and physiotherapy references this guide was written
          against — not affiliate links, not ads.
        </p>
      </div>
      <ul className="sources-list">
        {list.map(([label, href]) => (
          <li key={href}>
            <a href={href} target="_blank" rel="noopener noreferrer">
              <span className="source-label">{label}</span>
              <span className="source-host">
                {hostOf(href)}
                <ArrowUpRight size={14} strokeWidth={1.9} aria-hidden="true" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function PrevNext({ prev, next }) {
  return (
    <nav className="prevnext" aria-label="More guides">
      {prev ? (
        <Link to={prev.to} className="pn-card pn-prev">
          <span className="pn-dir">
            <ArrowLeft size={15} strokeWidth={1.9} aria-hidden="true" /> Previous
          </span>
          <span className="pn-kicker">{prev.kicker}</span>
          <span className="pn-title">{prev.title}</span>
        </Link>
      ) : (
        <span className="pn-spacer" aria-hidden="true" />
      )}
      {next ? (
        <Link to={next.to} className="pn-card pn-next">
          <span className="pn-dir">
            Next <ArrowRight size={15} strokeWidth={1.9} aria-hidden="true" />
          </span>
          <span className="pn-kicker">{next.kicker}</span>
          <span className="pn-title">{next.title}</span>
        </Link>
      ) : (
        <span className="pn-spacer" aria-hidden="true" />
      )}
    </nav>
  )
}

export function Callout({ tone = 'lime', eyebrow, title, children }) {
  return (
    <aside className={`callout callout-${tone}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      {title && <h3 className="callout-title">{title}</h3>}
      <div className="callout-body">{children}</div>
    </aside>
  )
}
