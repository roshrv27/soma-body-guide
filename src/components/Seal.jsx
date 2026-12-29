export default function Seal({ className = '' }) {
  return (
    <div className={`seal ${className}`} aria-hidden="true">
      <svg viewBox="0 0 120 120" className="seal-svg">
        <defs>
          <path id="sealPath" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
        </defs>
        <circle cx="60" cy="60" r="57" className="seal-ring" />
        <circle cx="60" cy="60" r="33" className="seal-ring-inner" />
        <text className="seal-text">
          <textPath href="#sealPath" startOffset="0" textLength="282" lengthAdjust="spacing">
            OPEN BY DEFAULT · NO PAYWALL · NO SIGN-UP ·
          </textPath>
        </text>
        <g className="seal-star">
          <path d="M60 44v32M44 60h32M48.7 48.7l22.6 22.6M71.3 48.7 48.7 71.3" />
        </g>
      </svg>
    </div>
  )
}
