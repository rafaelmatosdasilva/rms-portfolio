import { useId, type CSSProperties, type ReactNode } from 'react'

/** A component of the project, drawn on 360 by 240 after its real screens. `art` gets the id that the fills of its project start with. */
export type Piece = {
  name: string
  art: (id: string) => ReactNode
  /** What stays in view where there is little room: the middle, and the width. What is left out runs over the edge, as on a phone. */
  focus: [x: number, y: number, width: number]
}
export type PieceSet = { font: string; /** Fabrics and other patterns. */ fills?: (id: string) => ReactNode; pieces: Piece[] }

/** Twelve components of a project, each in its own box, four by three. Phones have two columns. */
export default function Pieces({ set: { font, fills, pieces }, project }: { set: PieceSet; project: string }) {
  const id = `piece${useId().replace(/\W/g, '')}-`
  return (
    <div className="pieces" role="img" aria-label={`Components of ${project}: ${pieces.map(({ name }) => name).join(', ')}`} style={{ fontFamily: font }}>
      {/* Hidden without display none, or the browser would not draw its patterns. */}
      {fills && <svg width="0" height="0"><defs>{fills(id)}</defs></svg>}
      {pieces.map(({ name, art, focus: [x, y, width] }) => (
        <div key={name}>
          <svg viewBox="0 0 360 240"><g style={{ '--x': `${width / 2 - x}px`, '--y': `${width / 3 - y}px`, '--zoom': 360 / width } as CSSProperties}>{art(id)}</g></svg>
        </div>
      ))}
    </div>
  )
}

/** Words in a component. */
export const Words = ({ x, y, size = 14, weight = 500, fill = '#fff', anchor, children }: { x: number; y: number; size?: number; weight?: number; fill?: string; anchor?: 'middle' | 'end'; children: ReactNode }) => (
  <text x={x} y={y} fontSize={size} fontWeight={weight} fill={fill} textAnchor={anchor}>{children}</text>
)

/** Where a finger touches the screen, as in the videos. */
export const Touch = ({ x, y }: { x: number; y: number }) => <circle cx={x} cy={y} r="17" fill="#fff" fillOpacity=".38" stroke="#fff" strokeOpacity=".7" />
