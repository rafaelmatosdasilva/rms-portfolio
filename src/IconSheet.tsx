import DrawnIcon from './DrawnIcon'
import type { DrawnIcon as Drawing } from './guides/wisecrop-icons'
import MotionDrawing from './MotionDrawing'

/** Three moving icons of Wisecrop, next to sixteen still ones on the same grid as the icons of every project (see guide-icons in index.css). */
export default function IconSheet({ moving, label, icons }: { moving: string; label: string; icons?: Drawing[] }) {
  return (
    <div className="icon-sheet" data-name="Icon Sheet">
      <div className="icon-sheet-moving"><MotionDrawing svg={moving} label={label} /></div>
      {icons && <ul className="guide-icons">
        {icons.map(({ name, shapes }) => (
          <li key={name}>
            <svg viewBox="0 0 48 48" aria-hidden><DrawnIcon shapes={shapes} /></svg>
            <span>{name}</span>
          </li>
        ))}
      </ul>}
    </div>
  )
}
