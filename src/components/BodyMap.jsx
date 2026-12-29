import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check, ShieldCheck, Siren } from 'lucide-react'
import { EXERCISES, MUSCLE_BY_ID, ORGAN_BY_ID, PAIN_BY_ID } from '../lib/content.js'
import { SaveButton } from './ui.jsx'

// ── Coordinates ───────────────────────────────────────────────────────────
// The figure is drawn in a 400 × 720 viewBox. Every guide has one anchor point.
const HOTSPOTS = {
  muscle: {
    neck: { x: 200, y: 132, view: 'front' },
    traps: { x: 200, y: 167, view: 'back' },
    shoulders: { x: 152, y: 190, view: 'front' },
    chest: { x: 200, y: 224, view: 'front' },
    biceps: { x: 278, y: 248, view: 'front' },
    triceps: { x: 278, y: 248, view: 'back' },
    forearms: { x: 296, y: 322, view: 'front' },
    abs: { x: 200, y: 290, view: 'front' },
    obliques: { x: 168, y: 302, view: 'front' },
    lats: { x: 243, y: 243, view: 'back' },
    lowback: { x: 200, y: 320, view: 'back' },
    glutes: { x: 181, y: 369, view: 'back' },
    hipflex: { x: 172, y: 345, view: 'front' },
    quads: { x: 174, y: 452, view: 'front' },
    hams: { x: 178, y: 454, view: 'back' },
    adductors: { x: 191, y: 416, view: 'front' },
    calves: { x: 224, y: 562, view: 'back' },
    shins: { x: 180, y: 560, view: 'front' },
  },
  organ: {
    brain: { x: 200, y: 58, view: 'front' },
    eyes: { x: 214, y: 82, view: 'front' },
    teeth: { x: 199, y: 105, view: 'front' },
    tonsils: { x: 183, y: 128, view: 'front' },
    thyroid: { x: 211, y: 149, view: 'front' },
    gullet: { x: 199, y: 176, view: 'front' },
    arteries: { x: 279, y: 262, view: 'front' },
    lungs: { x: 171, y: 216, view: 'front' },
    heart: { x: 218, y: 231, view: 'front' },
    diaphragm: { x: 200, y: 252, view: 'front' },
    liver: { x: 182, y: 272, view: 'front' },
    stomach: { x: 222, y: 273, view: 'front' },
    gallbladder: { x: 169, y: 295, view: 'front' },
    pancreas: { x: 204, y: 293, view: 'front' },
    spleen: { x: 238, y: 289, view: 'front' },
    adrenals: { x: 225, y: 313, view: 'front' },
    kidneys: { x: 172, y: 323, view: 'front' },
    smallbowel: { x: 198, y: 337, view: 'front' },
    largebowel: { x: 213, y: 360, view: 'front' },
    appendix: { x: 168, y: 360, view: 'front' },
    bladder: { x: 191, y: 383, view: 'front' },
    nerves: { x: 170, y: 470, view: 'front' },
    bones: { x: 229, y: 482, view: 'front' },
  },
  pain: {
    back: { x: 200, y: 322, view: 'back' },
    neck: { x: 200, y: 138, view: 'front' },
    head: { x: 200, y: 70, view: 'front' },
    jaw: { x: 176, y: 102, view: 'front' },
    shoulder: { x: 250, y: 188, view: 'front' },
    chest: { x: 214, y: 228, view: 'front' },
    upback: { x: 200, y: 226, view: 'back' },
    belly: { x: 204, y: 314, view: 'front' },
    elbow: { x: 287, y: 272, view: 'front' },
    wrist: { x: 300, y: 356, view: 'front' },
    hip: { x: 168, y: 356, view: 'front' },
    thigh: { x: 182, y: 440, view: 'front' },
    knee: { x: 223, y: 512, view: 'front' },
    calf: { x: 223, y: 566, view: 'front' },
    foot: { x: 224, y: 674, view: 'front' },
  },
}

