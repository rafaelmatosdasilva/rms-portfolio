import { useId, type ReactNode } from 'react'

/** A component of the project, drawn after its real screens. `art` gets the id that the fills of its project start with. */
export type Piece = {
  name: string
  art: (id: string) => ReactNode
  /** The bounds of the drawing, from which it gets its size. */
  box: [x: number, y: number, width: number, height: number]
}
export type PieceSet = { font: string; /** Fabrics and other patterns. */ fills?: (id: string) => ReactNode; pieces: Piece[] }

/** Every component fills the same room, on 360 by 240. */
function fit([x, y, width, height]: Piece['box']) {
  const scale = Math.min(272 / width, 112 / height)
  return `translate(${180 - scale * (x + width / 2)} ${120 - scale * (y + height / 2)}) scale(${scale})`
}

/** Twelve components of a project, four by three. Phones have two columns. */
export default function Pieces({ set: { font, fills, pieces }, project }: { set: PieceSet; project: string }) {
  const id = `piece${useId().replace(/\W/g, '')}-`
  return (
    <div className="pieces" role="img" aria-label={`Components of ${project}: ${pieces.map(({ name }) => name).join(', ')}`} style={{ fontFamily: font }}>
      {/* Hidden without display none, or the browser would not draw its patterns. */}
      {fills && <svg width="0" height="0"><defs>{fills(id)}</defs></svg>}
      {pieces.map(({ name, art, box }) => (
        <div key={name}>
          <svg viewBox="0 0 360 240"><g transform={fit(box)}>{art(id)}</g></svg>
        </div>
      ))}
    </div>
  )
}

/** Words in a component. */
export const Words = ({ x, y, size = 14, weight = 500, fill = '#fff', anchor, children }: { x: number; y: number; size?: number; weight?: number; fill?: string; anchor?: 'middle' | 'end'; children: ReactNode }) => (
  <text x={x} y={y} fontSize={size} fontWeight={weight} fill={fill} textAnchor={anchor}>{children}</text>
)
