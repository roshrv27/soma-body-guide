import { Link, useParams } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, CircleCheck, Info, Sparkles } from 'lucide-react'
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
import { ORGANS, ORGAN_BY_ID, PAIN_BY_ID } from '../lib/content.js'

export default function OrganDetail() {
  const { id } = useParams()
  const organ = ORGAN_BY_ID[id]
  usePageMeta(
    organ ? `${organ.name} — Organ guide` : 'Organ not found',
    organ ? `${organ.tagline} What it does, what wears it down, how to protect it and when to see a doctor.` : undefined,
  )

  if (!organ) return <NotFound />

  const idx = ORGANS.findIndex((o) => o.id === organ.id)
  const prev = idx > 0 ? ORGANS[idx - 1] : null
  const next = idx < ORGANS.length - 1 ? ORGANS[idx + 1] : null
  const relatedPains = organ.relatedPains.map((p) => PAIN_BY_ID[p]).filter(Boolean)

  return (
    <article className="detail detail-organ">
      <div className="container">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Organs', to: '/organs' },
            { label: organ.name },
          ]}
        />

        <header className="detail-hero detail-hero-organ">
          <div className="detail-hero-main">
            <Eyebrow>
              Organ · {String(idx + 1).padStart(2, '0')} / {ORGANS.length} · {organ.system}
            </Eyebrow>
            <h1 className="detail-title">{organ.name}</h1>
            <p className="detail-tagline">{organ.tagline}</p>
            <div className="detail-actions">
              <SaveButton type="organ" id={organ.id} />
              <a href="#redflags" className="btn btn-ghost btn-sm">
                Jump to red flags <ArrowRight size={15} strokeWidth={2} />
              </a>
            </div>
          </div>
          <aside className="organ-fact">
            <span className="organ-fact-icon" aria-hidden="true">
              <Info size={18} strokeWidth={1.9} />
            </span>
            <div>
              <span className="eyebrow">Good to know</span>
              <p>{organ.fact}</p>
            </div>
          </aside>
        </header>

        {/* Function */}
        <section className="detail-section about-grid" id="about" aria-labelledby="organ-about-title">
          <div className="about-rail">
            <Eyebrow>Core function</Eyebrow>
            <h2 className="detail-h2" id="organ-about-title">
              What it
              <br />
              <em>actually does.</em>
            </h2>
          </div>
          <div className="about-body">
            <p className="about-lead">{organ.func}</p>
          </div>
        </section>

        {/* Harms */}
        <section className="detail-section" id="harms" aria-labelledby="harms-title">
          <SectionHead
            kicker="The everyday damage"
            title={<span id="harms-title">What wears it down</span>}
            intro="Not rare diseases or freak accidents — the ordinary, repeated habits that quietly add up."
          />
          <div className="harms-grid">
            {organ.harms.map(([title, detail], i) => (
              <article className="harm-card" key={title}>
                <span className="harm-num">{String(i + 1).padStart(2, '0')}</span>
                <div className="harm-body">
                  <h3 className="harm-title">{title}</h3>
                  <p className="harm-text">{detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Protect */}
        <section className="detail-section" id="protect" aria-labelledby="protect-title">
          <SectionHead
            kicker="The reversal plan"
            title={<span id="protect-title">How to protect it</span>}
            intro="Four levers that move the needle. Pick the one that is easiest to start this week — consistency beats intensity."
          />
          <div className="protect-layout">
            <ul className="protect-list">
              {organ.protect.map(([title, detail]) => (
                <li key={title}>
                  <span className="protect-check" aria-hidden="true">
                    <CircleCheck size={22} strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{detail}</p>
                  </div>
                </li>
              ))}
            </ul>
            <aside className="today-card">
              <span className="today-icon" aria-hidden="true">
                <Sparkles size={20} strokeWidth={1.8} />
              </span>
              <Eyebrow light>Do this today</Eyebrow>
              <p className="today-text">{organ.today}</p>
              <p className="today-foot">One small action, today. That is how prevention actually starts.</p>
            </aside>
          </div>
        </section>

        {/* Red flags */}
        <div className="detail-section" id="redflags">
          <RedFlagTiers red={organ.red} heading={`${organ.name}: when to get help`} />
        </div>

        {/* Related pain guides */}
        {relatedPains.length > 0 && (
          <section className="detail-section" id="related" aria-labelledby="organ-related-title">
            <SectionHead
              kicker="Related guides"
              title={<span id="organ-related-title">Where trouble can show up</span>}
            />
            <div className={`related-pains-grid is-${Math.min(relatedPains.length, 5)}`}>
              {relatedPains.map((p) => (
                <Link key={p.id} to={`/pain/${p.id}`} className={`related-pain-link ${p.hot ? 'is-hot' : ''}`}>
                  <span className="rpl-kind">Pain guide</span>
                  <span className="rpl-title">{p.short}</span>
                  <span className="rpl-tag">{p.tagline}</span>
                  <span className="rpl-more">
                    Open guide <ArrowUpRight size={16} strokeWidth={2} />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        <SourceList keys={organ.sources} />

        <PrevNext
          prev={prev ? { to: `/organ/${prev.id}`, kicker: 'Organ guide', title: prev.name } : null}
          next={next ? { to: `/organ/${next.id}`, kicker: 'Organ guide', title: next.name } : null}
        />
      </div>
    </article>
  )
}