const MODES = [
  { key: 'muscle', label: 'Muscles', count: 18 },
  { key: 'organ', label: 'Organs', count: 23 },
  { key: 'pain', label: 'Pains', count: 15 },
]

const INSIDE = {
  muscle: ['What it does & why it matters', 'Training recipe, stretch & form fixes', 'Every exercise that trains it'],
  organ: ['Core function in plain language', 'The everyday habits that wear it down', 'A protection plan & warning signs'],
  pain: ['What it usually is', 'What to do today + gentle moves', 'Red flags, sorted into three tiers'],
}

const LISTS = {
  muscle: Object.keys(MUSCLE_BY_ID),
  organ: Object.keys(ORGAN_BY_ID),
  pain: Object.keys(PAIN_BY_ID),
}

const EX_COUNTS = Object.fromEntries(
  Object.keys(MUSCLE_BY_ID).map((m) => [m, EXERCISES.filter((e) => e.muscles.includes(m)).length]),
)

function infoFor(mode, id) {
  const hs = HOTSPOTS[mode]?.[id]
  if (!hs) return null
  if (mode === 'muscle') {
    const m = MUSCLE_BY_ID[id]
    return {
      ...hs,
      id,
      kind: 'Muscle',
      title: m.name,
      sub: m.latin,
      tagline: m.tagline,
      to: `/muscle/${id}`,
      meta: `${EX_COUNTS[id]} exercises · ${m.region}`,
    }
  }
  if (mode === 'organ') {
    const o = ORGAN_BY_ID[id]
    return {
      ...hs,
      id,
      kind: 'Organ',
      title: o.name,
      sub: o.system,
      tagline: o.tagline,
      to: `/organ/${id}`,
      meta: `${o.protect.length} ways to protect it · ${o.relatedPains.length} related guides`,
    }
  }
  const p = PAIN_BY_ID[id]
  return {
    ...hs,
    id,
    kind: 'Pain guide',
    title: p.short,
    sub: p.name,
    tagline: p.tagline,
    to: `/pain/${id}`,
    hot: !!p.hot,
    meta: p.hot
      ? 'Read the emergency guidance first'
      : p.moves.length
        ? `${p.today.length} steps today · ${p.moves.length} gentle moves`
        : `${p.today.length} steps today`,
  }
}

// ── Figure geometry ───────────────────────────────────────────────────────
// One half of the silhouette, from the crown down the right-hand edge to the
// crotch. The left half is a mirrored <use>, so the figure is perfectly symmetric.
const HALF_BODY =
  'M200 26 C224 26 240 46 240 74 C240 94 230 110 217 119 C216 128 217 138 221 146 ' +
  'C238 150 256 156 268 166 C281 175 289 196 291 222 C293 240 297 256 298 270 ' +
  'C300 296 304 326 309 352 C314 372 321 388 319 400 C318 409 309 410 305 401 ' +
  'C301 392 296 378 292 362 C286 338 280 306 272 278 C267 262 260 240 250 214 ' +
  'C253 240 255 262 251 284 C247 302 241 318 242 334 C243 350 252 362 253 384 ' +
  'C254 406 249 436 243 468 C239 488 236 500 238 512 C243 530 248 548 245 566 ' +
  'C241 590 234 612 231 634 C230 648 234 658 239 674 C241 683 236 689 224 689 ' +
  'C215 689 209 684 210 676 C214 668 219 660 219 648 C219 622 220 590 215 566 ' +
  'C212 546 213 526 214 512 C214 486 211 452 210 424 C209 408 205 394 200 390'

