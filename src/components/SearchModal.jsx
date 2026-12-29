import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, CornerDownLeft, Search, X } from 'lucide-react'
import { EXERCISES, KIND, MUSCLES, ORGANS, PAINS, searchAll } from '../lib/content.js'

const SUGGESTIONS = ['back pain', 'knee', 'liver', 'rotator cuff', 'glute bridge', 'sleep']
const QUICK = [
  { label: 'Muscles', sub: '18 guides', to: '/muscles' },
  { label: 'Organs', sub: '23 guides', to: '/organs' },
  { label: 'Pain guides', sub: '15 guides', to: '/pains' },
  { label: 'Exercises', sub: '89 moves', to: '/exercises' },
]

export default function SearchModal({ open, onClose }) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef(null)
  const navigate = useNavigate()

  const results = useMemo(() => searchAll(query, 24), [query])
  const trimmed = query.trim()

  useEffect(() => {
    if (!open) {
      setQuery('')
      return
    }
    const t = setTimeout(() => inputRef.current?.focus(), 40)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      clearTimeout(t)
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  useEffect(() => {
    setActive(0)
  }, [query, open])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  useEffect(() => {
    if (!open || !results.length) return
    document.getElementById(`search-opt-${active}`)?.scrollIntoView({ block: 'nearest' })
  }, [active, open, results.length])

  if (!open) return null

  const go = (to) => {
    onClose()
    navigate(to)
  }

  const onInputKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((a) => (results.length ? (a + 1) % results.length : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((a) => (results.length ? (a - 1 + results.length) % results.length : 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (results[active]) go(results[active].to)
    }
  }

  const total = MUSCLES.length + ORGANS.length + PAINS.length + EXERCISES.length

  return (
    <div
      className="search-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="search-dialog" role="dialog" aria-modal="true" aria-label="Search SOMA">
        <div className="search-bar">
          <Search size={19} strokeWidth={2} className="search-bar-icon" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onInputKeyDown}
            placeholder={`Search ${total} guides and exercises…`}
            aria-label="Search guides and exercises"
            role="combobox"
            aria-expanded="true"
            aria-controls="search-results"
            aria-autocomplete="list"
            aria-activedescendant={results[active] ? `search-opt-${active}` : undefined}
            autoComplete="off"
            spellCheck="false"
          />
          <button type="button" className="search-close" onClick={onClose} aria-label="Close search">
            <X size={18} strokeWidth={2} />
          </button>
        </div>

        <div className="search-body">
          {!trimmed && (
            <>
              <div className="search-section">
                <span className="search-label">Try searching for</span>
                <div className="search-chips">
                  {SUGGESTIONS.map((s) => (
                    <button key={s} type="button" className="search-chip" onClick={() => setQuery(s)}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div className="search-section">
                <span className="search-label">Or jump straight in</span>
                <div className="search-quick">
                  {QUICK.map((q) => (
                    <button key={q.to} type="button" className="search-quick-card" onClick={() => go(q.to)}>
                      <span className="sqc-label">{q.label}</span>
                      <span className="sqc-sub">{q.sub}</span>
                      <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>
              <p className="search-tip">
                <CornerDownLeft size={14} strokeWidth={2} aria-hidden="true" /> Press <kbd>↵</kbd> to open the top result.
                Works for symptoms, body parts, equipment and exercise names.
              </p>
            </>
          )}

          {trimmed && (
            <>
              <div className="search-count" aria-live="polite">
                {results.length ? (
                  <>
                    {results.length === 24 ? 'Top 24' : results.length} result{results.length === 1 ? '' : 's'} for{' '}
                    <strong>“{trimmed}”</strong>
                  </>
                ) : (
                  <>
                    No matches for <strong>“{trimmed}”</strong>
                  </>
                )}
              </div>
              {results.length > 0 ? (
                <ul className="search-results" id="search-results" role="listbox" aria-label="Search results">
                  {results.map((r, i) => (
                    <li
                      key={`${r.type}-${r.id}`}
                      id={`search-opt-${i}`}
                      role="option"
                      aria-selected={i === active}
                    >
                      <button
                        type="button"
                        className={`sr-row ${i === active ? 'is-active' : ''}`}
                        onMouseEnter={() => setActive(i)}
                        onClick={() => go(r.to)}
                        tabIndex={-1}
                      >
                        <span className={`sr-kind kind-${r.type}`}>{KIND[r.type].label}</span>
                        <span className="sr-main">
                          <span className="sr-title">{r.title}</span>
                          <span className="sr-sub">{r.sub}</span>
                        </span>
                        <ArrowRight size={16} strokeWidth={2} className="sr-arrow" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="search-empty">
                  <p>Nothing matched that exact phrase. Try a simpler term, or browse:</p>
                  <div className="search-chips">
                    {SUGGESTIONS.map((s) => (
                      <button key={s} type="button" className="search-chip" onClick={() => setQuery(s)}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        <div className="search-foot">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> navigate
          </span>
          <span>
            <kbd>↵</kbd> open
          </span>
          <span>
            <kbd>esc</kbd> close
          </span>
        </div>
      </div>
    </div>
  )
}
