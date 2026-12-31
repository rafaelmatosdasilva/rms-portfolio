import type { ReactNode } from 'react'

export type Mosaic = {
  /** Where the blocks go, so that the projects do not all look the same. */
  arrangement: keyof typeof arrangements
  /** The name of the typeface, upright along the side. */
  name: string
  /** The first letter of the brand as an open outline with its points, drawn in a box of 600 by 600. */
  outline: { path: string; points: [number, number][] }
  /** The next letters of the brand, and figures or signs of the project after them. The second runs out of its tile, on the light colour. */
  large: [Letter, Letter, Letter, Letter]
  /** The two or three weights in use, by name, shown on one letter that is different on every project. */
  weights: [[name: string, weight: number], [name: string, weight: number], [name: string, weight: number]?]
  sample: string
  /** Its letters have a coloured square in the table. */
  brand: string
  /** One character per cell. Letters are in the first weight, letters with accents in the second and signs in the third: 36 for the first two together, and 38 signs, of which smaller screens show the first 32. */
  letters: string
  accents: string
  signs: string
}

type Letter = { text: string; weight: number; color?: 'signal'; /** Where it starts and how large it is, when the place of the tile does not suit it. */ x?: number; y?: number; size?: number }
type Place = [x: number, y: number]

/**
 * Where every block goes, in cells of 50. The blocks are the same sizes in every arrangement, so any project can take any of them.
 * The bright letter never touches another bright block.
 */
const arrangements = {
  /** The name on the left and the letters on top, with the text styles below them. */
  a: {
    nameOn: 'main', bright: 'second',
    wide: { name: [0, 0], outline: [4, 0], first: [16, 0], second: [24, 0], third: [4, 12], fourth: [10, 12], weights: [16, 8], table: [4, 18], signs: [4, 18] },
    tablet: { name: [0, 0], outline: [4, 0], first: [16, 0], second: [24, 0], third: [4, 12], fourth: [24, 8], weights: [16, 8], table: [10, 12], signs: [24, 14] },
    phone: { name: [0, 0], outline: [4, 0], first: [0, 12], second: [8, 12], third: [0, 29], fourth: [8, 20], weights: [0, 20], table: [10, 29], signs: [8, 25] },
  },
  /** The characters on top and the name on the right. */
  b: {
    nameOn: 'dark', bright: 'second',
    wide: { name: [28, 0], outline: [0, 3], first: [12, 3], second: [20, 3], third: [0, 15], fourth: [6, 15], weights: [12, 11], table: [0, 0], signs: [0, 0] },
    tablet: { name: [28, 0], outline: [0, 0], first: [12, 0], second: [20, 0], third: [6, 12], fourth: [20, 8], weights: [12, 8], table: [0, 12], signs: [20, 14] },
    phone: { name: [12, 0], outline: [0, 0], first: [0, 12], second: [8, 12], third: [6, 29], fourth: [0, 20], weights: [8, 20], table: [0, 29], signs: [0, 25] },
  },
  /** The text styles on top and the outline on the right. */
  c: {
    nameOn: 'dark', bright: 'first',
    wide: { name: [0, 0], outline: [20, 0], first: [4, 10], second: [12, 10], third: [20, 12], fourth: [26, 12], weights: [4, 0], table: [4, 18], signs: [4, 18] },
    tablet: { name: [0, 0], outline: [20, 0], first: [4, 10], second: [12, 10], third: [20, 12], fourth: [12, 0], weights: [4, 0], table: [26, 12], signs: [12, 6] },
    phone: { name: [0, 0], outline: [4, 0], first: [0, 21], second: [8, 21], third: [0, 29], fourth: [8, 12], weights: [0, 12], table: [10, 29], signs: [8, 17] },
  },
  /** The text styles on top and the name on the right. */
  d: {
    nameOn: 'dark', bright: 'second',
    wide: { name: [28, 0], outline: [0, 0], first: [12, 10], second: [20, 10], third: [0, 12], fourth: [6, 12], weights: [12, 0], table: [0, 18], signs: [0, 18] },
    tablet: { name: [28, 0], outline: [0, 0], first: [12, 10], second: [20, 10], third: [0, 12], fourth: [20, 0], weights: [12, 0], table: [6, 12], signs: [20, 6] },
    phone: { name: [12, 0], outline: [0, 0], first: [0, 21], second: [8, 21], third: [6, 29], fourth: [0, 12], weights: [8, 12], table: [0, 29], signs: [0, 17] },
  },
} satisfies Record<string, { nameOn: 'main' | 'dark'; bright: 'first' | 'second' } & Record<'wide' | 'tablet' | 'phone', Record<string, Place>>>

