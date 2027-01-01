import { createContext, useContext } from 'react'

/** Letters drawn as outlines, by weight: how wide each one is and its shape, on 1000 units, and how much closer some pairs are. */
export type Drawings = Record<number, { letters: Record<string, [width: number, path: string]>; pairs: Record<string, number> }>
export type DrawnFamily = { family: string; drawings: Drawings }

/** The typeface of a project that is only there as drawings, never as a font file. */
export const DrawnFont = createContext<DrawnFamily | undefined>(undefined)

/** Every letter of a text in its place, or nothing when this typeface is not a drawn one. */
function useDrawn(text: string, family: string, weight: number, tracking = 0) {
  const font = useContext(DrawnFont)
  if (font?.family !== family) return
  const { letters, pairs } = font.drawings[weight] ?? {}
  if (!letters) return
  let x = 0
  const shapes = [...text].map((character, index, all) => {
    const [width, path] = letters[character] ?? [0, '']
    const shape = { path, x: Math.round(x) }
    x += width + tracking * 1000 + (pairs[character + all[index + 1]] ?? 0)
    return shape
  }).filter(({ path }) => path)
  return { width: Math.round(x), shapes }
}

type Text = { children: string; family: string; weight: number }

/** A text in the page. It takes the size and the colour of what it is in. */
export function Lettering({ children, family, weight, tracking }: Text & { /** In em, as letter-spacing in the CSS. */ tracking?: number }) {
  const drawn = useDrawn(children, family, weight, tracking)
  if (!drawn) return <>{children}</>
  return (
    <svg className="lettering" role="img" aria-label={children} viewBox={`0 -700 ${drawn.width} 700`} style={{ width: `${drawn.width / 1000}em` }}>
      {drawn.shapes.map(({ path, x }, index) => <path key={index} d={path} transform={`translate(${x})`} />)}
    </svg>
  )
}

/** A text inside a drawing. */
export function DrawnText({ children, family, weight, x, y, size, fill, anchor, opacity }: Text & { x: number; y: number; size: number; fill?: string; anchor?: 'middle' | 'end'; opacity?: number }) {
  const drawn = useDrawn(children, family, weight)
  if (!drawn) return <text x={x} y={y} fontSize={size} fontWeight={weight} fill={fill} textAnchor={anchor} opacity={opacity}>{children}</text>
  const scale = size / 1000
  const left = x - drawn.width * scale * (anchor === 'middle' ? .5 : anchor === 'end' ? 1 : 0)
  return <g transform={`translate(${left} ${y}) scale(${scale})`} fill={fill} opacity={opacity}>{drawn.shapes.map((shape, index) => <path key={index} d={shape.path} transform={`translate(${shape.x})`} />)}</g>
}
