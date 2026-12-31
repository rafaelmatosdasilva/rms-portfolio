import type { ReactNode } from 'react'

export type Mosaic = {
  /** The name of the typeface, upright along the side. */
  name: string
  /** The first letter of the brand as an open outline with its points, drawn in a box of 600 by 600. */
  outline: { path: string; points: [number, number][] }
  /** The next letters of the brand, and figures or signs of the project after them. The second runs out of its tile, on the light colour. */
  large: [Letter, Letter, Letter, Letter]
  /** The three weights in use, by name, shown on one letter that is different on every project. */
  weights: [name: string, weight: number][]
  sample: string
  /** Its letters have a coloured square in the table. */
  brand: string
  /** One character per cell. Letters are in the first weight, letters with accents in the second and signs in the third: 36 for the first two together, and 32 signs. */
  letters: string
  accents: string
  signs: string
  /** 16 characters. A space stays empty. */
  phrase: string
}

type Letter = { text: string; weight: number; color?: 'signal'; /** Where it starts and how large it is, when the place of the tile does not suit it. */ x?: number; y?: number; size?: number }
type Place = [x: number, y: number]

/** Where every group of tiles goes, in cells of 50. The groups have the same size on both, except for the name. */
const layouts = {
  wide: { size: [32, 18], name: 18, outline: [4, 0], first: [16, 0], second: [24, 0], third: [4, 12], fourth: [24, 9], table: [10, 12], signs: [24, 14], weights: [16, 9], phrase: [16, 8] },
  phone: { size: [16, 36], name: 12, outline: [4, 0], first: [0, 12], second: [8, 12], third: [0, 30], fourth: [8, 21], table: [10, 30], signs: [8, 26], weights: [0, 21], phrase: [0, 20] },
} satisfies Record<string, Record<string, number | Place>>

const cell = 50
function Tile({ x, y, width, height, fill, children }: { x: number; y: number; width: number; height: number; fill?: string; children?: ReactNode }) {
  return <svg x={x * cell} y={y * cell} width={width * cell} height={height * cell}>{<rect className="mosaic-tile" width="100%" height="100%" style={{ fill }} />}{children}</svg>
}

const Large = ({ letter, x, y, size }: { letter: Letter; x: number; y: number; size: number }) => (
  <text x={letter.x ?? x} y={letter.y ?? y} fontSize={letter.size ?? size} fontWeight={letter.weight} textAnchor="middle" data-color={letter.color}>{letter.text}</text>
)

/** The typeface of a brand as a mosaic from edge to edge, with letters from very large to very small. */
export default function TypeMosaic({ mosaic, layout, label }: { mosaic: Mosaic; layout: keyof typeof layouts; label: string }) {
  const { name, outline, large, weights, sample, brand, letters, accents, signs, phrase } = mosaic
  const place = layouts[layout]
  const [plain, accented, sign] = weights.map(([, weight]) => weight)
  const small = (cells: { text: string; weight: number; mark?: boolean }[], columns: number, [left, top]: Place) => cells.map(({ text, weight, mark }, index) => (
    <Tile key={index} x={left + index % columns} y={top + Math.floor(index / columns)} width={1} height={1}>
      {mark && <rect className="mosaic-mark" width="100%" height="100%" />}
      <text className={mark ? 'mosaic-on' : undefined} x="25" y="35" fontSize="29" fontWeight={weight} textAnchor="middle">{text}</text>
    </Tile>
  ))
  const cells = (text: string, weight: number) => [...text].map(letter => ({ text: letter, weight }))
  const [columns, rows] = place.size
  /** The largest that fits the side margin and lets the whole name in. */
  const nameSize = Math.min(170, (place.name * cell - 56) / (name.length * .75))
  return (
    <svg className="mosaic" data-layout={layout} viewBox={`0 0 ${columns * cell} ${rows * cell}`} role="img" aria-label={label}>
      <Tile x={0} y={0} width={4} height={place.name} fill="var(--main)">
        <text className="mosaic-on" transform={`translate(${106 + nameSize * .365} ${place.name * cell - 28}) rotate(-90)`} fontSize={nameSize} fontWeight={weights[0][1]} textLength={place.name * cell - 56}>{name}</text>
      </Tile>
      <Tile x={place.outline[0]} y={place.outline[1]} width={12} height={12} fill="var(--main)">
        <path className="mosaic-outline" d={outline.path} />
        {outline.points.map(([x, y]) => <rect key={`${x} ${y}`} className="mosaic-point" x={x - 7} y={y - 7} width="14" height="14" />)}
      </Tile>
      <Tile x={place.first[0]} y={place.first[1]} width={8} height={8}><Large letter={large[0]} x={200} y={332} size={362} /></Tile>
      <Tile x={place.second[0]} y={place.second[1]} width={8} height={8} fill="var(--opposite)"><g className="mosaic-opposite"><Large letter={large[1]} x={236} y={452} size={600} /></g></Tile>
      <Tile x={place.third[0]} y={place.third[1]} width={layout === 'wide' ? 6 : 10} height={6}><Large letter={large[2]} x={layout === 'wide' ? 150 : 250} y={254} size={284} /></Tile>
      <Tile x={place.fourth[0]} y={place.fourth[1]} width={8} height={5}><Large letter={large[3]} x={200} y={236} size={300} /></Tile>
      {weights.map(([title, weight], index) => (
        <g key={title} fontWeight={weight}>
          <Tile x={place.weights[0]} y={place.weights[1] + index * 3} width={3} height={3}><text x="75" y="102" fontSize="116" textAnchor="middle">{sample}</text></Tile>
          <Tile x={place.weights[0] + 3} y={place.weights[1] + index * 3} width={5} height={3}><text x="24" y="76" fontSize="50">{title}</text><text x="24" y="116" fontSize="31">0123456789</text></Tile>
        </g>
      ))}
      {small([...cells(letters, plain).map(cell => ({ ...cell, mark: brand.includes(cell.text) })), ...cells(accents, accented)], 6, place.table as Place)}
      {small(cells(signs, sign), 8, place.signs as Place)}
      {small(cells(phrase, plain), 16, place.phrase as Place)}
    </svg>
  )
}
