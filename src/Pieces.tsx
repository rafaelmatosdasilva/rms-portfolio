import { createContext, useContext, useId, type CSSProperties, type ReactNode } from 'react'
import { DrawnText } from './Lettering'

/** A component of the project, drawn after its real screens. `art` gets what the ids in it start with. */
export type Piece = {
  name: string
  art: (id: string) => ReactNode
  /** The bounds of the drawing, from which it gets its size. */
  box: [x: number, y: number, width: number, height: number]
}
/** The weights are those of the words and of the large numbers. */
export type PieceSet = { font: string; /** The light colour of the brand, for the words. */ ink: string; weights: [text: number, large: number]; pieces: Piece[] }

/** What the words in the components are set in. */
const Style = createContext<Pick<PieceSet, 'font' | 'weights'>>({ font: '', weights: [500, 300] })

/** Every component fills the same room, on 360 by 240. */
function fit([x, y, width, height]: Piece['box']) {
  const scale = Math.min(272 / width, 112 / height)
  return `translate(${180 - scale * (x + width / 2)} ${120 - scale * (y + height / 2)}) scale(${scale})`
}

/**
 * Twelve components of a project, four by three. Phones and tablets show six at a time, and the other six push them out by themselves. They all follow the same rules:
 * a button is filled, or has an outline in a brand colour, a field has a grey outline, what is chosen is filled and the rest grey,
 * and what only informs stands on a dark surface. Everything is 64 high and a label in it 40, with the corners of the project.
 */
export default function Pieces({ set: { font, ink, weights, pieces }, project }: { set: PieceSet; project: string }) {
  const id = `piece${useId().replace(/\W/g, '')}-`
  return (
    <div className="pieces" role="img" aria-label={`Components of ${project}: ${pieces.map(({ name }) => name).join(', ')}`} style={{ fontFamily: font, color: ink } as CSSProperties}>
      <Style.Provider value={{ font, weights }}>
        {pieces.map(({ name, art, box }) => (
          <div key={name}>
            <svg viewBox="0 0 360 240"><g transform={fit(box)}>{art(id)}</g></svg>
          </div>
        ))}
      </Style.Provider>
    </div>
  )
}

/** All the components of all the projects share these three sizes. */
const sizes = { small: 13, text: 16, large: 40 }

/** Words in a component. */
export function Words({ x, y, size = 'text', fill = 'currentColor', anchor, children }: { x: number; y: number; size?: keyof typeof sizes; fill?: string; anchor?: 'middle' | 'end'; children: string | number }) {
  const { font, weights: [text, large] } = useContext(Style)
  return <DrawnText x={x} y={y} size={sizes[size]} family={font} weight={size === 'large' ? large : text} fill={fill} anchor={anchor}>{String(children)}</DrawnText>
}
