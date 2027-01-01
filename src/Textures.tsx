import type { ReactNode } from 'react'

/** One part of the strip: its background, the colour of the lines, and another pattern than the one that all of them share. */
export type Texture = { fill: string; ink: string; pattern?: ReactNode }

/** The size of one part in the drawing. */
export const [part, tall] = [480, 560]

/** The patterns of a project, as they are on its prints and screens. The shared one goes on from one part to the next, and only changes colour. */
export default function Textures({ textures, pattern, label }: { textures: Texture[]; /** Drawn on a strip as wide as all the parts, in `currentColor`. */ pattern?: ReactNode; label: string }) {
  return (
    <div className="textures" role="img" aria-label={label}>
      {textures.map(({ fill, ink, pattern: own }, index) => (
        <svg key={index} viewBox={`${own ? 0 : index * part} 0 ${part} ${tall}`} preserveAspectRatio="xMidYMid slice" style={{ background: fill, color: ink }}>{own ?? pattern}</svg>
      ))}
    </div>
  )
}