/** Columns and rows, and how tall the name is. */
const sizes = { wide: { size: [32, 21], name: 21 }, tablet: { size: [32, 18], name: 18 }, phone: { size: [16, 35], name: 12 } } as const

/** A text style: its step, the size and weight of the sample, the tokens with their values, a sample and a shorter one for the mosaic. */
export type Style = { name: string; size: number; weight: number; tokens: [string, string]; text: string; short: string; family: string }

/** Wide screens show the text styles across both columns, and one table with every character: ten rows, taller for the larger styles. */
const heights = [2.25, 2, 1.75, 1.5, 1.25, 1.25]

const cell = 50
function Tile({ x, y, width, height, fill, children }: { x: number; y: number; width: number; height: number; fill?: string; children?: ReactNode }) {
  return <>
    {/* One unit larger than the tile, so that no hairline shows between two of them. */}
    <rect className="mosaic-tile" x={x * cell} y={y * cell} width={width * cell + 1} height={height * cell + 1} style={{ fill }} />
    <svg x={x * cell} y={y * cell} width={width * cell} height={height * cell}>{children}</svg>
  </>
}

const Large = ({ letter, x, y, size }: { letter: Letter; x: number; y: number; size: number }) => (
  <text x={letter.x ?? x} y={letter.y ?? y} fontSize={letter.size ?? size} fontWeight={letter.weight} textAnchor="middle" data-color={letter.color}>{letter.text}</text>
)

