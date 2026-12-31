import { createContext, useContext, type ReactNode } from 'react'

export type Mosaic = {
  /** Where the blocks go, so that the projects do not all look the same. */
  arrangement: keyof typeof arrangements
  /** The name of the typeface, upright along the side. */
  name: string
  /** The first letter of the brand as an open outline with its points, drawn in a box of 600 by 600. */
  outline: { path: string; points: [number, number][] }
  /** The next letters of the brand, and figures or signs of the project after them. All of them fit whole in their tiles. */
  large: [Letter, Letter, Letter, Letter]
  /** The two or three weights in use, by name, shown on one letter that is different on every project. */
  weights: [[name: string, weight: number], [name: string, weight: number], [name: string, weight: number]?]
  sample: string
  /** Its letters have a coloured square in the table. */
  brand: string
  /** One character per cell. Letters are in the first weight, letters with accents in the second and signs in the third: 36 for the first two together, and 38 signs, of which every screen shows as many of the first ones as fit. */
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
    nameOn: 'main', bright: 'second', nameRows: 21, columns: 28,
    wide: { name: [0, 0], outline: [4, 0], first: [16, 0], second: [24, 0], third: [4, 12], fourth: [10, 12], weights: [16, 8], table: [4, 18], signs: [4, 18] },
    tablet: { name: [0, 0], outline: [4, 0], first: [16, 0], second: [24, 0], third: [4, 12], fourth: [24, 8], weights: [16, 8], table: [10, 12], signs: [24, 14] },
    phone: { name: [0, 0], outline: [4, 0], first: [0, 12], second: [8, 12], third: [0, 29], fourth: [8, 20], weights: [0, 20], table: [10, 29], signs: [8, 25] },
  },
  /** The characters on top and the name on the right. */
  b: {
    nameOn: 'dark', bright: 'second', nameRows: 21, columns: 28,
    wide: { name: [28, 0], outline: [0, 3], first: [12, 3], second: [20, 3], third: [0, 15], fourth: [6, 15], weights: [12, 11], table: [0, 0], signs: [0, 0] },
    tablet: { name: [28, 0], outline: [0, 0], first: [12, 0], second: [20, 0], third: [6, 12], fourth: [20, 8], weights: [12, 8], table: [0, 12], signs: [20, 14] },
    phone: { name: [12, 0], outline: [0, 0], first: [0, 12], second: [8, 12], third: [6, 29], fourth: [0, 20], weights: [8, 20], table: [0, 29], signs: [0, 25] },
  },
  /** The text styles on top and the name in the middle, over a wider field of characters. */
  c: {
    nameOn: 'dark', bright: 'first', nameRows: 18, columns: 32,
    wide: { name: [16, 0], outline: [20, 0], first: [0, 10], second: [8, 10], third: [20, 12], fourth: [26, 12], weights: [0, 0], table: [0, 18], signs: [0, 18] },
    tablet: { name: [16, 0], outline: [20, 0], first: [0, 10], second: [8, 10], third: [20, 12], fourth: [8, 0], weights: [0, 0], table: [26, 12], signs: [8, 6] },
    phone: { name: [12, 0], outline: [0, 0], first: [0, 21], second: [8, 21], third: [0, 29], fourth: [8, 12], weights: [0, 12], table: [10, 29], signs: [8, 17] },
  },
  /** The text styles on top and the name on the right. */
  d: {
    nameOn: 'dark', bright: 'second', nameRows: 21, columns: 28,
    wide: { name: [28, 0], outline: [0, 0], first: [12, 10], second: [20, 10], third: [0, 12], fourth: [6, 12], weights: [12, 0], table: [0, 18], signs: [0, 18] },
    tablet: { name: [28, 0], outline: [0, 0], first: [12, 10], second: [20, 10], third: [0, 12], fourth: [20, 0], weights: [12, 0], table: [6, 12], signs: [20, 6] },
    phone: { name: [12, 0], outline: [0, 0], first: [0, 21], second: [8, 21], third: [6, 29], fourth: [0, 12], weights: [8, 12], table: [0, 29], signs: [0, 17] },
  },
} satisfies Record<string, { nameOn: 'main' | 'dark'; bright: 'first' | 'second'; /** How tall the name is and how many characters fit in a row, on wide screens. */ nameRows: number; columns: number } & Record<'wide' | 'tablet' | 'phone', Record<string, Place>>>

