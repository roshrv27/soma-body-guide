import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, Bookmark, Menu, Search, X } from 'lucide-react'
import SearchModal from './SearchModal.jsx'
import { usePlan } from '../context/PlanContext.jsx'

const NAV = [
  { to: '/#atlas', label: 'Atlas', hash: true },
  { to: '/muscles', label: 'Muscles', match: '/muscle' },
  { to: '/organs', label: 'Organs', match: '/organ' },
  { to: '/pains', label: 'Pains', match: '/pain' },
  { to: '/exercises', label: 'Exercises', match: '/exercise' },
]

const MOBILE_NAV = [
  { to: '/#atlas', label: 'Atlas', sub: 'The interactive body map' },
  { to: '/muscles', label: 'Muscles', sub: '18 guides · form, stretch, training' },
  { to: '/organs', label: 'Organs', sub: '23 guides · function, habits, protection' },
  { to: '/pains', label: 'Pain guides', sub: '15 guides · causes, relief, red flags' },
  { to: '/exercises', label: 'Exercises', sub: '89 illustrated moves · home, dumbbells, gym' },
  { to: '/plan', label: 'My plan', sub: 'Saved guides and your starter week' },
  { to: '/library', label: 'Library index', sub: 'Every guide and exercise in one place' },
  { to: '/about', label: 'About & sources', sub: 'How SOMA is written and checked' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const location = useLocation()
  const { count } = usePlan()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname, location.hash, location.key])

  useEffect(() => {
    if (!menuOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setMenuOpen(false)
        setSearchOpen((v) => !v)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const path = location.pathname

  return (
    <>
      <div className="announce">
        <div className="container announce-inner">
          <span className="announce-dot" aria-hidden="true" />
          <span>
            Open by default — <strong>no sign-up, no paywall, no follow-to-unlock.</strong> 56 guides &amp; 89 exercises,
            free for everyone.
          </span>
        </div>
      </div>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}>
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label="SOMA — home">
            <span className="brand-word">SOMA</span>
            <span className="brand-dot" aria-hidden="true" />
          </Link>

          <nav className="nav-desktop" aria-label="Primary">
            {NAV.map((item) =>
              item.hash ? (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`nav-link ${path === '/' ? 'is-active' : ''}`}
                >
                  {item.label}
                </Link>
              ) : (
                <NavLink
                  key={item.label}
                  to={item.to}
                  className={`nav-link ${path.startsWith(item.match) ? 'is-active' : ''}`}
                >
                  {item.label}
                </NavLink>
              ),
            )}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="search-trigger"
              onClick={() => setSearchOpen(true)}
              aria-label="Search guides and exercises"
            >
              <Search size={16} strokeWidth={2} aria-hidden="true" />
              <span className="search-trigger-text">Search</span>
              <kbd>⌘K</kbd>
            </button>
            <Link to="/plan" className={`plan-btn ${path.startsWith('/plan') ? 'is-active' : ''}`}>
              <Bookmark size={16} strokeWidth={1.9} aria-hidden="true" />
              <span className="plan-btn-text">My plan</span>
              {count > 0 && <span className="plan-count">{count}</span>}
            </Link>
            <button
              type="button"
              className="menu-toggle"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? <X size={22} strokeWidth={1.9} /> : <Menu size={22} strokeWidth={1.9} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="mobile-menu" id="mobile-menu">
            <nav className="container mobile-nav" aria-label="Mobile">
              {MOBILE_NAV.map((item, i) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`mobile-link ${item.to === '/plan' && path.startsWith('/plan') ? 'is-active' : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="mobile-link-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="mobile-link-main">
                    <span className="mobile-link-label">
                      {item.label}
                      {item.to === '/plan' && count > 0 && <span className="plan-count">{count}</span>}
                    </span>
                    <span className="mobile-link-sub">{item.sub}</span>
                  </span>
                  <ArrowUpRight size={22} strokeWidth={1.6} aria-hidden="true" />
                </Link>
              ))}
            </nav>
            <div className="container mobile-menu-foot">
              <button
                type="button"
                className="btn btn-forest mobile-search-btn"
                onClick={() => {
                  setMenuOpen(false)
                  setSearchOpen(true)
                }}
              >
                <Search size={17} strokeWidth={2} aria-hidden="true" /> Search all 145 guides &amp; exercises
              </button>
              <p>Open access · no account · your plan is saved on this device only.</p>
            </div>
          </div>
        )}
        <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      </header>
    </>
  )
}