const FRONT_RIGHT = [
  'M200 178 C214 172 236 170 256 178',
  'M202 238 C216 250 238 248 250 232',
  'M214 262 C216 284 216 302 212 322',
  'M204 276 L222 276',
  'M204 296 L222 296',
  'M224 336 C220 346 212 352 203 355',
  'M234 404 C241 432 239 462 233 490',
  'M229 542 C231 566 229 600 226 628',
]
const BACK_RIGHT = [
  'M204 160 C222 166 242 172 262 178',
  'M218 200 C240 198 252 216 246 240 C238 250 222 242 218 226',
  'M250 246 C246 270 242 292 232 310',
  'M203 356 C226 352 248 364 248 384 C246 396 222 396 201 386',
  'M228 416 C232 444 230 474 226 496',
  'M226 532 C234 552 232 592 227 624',
  'M270 230 C278 246 282 262 284 276',
]
function Hotspot({ info, selected, hovered, onSelect, onHover, accentIndex }) {
  const cls = [
    'hotspot',
    selected ? 'is-selected' : '',
    hovered ? 'is-hover' : '',
    info.hot ? 'is-hot' : '',
  ]
    .filter(Boolean)
    .join(' ')
  return (
    <g
      className={cls}
      transform={`translate(${info.x} ${info.y})`}
      role="button"
      tabIndex={0}
      aria-label={`${info.title} — ${info.sub}`}
      aria-pressed={selected}
      onClick={() => onSelect(info.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect(info.id)
        }
      }}
      onMouseEnter={() => onHover(info.id)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(info.id)}
      onBlur={() => onHover(null)}
    >
      <title>{`${info.title} — ${info.sub}`}</title>
      <circle className="hs-halo" r="24" />
      <circle className="hs-ring" r="12.5" />
      <circle className="hs-dot" r="5.5" />
      <circle className="hs-hit" r="15.5" />
      {info.hot && <circle className="hs-pulse" r="9" />}
      {selected && (
        <text className="hs-num" y="-17" textAnchor="middle" aria-hidden="true">
          {String(accentIndex).padStart(2, '0')}
        </text>
      )}
    </g>
  )
}