/** Columns and rows, and how tall the name is. */
const sizes = { wide: { size: [32, 21], name: 21 }, tablet: { size: [32, 18], name: 18 }, phone: { size: [16, 35], name: 12 } } as const

/** A text style: its step, the size and weight of the sample, the tokens with their values, a sample and a shorter one for the mosaic. */
export type Style = { name: string; size: number; weight: number; tokens: [string, string]; text: string; short: string; family: string }

/** Wide screens show the text styles across both columns, with this margin all around, and one field with every character. The rows are taller for the larger styles and share 404. */
const margin = 48
const heights = [96, 76, 66, 58, 54, 54]

/** Numbers from 0 to 1 that look random but are the same on every visit and in every browser. */
const noise = (index: number, seed: number) => {
  let value = Math.imul(index + 1, 0x9e3779b1) ^ Math.imul(seed + 1, 0x85ebca6b)
  value = Math.imul(value ^ value >>> 15, 0x2c1b3c6d)
  value = Math.imul(value ^ value >>> 12, 0x297a2d39)
  return ((value ^ value >>> 15) >>> 0) / 2 ** 32
}

type Cell = { text: string; weight: number; mark?: boolean }

/** Places the characters in reading order around a few that take two by two cells. The cells left over stay empty. */
function scatter<T>(characters: T[], columns: number, rows: number, seed: number) {
  const taken = new Set<number>()
  const at = (x: number, y: number) => y * columns + x
  const large = new Set<number>()
  let room = Math.floor((columns * rows - characters.length) / 3)
  for (let step = 0; room > 0 && step < 400; step++) {
    const x = Math.floor(noise(step * 2, seed) * (columns - 1)), y = Math.floor(noise(step * 2 + 1, seed) * (rows - 1))
    const block = [at(x, y), at(x + 1, y), at(x, y + 1), at(x + 1, y + 1)]
    /** Not next to another large one on the same row. */
    if ([...block, at(x, y) - 1, at(x, y) + 2, at(x, y + 1) - 1, at(x, y + 1) + 2].some(cell => taken.has(cell))) continue
    block.forEach(cell => taken.add(cell))
    large.add(block[0])
    room--
  }
  const free = columns * rows - taken.size + large.size
  const empty = free - characters.length
  const places: { x: number; y: number; span: 1 | 2; character?: T }[] = []
  let next = 0
  for (let cell = 0, turn = 0; cell < columns * rows; cell++) {
    if (taken.has(cell) && !large.has(cell)) continue
    turn++
    const span = large.has(cell) ? 2 : 1
    const skip = span === 1 && empty > 0 && turn % Math.ceil(free / (empty + 1)) === 0 && turn - 1 - next < empty
    places.push({ x: cell % columns, y: Math.floor(cell / columns), span, character: skip ? undefined : characters[next++] })
  }
  return places
}

const cell = 50

/** How the boxes take the corner of the brand: all of them, with a gap in between, or one corner of some. */
export type Rounding = 'all' | 'some'
type Corner = 'top-left' | 'top-right' | 'bottom-right' | 'bottom-left'
const Shape = createContext<{ rounding?: Rounding; ratio: number }>({ ratio: 0 })

/** The corner of the large boxes, which is the one of the square under the large icon. That square is 480 wide at the scale of the mosaic. */
const radiusOf = (side: number, ratio: number) => side < 150 ? side * ratio : Math.min(480 * ratio, side * .35)

function box(x: number, y: number, width: number, height: number, radius: number, corner?: Corner) {
  const [a, b, c, d] = (['top-left', 'top-right', 'bottom-right', 'bottom-left'] as const).map(name => !corner || corner === name ? radius : 0)
  const arc = (r: number, dx: number, dy: number) => r ? `a${r} ${r} 0 0 1 ${dx * r} ${dy * r}` : ''
  return `M${x + a} ${y}H${x + width - b}${arc(b, 1, 1)}V${y + height - c}${arc(c, -1, 1)}H${x + d}${arc(d, -1, -1)}V${y + a}${arc(a, 1, -1)}Z`
}

