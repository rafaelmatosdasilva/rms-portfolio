import DrawnIcon from './DrawnIcon'
import type { DrawnIcon as Drawing } from './guides/wisecrop-icons'
import MotionDrawing from './MotionDrawing'

/** Three moving icons of Wisecrop, next to sixteen still ones on the same grid as the icons of every project (see guide-icons in index.css).
    The room around each drawing makes them as large as the icons of the other projects. */
export default function IconSheet({ moving, label, icons }: { moving: string; label: string; icons: Drawing[] }) {
  return (
    <div className="icon-sheet" data-name="Icon Sheet">
      <div className="icon-sheet-moving"><MotionDrawing svg={moving} label={label} /></div>
      <ul className="guide-icons">
        {icons.map(({ name, shapes }) => (
          <li key={name}>
            <svg viewBox="-3.6 -3.6 55.2 55.2" aria-hidden><DrawnIcon shapes={shapes} /></svg>
            <span>{name}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