export default function BodyMap() {
  const [mode, setMode] = useState('pain')
  const [view, setView] = useState('back')
  const [selectedId, setSelectedId] = useState('back')
  const [hoveredId, setHoveredId] = useState(null)

  const list = LISTS[mode]
  const selected = infoFor(mode, selectedId)
  const hovered = hoveredId && hoveredId !== selectedId ? infoFor(mode, hoveredId) : null
  const labelInfo = hovered || selected

  const visible = useMemo(
    () => list.filter((id) => (mode === 'organ' ? true : HOTSPOTS[mode][id].view === view)),
    [mode, view, list],
  )

  const others = useMemo(() => {
    const idx = list.indexOf(selectedId)
    return [1, 2, 3].map((n) => list[(idx + n) % list.length]).filter((id) => id !== selectedId)
  }, [list, selectedId])

  const changeMode = (next) => {
    if (next === mode) return
    const nextView = next === 'organ' ? 'front' : view
    const nextList = LISTS[next]
    const keep = HOTSPOTS[next][selectedId] && HOTSPOTS[next][selectedId].view === nextView
    const pick = keep ? selectedId : nextList.find((id) => HOTSPOTS[next][id].view === nextView) || nextList[0]
    setMode(next)
    setView(nextView)
    setSelectedId(pick)
    setHoveredId(null)
  }

  const select = (id) => {
    const info = infoFor(mode, id)
    if (!info) return
    if (mode !== 'organ' && info.view !== view) setView(info.view)
    setSelectedId(id)
    setHoveredId(null)
  }

  const changeView = (next) => {
    if (mode === 'organ' || next === view) return
    setView(next)
    setHoveredId(null)
    const cur = infoFor(mode, selectedId)
    if (!cur || cur.view !== next) {
      const pick = list.find((id) => HOTSPOTS[mode][id].view === next)
      if (pick) setSelectedId(pick)
    }
  }

  const indexOfSelected = list.indexOf(selectedId) + 1
  const labelSide = labelInfo && labelInfo.x > 205 ? 'left' : 'right'
  const frontActive = mode === 'organ' || view === 'front'

  return (
    <section className="atlas" id="atlas" aria-labelledby="atlas-title" data-mode={mode}>
      <div className="container">
        <div className="atlas-head">
          <div>
            <span className="eyebrow on-dark">The interactive atlas</span>
            <h2 className="atlas-title" id="atlas-title">
              Point to what hurts.
              <br />
              <em>Or what you want to train.</em>
            </h2>
          </div>
          <p className="atlas-lede">
            One figure, three layers. Tap a point to preview the guide, then open it for full steps, form fixes and
            the red flags that matter. Every dot is a real, complete guide — nothing locked.
          </p>
        </div>

        <div className="atlas-grid">
          <div className="atlas-stage">
            <div className="stage-bar">
              <div className="seg seg-modes" role="tablist" aria-label="Atlas layer">
                {MODES.map((m) => (
                  <button
                    key={m.key}
                    type="button"
                    role="tab"
                    aria-selected={mode === m.key}
                    className={`seg-btn ${mode === m.key ? 'is-active' : ''}`}
                    onClick={() => changeMode(m.key)}
                  >
                    {m.label} <span className="seg-count">{m.count}</span>
                  </button>
                ))}
              </div>
              {mode === 'organ' ? (
                <span className="view-note">Anterior view</span>
              ) : (
                <div className="seg seg-view" role="group" aria-label="Figure side">
                  <button
                    type="button"
                    className={`seg-btn seg-btn-sm ${frontActive ? 'is-active' : ''}`}
                    aria-pressed={frontActive}
                    onClick={() => changeView('front')}
                  >
                    Front
                  </button>
                  <button
                    type="button"
                    className={`seg-btn seg-btn-sm ${!frontActive ? 'is-active' : ''}`}
                    aria-pressed={!frontActive}
                    onClick={() => changeView('back')}
                  >
                    Back
                  </button>
                </div>
              )}
            </div>

            <div className="stage-canvas">
              <span className="stage-corner tl" aria-hidden="true" />
              <span className="stage-corner tr" aria-hidden="true" />
              <span className="stage-corner bl" aria-hidden="true" />
              <span className="stage-corner br" aria-hidden="true" />
              <span className="stage-plate" aria-hidden="true">
                Plate 01 · {mode === 'muscle' ? 'Myology' : mode === 'organ' ? 'Splanchnology' : 'Pain map'} ·{' '}
                {frontActive ? 'Anterior' : 'Posterior'}
              </span>

              <div className="map-wrap">
                <svg
                  className="body-svg"
                  viewBox="0 0 400 720"
                  role="group"
                  aria-label={`Interactive ${mode} map. ${visible.length} guides on this side.`}
                >
                  <defs>
                    <linearGradient id="bodyFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2A5245" />
                      <stop offset="55%" stopColor="#1D4035" />
                      <stop offset="100%" stopColor="#122C24" />
                    </linearGradient>
                    <radialGradient id="stageGlow" cx="50%" cy="42%" r="58%">
                      <stop offset="0%" stopColor="#E4F78A" stopOpacity="0.16" />
                      <stop offset="60%" stopColor="#E4F78A" stopOpacity="0.04" />
                      <stop offset="100%" stopColor="#E4F78A" stopOpacity="0" />
                    </radialGradient>
                    <path id="halfBody" d={HALF_BODY} />
                    <g id="frontRight">
                      {FRONT_RIGHT.map((d) => (
                        <path
                          key={d}
                          d={d}
                          fill="none"
                          stroke="rgba(244,239,228,0.24)"
                          strokeWidth="1.25"
                          strokeLinecap="round"
                          vectorEffect="non-scaling-stroke"
                        />
                      ))}
                    </g>
                    <g id="backRight">
                      {BACK_RIGHT.map((d) => (
                        <path
                          key={d}
                          d={d}
                          fill="none"
                          stroke="rgba(244,239,228,0.24)"
                          strokeWidth="1.25"
                          strokeLinecap="round"
                          vectorEffect="non-scaling-stroke"
                        />
                      ))}
                    </g>
                  </defs>

                  {/* stage light + grid */}
                  <circle cx="200" cy="320" r="300" fill="url(#stageGlow)" />
                  <g className="stage-grid">
                    {[100, 180, 260, 340, 420, 500, 580, 660].map((y) => (
                      <line key={y} x1="20" x2="380" y1={y} y2={y} />
                    ))}
                    <line x1="200" x2="200" y1="12" y2="708" className="stage-centerline" />
                  </g>
                  <ellipse cx="200" cy="692" rx="82" ry="7" fill="#07120E" opacity="0.55" />

                  {/* crosshair through the selected point */}
                  {selected && (
                    <g className="crosshair" aria-hidden="true">
                      <line x1="0" x2={selected.x - 18} y1={selected.y} y2={selected.y} />
                      <line x1={selected.x + 18} x2="400" y1={selected.y} y2={selected.y} />
                      <line x1={selected.x} x2={selected.x} y1="0" y2={selected.y - 18} />
                      <line x1={selected.x} x2={selected.x} y1={selected.y + 18} y2="720" />
                      <text x="10" y={Math.max(selected.y - 8, 14)} className="crosshair-text">
                        {String(selected.y).padStart(3, '0')}
                      </text>
                      <text x={Math.min(selected.x + 8, 372)} y="712" className="crosshair-text">
                        {String(selected.x).padStart(3, '0')}
                      </text>
                    </g>
                  )}

                  {/* figure */}
                  <g className="figure">
                    <use href="#halfBody" fill="url(#bodyFill)" stroke="rgba(246,241,230,0.38)" strokeWidth="1.3" />
                    <use
                      href="#halfBody"
                      transform="translate(400 0) scale(-1 1)"
                      fill="url(#bodyFill)"
                      stroke="rgba(246,241,230,0.38)"
                      strokeWidth="1.3"
                    />
                    {/* soft inner highlight */}
                    <use
                      href="#halfBody"
                      transform="translate(11 0) scale(0.945 1)"
                      fill="none"
                      stroke="rgba(255,255,255,0.07)"
                      strokeWidth="10"
                    />
                    <use
                      href="#halfBody"
                      transform="translate(411 0) scale(-0.945 1)"
                      fill="none"
                      stroke="rgba(255,255,255,0.07)"
                      strokeWidth="10"
                    />
                    <g className="figure-lines">
                      {frontActive ? (
                        <>
                          <path d="M200 178 L200 256" />
                          <path d="M200 334 L200 370" />
                          <use href="#frontRight" />
                          <use href="#frontRight" transform="translate(400 0) scale(-1 1)" />
                          <circle cx="226" cy="510" r="9" fill="none" stroke="rgba(244,239,228,0.24)" strokeWidth="1.25" />
                          <circle cx="174" cy="510" r="9" fill="none" stroke="rgba(244,239,228,0.24)" strokeWidth="1.25" />
                          <circle cx="200" cy="316" r="1.6" className="fill-dot" />
                        </>
                      ) : (
                        <>
                          <path d="M200 158 L200 354" strokeDasharray="2 6" />
                          <use href="#backRight" />
                          <use href="#backRight" transform="translate(400 0) scale(-1 1)" />
                          <path d="M216 510 C222 514 230 514 236 510" />
                          <path d="M164 510 C170 514 178 514 184 510" />
                        </>
                      )}
                    </g>
                    {/* floor registration mark */}
                    <g className="figure-base">
                      <line x1="150" x2="250" y1="702" y2="702" />
                      <line x1="150" x2="150" y1="697" y2="707" />
                      <line x1="250" x2="250" y1="697" y2="707" />
                    </g>
                  </g>

                  {/* hotspots */}
                  <g className="hotspots">
                    {visible.map((id) => {
                      const info = infoFor(mode, id)
                      return (
                        <Hotspot
                          key={id}
                          info={info}
                          selected={selectedId === id}
                          hovered={hoveredId === id}
                          onSelect={select}
                          onHover={setHoveredId}
                          accentIndex={list.indexOf(id) + 1}
                        />
                      )
                    })}
                  </g>
                </svg>

                {labelInfo && (
                  <div
                    className={`map-label is-${labelSide} ${labelInfo.hot ? 'is-hot' : ''}`}
                    style={{ left: `${(labelInfo.x / 400) * 100}%`, top: `${(labelInfo.y / 720) * 100}%` }}
                    aria-hidden="true"
                  >
                    <span className="map-label-dot" />
                    {labelInfo.title}
                  </div>
                )}
              </div>

              <div className="stage-hint">
                <span className="hint-dot" aria-hidden="true" />
                {mode === 'organ'
                  ? 'All 23 organs are mapped from the front.'
                  : view === 'back'
                    ? 'Showing the back. Lower back and upper-back pain guides live on this side.'
                    : 'Showing the front. Switch to Back for lower-back and upper-back guides.'}
              </div>
            </div>
          </div>

          <aside className="atlas-panel" aria-live="polite">
            {selected && (
              <article className="guide-card" key={`${mode}-${selected.id}`}>
                <div className="guide-card-top">
                  <span className="guide-kind">
                    {selected.kind} <span className="guide-count">· {String(indexOfSelected).padStart(2, '0')} / {list.length}</span>
                  </span>
                  {selected.hot && (
                    <span className="hot-flag">
                      <Siren size={12} strokeWidth={2} /> Emergency possible
                    </span>
                  )}
                </div>
                <h3 className="guide-title">{selected.title}</h3>
                <p className="guide-sub">{selected.sub}</p>
                <p className="guide-tagline">{selected.tagline}</p>
                <p className="guide-meta">{selected.meta}</p>
                <ul className="guide-inside" aria-label="Inside this guide">
                  {INSIDE[mode].map((line) => (
                    <li key={line}>
                      <Check size={13} strokeWidth={2.4} aria-hidden="true" />
                      {line}
                    </li>
                  ))}
                </ul>
                <div className="guide-actions">
                  <Link to={selected.to} className="btn btn-lime">
                    Open the full guide <ArrowRight size={17} strokeWidth={2} />
                  </Link>
                  <SaveButton type={mode} id={selected.id} />
                </div>
              </article>
            )}

            <div className="panel-next">
              <span className="eyebrow on-dark">Also in {MODES.find((m) => m.key === mode).label.toLowerCase()}</span>
              <ul>
                {others.map((id) => {
                  const o = infoFor(mode, id)
                  return (
                    <li key={id}>
                      <button type="button" onClick={() => select(id)}>
                        <span className="panel-next-title">
                          {o.hot && <Siren size={13} strokeWidth={2} aria-label="Emergency possible" />}
                          {o.title}
                        </span>
                        <span className="panel-next-sub">{o.sub}</span>
                        <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>

            <p className="panel-foot">
              <ShieldCheck size={15} strokeWidth={1.8} aria-hidden="true" />
              General education, not a diagnosis. If something feels urgent, trust that instinct and seek care.
            </p>
          </aside>
        </div>

        <div className="atlas-index">
          <div className="atlas-index-head">
            <span className="eyebrow on-dark">
              Jump to any {mode === 'muscle' ? 'muscle' : mode === 'organ' ? 'organ' : 'pain guide'}
            </span>
            <span className="atlas-index-count">{list.length} guides</span>
          </div>
          <div className="index-pills">
            {list.map((id, i) => {
              const info = infoFor(mode, id)
              return (
                <button
                  key={id}
                  type="button"
                  className={`index-pill ${selectedId === id ? 'is-active' : ''} ${info.hot ? 'is-hot' : ''}`}
                  onClick={() => select(id)}
                  aria-pressed={selectedId === id}
                >
                  <span className="pill-num">{String(i + 1).padStart(2, '0')}</span>
                  {info.title}
                  {info.hot && <Siren size={12} strokeWidth={2} aria-hidden="true" />}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
