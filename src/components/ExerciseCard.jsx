import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import ExerciseSprite from './ExerciseSprite.jsx'
import { EquipBadge, SaveButton } from './ui.jsx'
import { muscleNamesFor } from '../lib/content.js'

export default function ExerciseCard({ exercise }) {
  const muscleLine = muscleNamesFor(exercise).slice(0, 3).join(' · ')
  return (
    <article className="ex-card">
      <div className="ex-media">
        <ExerciseSprite id={exercise.id} name={exercise.name} />
        <div className="ex-media-top">
          <EquipBadge equip={exercise.equip} />
          <SaveButton type="exercise" id={exercise.id} compact />
        </div>
        <span className="ex-id" aria-hidden="true">
          №&nbsp;{exercise.id}
        </span>
      </div>
      <div className="ex-body">
        <p className="ex-muscles">{muscleLine}</p>
        <h3 className="ex-name">
          <Link to={`/exercise/${exercise.id}`}>{exercise.name}</Link>
        </h3>
        <p className="ex-desc">{exercise.desc}</p>
        <span className="ex-more" aria-hidden="true">
          View guide <ArrowRight size={15} strokeWidth={2} />
        </span>
      </div>
    </article>
  )
}