/** The typeface of a brand as a mosaic from edge to edge, with letters from very large to very small. */
export default function TypeMosaic({ mosaic, credit, styles, layout, label }: { mosaic: Mosaic; /** Who drew the typeface, and when. */ credit: string; /** Six text styles, from the largest. */ styles: Style[]; layout: keyof typeof sizes; label: string }) {
  const { name, outline, large, weights, sample, brand, letters, accents, signs } = mosaic
  const { nameOn, bright, ...places } = arrangements[mosaic.arrangement]
  const place = places[layout]
  const { size, name: length } = sizes[layout]
  /** On phones both letters sit next to the outline, so neither is bright, unless there is room between them. */
  const brightLetter = layout === 'phone' && place.first[1] === 12 ? undefined : bright
  const used = weights.flatMap(weight => weight ? [weight] : [])
  const [[, plain], [, accented]] = weights
  const sign = used[used.length - 1][1]
  const small = (cells: { text: string; weight: number; mark?: boolean }[], columns: number, [left, top]: Place) => cells.map(({ text, weight, mark }, index) => (
    <Tile key={index} x={left + index % columns} y={top + Math.floor(index / columns)} width={1} height={1}>
      {mark && <rect className="mosaic-mark" width="100%" height="100%" />}
      <text className={mark ? 'mosaic-on' : undefined} x="25" y="35" fontSize="29" fontWeight={weight} textAnchor="middle">{text}</text>
    </Tile>
  ))
  const cells = (text: string, weight: number) => [...text].map(letter => ({ text: letter, weight }))
  const alphabet = [...cells(letters, plain).map(cell => ({ ...cell, mark: brand.includes(cell.text) })), ...cells(accents, accented)]
  const [columns, rows] = size
  /** Tablets have one row more than the weights and the fourth letter need, so it is shared between them. */
  const extra = layout === 'tablet' ? 1 : 0
  const row = (9 + extra) / used.length
  const drop = (row - 3) * cell / 2
  /** The largest that fits the side margin and lets the whole name in. */
  const nameSize = Math.min(170, (length * cell - 56) / (name.length * .75))
  return (
    <svg className="mosaic" data-layout={layout} viewBox={`0 0 ${columns * cell} ${rows * cell}`} role="img" aria-label={label}>
      <Tile x={place.name[0]} y={place.name[1]} width={4} height={length} fill={nameOn === 'main' ? 'var(--main)' : undefined}>
        <text className={nameOn === 'main' ? 'mosaic-on' : undefined} data-color={nameOn === 'main' ? undefined : 'signal'} transform={`translate(${106 + nameSize * .365} ${length * cell - 28}) rotate(-90)`} fontSize={nameSize} fontWeight={weights[0][1]} textLength={length * cell - 56}>{name}</text>
      </Tile>
      <Tile x={place.outline[0]} y={place.outline[1]} width={12} height={12} fill="var(--main)">
        <path className="mosaic-outline" d={outline.path} />
        {outline.points.map(([x, y]) => <rect key={`${x} ${y}`} className="mosaic-point" x={x - 7} y={y - 7} width="14" height="14" />)}
        <text className="mosaic-on mosaic-credit" x="24" y="582">Design by {credit}</text>
      </Tile>
      <Tile x={place.first[0]} y={place.first[1]} width={8} height={8} fill={brightLetter === 'first' ? 'var(--main)' : undefined}><g className={brightLetter === 'first' ? 'mosaic-on' : undefined}><Large letter={large[0]} x={200} y={332} size={362} /></g></Tile>
      <Tile x={place.second[0]} y={place.second[1]} width={8} height={8} fill={brightLetter === 'second' ? 'var(--main)' : 'var(--low)'}><g className={brightLetter === 'second' ? 'mosaic-on' : undefined}><Large letter={large[1]} x={236} y={452} size={600} /></g></Tile>
      <Tile x={place.third[0]} y={place.third[1]} width={layout !== 'phone' ? 6 : 10} height={6} fill="var(--low)"><Large letter={large[2]} x={layout !== 'phone' ? 150 : 250} y={254} size={284} /></Tile>
      <Tile x={place.fourth[0]} y={place.fourth[1]} width={layout === 'wide' ? 6 : 8} height={layout === 'phone' ? 5 : 6}><g transform={layout === 'wide' ? 'translate(6 60) scale(.72)' : `translate(0 ${extra * 25})`}><Large letter={large[3]} x={200} y={236} size={300} /></g></Tile>
      {layout !== 'wide' && used.map(([title, weight], index) => (
        <g key={title} fontWeight={weight}>
          <Tile x={place.weights[0]} y={place.weights[1] + index * row} width={3} height={row} fill="var(--low)"><text x="75" y={102 + drop} fontSize="116" textAnchor="middle">{sample}</text></Tile>
          <Tile x={place.weights[0] + 3} y={place.weights[1] + index * row} width={5} height={row} fill="var(--low)"><text x="24" y={76 + drop} fontSize="50">{title}</text><text x="24" y={116 + drop} fontSize="31">0123456789</text></Tile>
        </g>
      ))}
      {layout === 'wide' && styles.map(({ name: title, size, weight, tokens, short, family }, index) => {
        const height = heights[index]
        const y = place.weights[1] + heights.slice(0, index).reduce((sum, value) => sum + value, 0)
        const middle = height * cell / 2
        return (
          <g key={title}>
            <Tile x={place.weights[0]} y={y} width={6} height={height} fill="var(--low)">
              {tokens.map((words, line) => <text key={words} className="mosaic-label" x="16" y={middle} dy={`${line * 1.35 + .35}em`}>{words}</text>)}
              <text className="mosaic-label" x="16" y={middle} dy="-1em"><tspan data-name>{title}</tspan></text>
            </Tile>
            <Tile x={place.weights[0] + 6} y={y} width={10} height={height} fill="var(--low)">
              <text x="20" y={middle + size * .35} fontSize={size} fontWeight={weight} style={{ fontFamily: family }}>{short}</text>
            </Tile>
          </g>
        )
      })}
      {layout === 'wide'
        ? small([...alphabet, ...cells('0123456789', plain), ...cells(signs, sign)], 28, place.table as Place)
        : <>{small(alphabet, 6, place.table as Place)}{small(cells(signs, sign).slice(0, 32), 8, place.signs as Place)}</>}
    </svg>
  )
}
