import { toggleSaved, useSaved } from '../lib/saved'
import { Heart } from './Icons'

export default function SaveButton({ property }) {
  const on = useSaved().includes(property.slug)
  return (
    <button className="save" type="button" aria-pressed={on} aria-label={`Save ${property.title}`} onClick={() => toggleSaved(property.slug)}>
      <Heart filled={on} />
    </button>
  )
}
