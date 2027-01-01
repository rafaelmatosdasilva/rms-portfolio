import DrawnIcon from './DrawnIcon'
import type { DrawnIcon as Drawing } from './guides/wisecrop-icons'
import MotionDrawing from './MotionDrawing'

/** Where each of the three icons of a drawing has its middle. They are 380 apart on average, and every icon gets a cell of its own. */
const crop = (svg: string, middle: number) => svg.replace('viewBox="0 0 1401 456"', `viewBox="${middle - 180} 48 360 360"`)

/** Moving icons, and below them the still ones on the same grid as the icons of every project (see guide-icons in index.css). */
export default function IconSheet({ moving, icons }: { moving: { svg: string; icons: [middle: number, label: string][] }[]; icons: Drawing[][] }) {
  return (
    <div className="icon-sheet" data-name="Icon Sheet">
      <div className="icon-sheet-moving">
        {moving.flatMap(({ svg, icons }) => icons.map(([middle, label]) => <div key={label}><MotionDrawing svg={crop(svg, middle)} label={label} /></div>))}
      </div>
      {icons.map(set => (
        <ul key={set[0].name} className="guide-icons">
          {set.map(({ name, shapes }) => (
            <li key={name}>
              <svg viewBox="0 0 48 48" aria-hidden><DrawnIcon shapes={shapes} /></svg>
              <span>{name}</span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  )
}