function Tile({ x, y, width, height, fill, tint, corner, children }: { x: number; y: number; width: number; height: number; fill?: string; /** How much of the light colour goes over it. */ tint?: number; /** The one that is round when only some are. */ corner?: Corner; children?: ReactNode }) {
  const { rounding, ratio } = useContext(Shape)
  const [left, top, w, h] = [x * cell, y * cell, width * cell, height * cell]
  const radius = radiusOf(Math.min(w, h), ratio)
  /** Tiles without a gap are one unit larger, so that no hairline shows between two of them. */
  const d = rounding === 'all' ? box(left + 4, top + 4, w - 8, h - 8, radius) : rounding === 'some' && corner ? box(left, top, w + 1, h + 1, radius, corner) : `M${left} ${top}h${w + 1}v${h + 1}h${-w - 1}Z`
  const smooth = rounding === 'all' || rounding === 'some' && corner ? '' : undefined
  return <>
    <path className="mosaic-tile" data-smooth={smooth} d={d} style={{ fill }} />
    {tint && <path className="mosaic-tile" data-smooth={smooth} d={d} style={{ fill: 'var(--light)' }} fillOpacity={tint} />}
    <svg x={left} y={top} width={w} height={h}>{children}</svg>
  </>
}

const Large = ({ letter, x, y, size }: { letter: Letter; x: number; y: number; size: number }) => (
  <text x={letter.x ?? x} y={letter.y ?? y} fontSize={letter.size ?? size} fontWeight={letter.weight} textAnchor="middle" data-color={letter.color}>{letter.text}</text>
)

