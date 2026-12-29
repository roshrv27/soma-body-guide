import { Link } from 'react-router-dom'
import { ArrowRight, Compass } from 'lucide-react'
import { Eyebrow } from '../components/ui.jsx'
import { usePageMeta } from '../hooks/usePageMeta.js'

export default function NotFound() {
  usePageMeta('Page not found', 'The page you were looking for could not be found.')
  return (
    <section className="notfound">
      <div className="container notfound-inner">
        <Eyebrow>404 · Off the map</Eyebrow>
        <p className="nf-code" aria-hidden="true">
          4<span>0</span>4
        </p>
        <h1 className="nf-title">
          This page has left <em>the body.</em>
        </h1>
        <p className="nf-text">
          The link may be old, or the guide may have moved. Try the atlas, search the library with <kbd>⌘K</kbd>, or
          head back to solid ground.
        </p>
        <div className="nf-actions">
          <Link to="/" className="btn btn-forest">
            Back to home <ArrowRight size={17} strokeWidth={2} />
          </Link>
          <Link to="/#atlas" className="btn btn-ghost">
            <Compass size={17} strokeWidth={1.9} /> Open the body atlas
          </Link>
          <Link to="/library" className="btn btn-ghost">
            Library index
          </Link>
        </div>
      </div>
    </section>
  )
}
