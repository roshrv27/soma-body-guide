import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

const colExplore = [
  { label: 'Muscles', to: '/muscles', meta: '18' },
  { label: 'Organs', to: '/organs', meta: '23' },
  { label: 'Pain guides', to: '/pains', meta: '15' },
  { label: 'Exercises', to: '/exercises', meta: '89' },
]

const colUse = [
  { label: 'Body atlas', to: '/#atlas' },
  { label: 'My plan', to: '/plan' },
  { label: 'Library index', to: '/library' },
  { label: 'About & sources', to: '/about' },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand-col">
            <Link to="/" className="brand brand-light" aria-label="SOMA — home">
              <span className="brand-word">SOMA</span>
              <span className="brand-dot" aria-hidden="true" />
            </Link>
            <p className="footer-tagline">
              Know your body.
              <br />
              <em>Use it well.</em>
            </p>
            <p className="footer-note">
              A complete, open field manual to the body you live in — written to be read once and used for a lifetime.
            </p>
            <Link to="/#atlas" className="btn btn-lime footer-cta">
              Open the body atlas <ArrowUpRight size={17} strokeWidth={2} />
            </Link>
          </div>

          <div className="footer-cols">
            <div>
              <h3 className="footer-h">Explore</h3>
              <ul className="footer-list">
                {colExplore.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to}>
                      {l.label} <span>{l.meta}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="footer-h">Use it</h3>
              <ul className="footer-list">
                {colUse.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="footer-h">If it’s urgent</h3>
              <ul className="footer-list footer-numbers">
                <li>
                  <span>UK</span> 999 or 112
                </li>
                <li>
                  <span>US &amp; Canada</span> 911
                </li>
                <li>
                  <span>Europe</span> 112
                </li>
              </ul>
              <p className="footer-small">
                Chest pain, stroke signs, severe breathlessness, heavy bleeding or a sudden numb saddle area are
                emergencies. Call first, read later.
              </p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-disclaimer">
            <strong>SOMA is general health education, not medical advice.</strong> It cannot diagnose you or replace
            care from a qualified clinician. If you think you may have a medical emergency, call your local emergency
            number now. Always speak to a healthcare professional before starting a new exercise programme if you have
            an injury, a long-term condition or are pregnant.
          </p>
          <div className="footer-meta">
            <span>© {new Date().getFullYear()} SOMA. Open access, always.</span>
            <span>
              Exercise illustrations by{' '}
              <a href="https://github.com/everkinetic/data" target="_blank" rel="noopener noreferrer">
                Everkinetic
              </a>{' '}
              (CC BY-SA 4.0). References: NHS, CSP, NEI, WHO.
            </span>
          </div>
        </div>
      </div>
      <div className="footer-giant" aria-hidden="true">
        SOMA
      </div>
    </footer>
  )
}