/** The typeface of a brand as a mosaic from edge to edge, with letters from very large to very small. */
export default function TypeMosaic({ mosaic, ratio, rounding, credit, styles, layout, label }: { mosaic: Mosaic; /** The corner of the brand, as a part of the side of a square. */ ratio: number; rounding?: Rounding; /** Who drew the typeface, and the foundry. */ credit: string; /** Six text styles, from the largest. */ styles: Style[]; layout: keyof typeof sizes; label: string }) {
  const { name, outline, large, weights, sample, brand, letters, accents, signs } = mosaic
  const { nameOn, bright, nameRows, columns: characters, ...places } = arrangements[mosaic.arrangement]
  const place = places[layout]
  const { size } = sizes[layout]
  const length = layout === 'wide' ? nameRows : sizes[layout].name
  /** On phones both letters sit next to the outline, so neither is bright, unless there is room between them. */
  const brightLetter = layout === 'phone' && place.first[1] === 12 ? undefined : bright
  const used = weights.flatMap(weight => weight ? [weight] : [])
  const [[, first], [, accented]] = weights
  /** Thin strokes disappear at the size of the small characters. */
  const plain = Math.max(first, 300)
  const sign = used[used.length - 1][1]
  const seed = mosaic.name.length + mosaic.brand.length
  /** Some cells are darker and some lighter, without a pattern, always in the neutral colours of the project. */
  const field = (characters: Cell[], columns: number, rows: number, [left, top]: Place) => scatter(characters, columns, rows, seed).map(({ x, y, span, character }, index) => {
    const tone = noise(index, seed + 7)
    const bright = !character?.mark && character && tone > .95
    const size = span === 2 ? 60 : layout === 'wide' ? 20 : 24
    return (
      <Tile key={`${x} ${y}`} x={left + x} y={top + y} width={span} height={span} fill={character?.mark ? 'var(--main)' : bright ? 'var(--light)' : tone < .36 ? 'var(--low)' : undefined} tint={!character?.mark && !bright && tone > .6 ? tone > .8 ? .15 : .07 : undefined} corner={(['top-left', 'top-right', 'bottom-right', 'bottom-left'] as const)[index % 4]}>
        {character && <text className={character.mark ? 'mosaic-on' : bright ? 'mosaic-dark' : undefined} x={span * cell / 2} y={span * cell / 2 + size * .355} fontSize={size} fontWeight={character.weight} textAnchor="middle">{character.text}</text>}
      </Tile>
    )
  })
  /** Wide screens leave 18 cells free, which make room for six large characters. */
  const cells = (text: string, weight: number): Cell[] => [...text].map(letter => ({ text: letter, weight }))
  const alphabet = [...cells(letters, plain).map(cell => ({ ...cell, mark: brand.includes(cell.text) })), ...cells(accents, accented)]
  const [columns, rows] = size
  /** Tablets have one row more than the weights and the fourth letter need, so it is shared between them. */
  const extra = layout === 'tablet' ? 1 : 0
  const row = (9 + extra) / used.length
  const drop = (row - 3) * cell / 2
  /** The largest that fits the side margin and lets the whole name in. */
  const nameSize = Math.min(170, (length * cell - 56) / (name.length * .75))
  return (
    <Shape.Provider value={{ ratio, rounding }}>
    <svg className="mosaic" data-layout={layout} viewBox={`0 0 ${columns * cell} ${rows * cell}`} role="img" aria-label={label}>
      <Tile x={place.name[0]} y={place.name[1]} width={4} height={length} corner="top-left" fill={nameOn === 'main' ? 'var(--main)' : undefined}>
        <text className={nameOn === 'main' ? 'mosaic-on' : undefined} data-color={nameOn === 'main' ? undefined : 'signal'} transform={`translate(${106 + nameSize * .365} ${length * cell - 28}) rotate(-90)`} fontSize={nameSize} fontWeight={weights[0][1]} textLength={length * cell - 56}>{name}</text>
      </Tile>
      <Tile x={place.outline[0]} y={place.outline[1]} width={12} height={12} fill="var(--main)" corner="bottom-right">
        <path className="mosaic-outline" d={outline.path} />
        {outline.points.map(([x, y]) => <rect key={`${x} ${y}`} className="mosaic-point" x={x - 7} y={y - 7} width="14" height="14" />)}
        <text className="mosaic-on mosaic-credit" x={rounding === 'all' ? 56 : 24} y={rounding === 'all' ? 584 : 582}>Design by {credit}</text>
      </Tile>
      <Tile x={place.first[0]} y={place.first[1]} width={8} height={8} corner="top-left" fill={brightLetter === 'first' ? 'var(--main)' : undefined}><g className={brightLetter === 'first' ? 'mosaic-on' : undefined}><Large letter={large[0]} x={200} y={332} size={362} /></g></Tile>
      <Tile x={place.second[0]} y={place.second[1]} width={8} height={8} corner="bottom-left" fill={brightLetter === 'second' ? 'var(--main)' : 'var(--low)'}><g className={brightLetter === 'second' ? 'mosaic-on' : undefined}><Large letter={large[1]} x={200} y={340} size={400} /></g></Tile>
      <Tile x={place.third[0]} y={place.third[1]} width={layout !== 'phone' ? 6 : 10} height={6} corner="top-right" fill="var(--low)"><Large letter={large[2]} x={layout !== 'phone' ? 150 : 250} y={254} size={284} /></Tile>
      <Tile x={place.fourth[0]} y={place.fourth[1]} width={layout === 'wide' ? 6 : 8} height={layout === 'phone' ? 5 : 6}><g transform={layout === 'wide' ? 'translate(6 60) scale(.72)' : `translate(0 ${extra * 25})`}><Large letter={large[3]} x={200} y={236} size={300} /></g></Tile>
      {layout !== 'wide' && used.map(([title, weight], index) => (
        <g key={title} fontWeight={weight}>
          <Tile x={place.weights[0]} y={place.weights[1] + index * row} width={3} height={row} fill="var(--low)"><text x="75" y={102 + drop} fontSize="116" textAnchor="middle">{sample}</text></Tile>
          <Tile x={place.weights[0] + 3} y={place.weights[1] + index * row} width={5} height={row} fill="var(--low)"><text x="24" y={76 + drop} fontSize="50">{title}</text><text x="24" y={116 + drop} fontSize="31">0123456789</text></Tile>
        </g>
      ))}
      {layout === 'wide' && (
        <Tile x={place.weights[0]} y={place.weights[1]} width={16} height={10} corner="bottom-right" fill="var(--low)">
          {styles.map(({ name: title, size, weight, tokens, short, family }, index) => {
            const middle = margin + heights.slice(0, index).reduce((sum, value) => sum + value, 0) + heights[index] / 2
            return (
              <g key={title}>
                <text className="mosaic-label" x={margin} y={middle} dy=".35em" data-name>{title}</text>
                {tokens.map((words, line) => <text key={words} className="mosaic-label" x={margin + 48} y={middle} dy={line ? '1.1em' : '-.4em'}>{words}</text>)}
                <text x="390" y={middle + size * .35} fontSize={size} fontWeight={weight} style={{ fontFamily: family }}>{short}</text>
              </g>
            )
          })}
        </Tile>
      )}
      {layout === 'wide'
        ? field([...alphabet, ...cells('0123456789', plain), ...cells(signs, sign)].slice(0, characters * 3 - 18), characters, 3, place.table as Place)
        : <>{field(alphabet.slice(0, 30), 6, 6, place.table as Place)}{field(cells(signs, sign).slice(0, 26), 8, 4, place.signs as Place)}</>}
    </svg>
    </Shape.Provider>
  )
}
