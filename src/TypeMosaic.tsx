import type { CSSProperties } from 'react'

export type Mosaic = {
  /** Where the blocks go, so that the projects do not all look the same: the main colour on the left or on the right, above or below. */
  arrangement: 'left-top' | 'right-top' | 'left-bottom' | 'right-bottom'
  /** The first letter of the brand as an open outline with its points, drawn in a box of 600 by 600. */
  outline: { path: string; points: [number, number][] }
  /** The weight of the capitals and figures, and the one of everything else. */
  weights: [number, number]
  /** Its letters have a coloured box among the characters. */
  brand: string
  /** A few characters, 31 of them. They fill 40 cells together with three large ones. */
  characters: string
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

/** Some characters of the typeface. Some have a darker or lighter box behind, without a pattern, always in the neutral colours of the project. */
export function Characters({ mosaic: { characters, brand, weights: [first, second] }, name }: { mosaic: Mosaic; name: string }) {
  const seed = name.length + brand.length
  return (
    <div className="mosaic-characters" aria-hidden>
      {[...characters].map((character, index) => {
        const tone = noise(index, seed + 7)
        const kind = brand.includes(character) ? 'main' : tone > .93 ? 'light' : tone > .6 ? 'tint' : tone < .3 ? 'low' : undefined
        /** Spread out, so that they fit with four and with eight columns. */
        const large = index === 5 || index === 14 || index === 24
        return <span key={character} data-kind={kind} data-large={large ? '' : undefined} style={{ fontWeight: /[A-Z0-9]/.test(character) ? first : second, '--tone': tone > .8 ? '15%' : '7%' } as CSSProperties}>{character}</span>
      })}
    </div>
  )
}
