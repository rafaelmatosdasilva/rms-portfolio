import type { CSSProperties } from 'react'

export type Mosaic = {
  /** Where the blocks go, so that the projects do not all look the same: the main colour on the left or on the right. */
  arrangement: 'left' | 'right'
  /** The first letter of the brand as an open outline with its points, drawn in a box of 600 by 600. */
  outline: { path: string; points: [number, number][] }
  /** The weight of the capitals and figures, and the one of everything else. */
  weights: [number, number]
  /** Its letters are always among the characters, in a coloured box. */
  brand: string
  /** Any number. It decides which characters there are, in which order and which are large, so every project needs its own. */
  seed: number
}

/** The first letter of the brand over its points. */
export function Outline({ outline }: { outline: Mosaic['outline'] }) {
  return (
    <svg className="mosaic-letter" viewBox="60 30 480 540" aria-hidden>
      <path d={outline.path} />
      {outline.points.map(([x, y]) => <rect key={`${x} ${y}`} x={x - 7} y={y - 7} width="14" height="14" />)}
    </svg>
  )
}

/** Numbers from 0 to 1 that look random but are the same on every visit and in every browser. */
const noise = (index: number, seed: number) => {
  let value = Math.imul(index + 1, 0x9e3779b1) ^ Math.imul(seed + 1, 0x85ebca6b)
  value = Math.imul(value ^ value >>> 15, 0x2c1b3c6d)
  value = Math.imul(value ^ value >>> 12, 0x297a2d39)
  return ((value ^ value >>> 15) >>> 0) / 2 ** 32
}

const pool = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZabdefghkrwy0123456789ÁÃÇÉÑØÆŒÜßæçêõ&@§%±½¼€£?!#¶©{}«»']
const columns = 3
const cells = 10 * columns
/** Smaller screens show only this many rows, so no large character goes over the end of them. */
const shorter = [4, 5]

/** Whether the cells are all taken, without holes, when the large characters are at these places in the order. */
const fills = (large: number[]) => {
  const taken = new Set<number>()
  for (let index = 0; index < cells - 3 * large.length; index++) {
    const shape = large.includes(index) ? [0, 1, columns, columns + 1] : [0]
    let cell = 0
    while (shape.some(step => taken.has(cell + step)) || (shape.length > 1 && cell % columns === columns - 1)) cell++
    if (cell + shape[shape.length - 1] >= cells) return false
    if (shape.length > 1 && shorter.includes(Math.floor(cell / columns) + 1)) return false
    shape.forEach(step => taken.add(cell + step))
  }
  return true
}

/** Which characters are large, one or two of them, away from each other. */
const pickLarge = (seed: number) => {
  const count = 1 + seed % 2
  for (let attempt = 0; attempt < 3000; attempt++) {
    const large = Array.from({ length: count }, (_, index) => Math.floor(noise(attempt * 3 + index, seed) * (cells - 3 * count))).sort((a, b) => a - b)
    // One of them is near the top, so phones show one too.
    if (large[0] < 8 && large.every((place, index) => !index || place - large[index - 1] > 5) && fills(large)) return large
  }
  return []
}

/** The characters in the first column, which is next to the outline of the letter. */
const firstColumn = (large: number[], count: number) => {
  const taken = new Set<number>()
  const first = new Set<number>()
  for (let index = 0; index < count; index++) {
    const shape = large.includes(index) ? [0, 1, columns, columns + 1] : [0]
    let cell = 0
    while (shape.some(step => taken.has(cell + step)) || (shape.length > 1 && cell % columns === columns - 1)) cell++
    shape.forEach(step => taken.add(cell + step))
    if (cell % columns === 0) first.add(index)
  }
  return first
}

const pickCharacters = (seed: number, brand: string, count: number) => {
  const shuffle = (list: string[], turn: number) => list.map((character, index) => ({ character, place: noise(index, seed + turn) })).sort((a, b) => a.place - b.place).map(({ character }) => character)
  const letters = [...new Set(brand)]
  const others = shuffle(pool.filter(character => !letters.includes(character)), 11)
  return shuffle([...letters, ...others.slice(0, count - letters.length)], 23)
}

/** Some characters of the typeface. Some have a darker or lighter box behind, without a pattern, always in the neutral colours of the project. */
export function Characters({ mosaic: { brand, seed, weights: [first, second] } }: { mosaic: Mosaic }) {
  const large = pickLarge(seed)
  const count = cells - 3 * large.length
  const beside = firstColumn(large, count)
  return (
    <div className="mosaic-characters" aria-hidden>
      {pickCharacters(seed, brand, count).map((character, index) => {
        const tone = noise(index, seed + 7)
        // The box of the outline is dark, so the ones that touch it are always lighter.
        const kind = brand.includes(character) ? 'main' : tone > .93 ? 'light' : tone > .6 || beside.has(index) ? 'tint' : tone < .3 ? 'low' : undefined
        return <span key={character} data-kind={kind} data-large={large.includes(index) ? '' : undefined} style={{ fontWeight: /[A-Z0-9]/.test(character) ? first : second, '--tone': tone > .8 || (beside.has(index) && tone < .3) ? '15%' : '7%' } as CSSProperties}>{character}</span>
      })}
    </div>
  )
}
