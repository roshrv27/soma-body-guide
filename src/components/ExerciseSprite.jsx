export default function ExerciseSprite({ id, name, paused = false, className = '' }) {
  return (
    <div
      className={`sprite ${paused ? 'is-paused' : ''} ${className}`}
      role="img"
      aria-label={`Two-phase illustration of ${name}: start and finish positions`}
    >
      <span className="sprite-grid" aria-hidden="true" />
      <span className="sprite-img" style={{ backgroundImage: `url(/exercises/${id}.webp)` }} />
    </div>
  )
}
