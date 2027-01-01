import type { ReactNode } from 'react'

/** One of the four squares: its background, the colour of the lines, and another pattern than the one that all of them share. */
export type Texture = { fill: string; ink: string; pattern?: ReactNode }

/** Where a photo in the colours of the brand is. */
export type Photo = string

/** The size of the drawing that the squares share. Each of them shows the middle of its part. A pattern of its own is drawn on a square of `part`. */
export const [part, tall] = [480, 560]

/** The patterns of a project, as they are on its prints and screens, in four squares that take turns with photos. A shared one goes on from one square to the next, and only changes colour. */
export default function Textures({ textures, pattern, label }: { textures: (Texture | Photo)[]; /** Drawn on a strip as wide as all the parts, in `currentColor`. */ pattern?: ReactNode; label: string }) {
  return (
    <div className="textures" role="img" aria-label={label}>
      {textures.map((texture, index) => {
        if (typeof texture === 'string') return <img key={index} src={texture} width={720} height={720} alt="" loading="lazy" decoding="async" />
        const { fill, ink, pattern: own } = texture
        return <svg key={index} viewBox={`${own ? 0 : index * part} ${own ? 0 : (tall - part) / 2} ${part} ${part}`} style={{ background: fill, color: ink }}>{own ?? pattern}</svg>
      })}
    </div>
  )
}
