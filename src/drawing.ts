/** What the drawings of the guides share. */

/** A pixel of a text style, in units of a specimen. */
export const pixel = 1.35

const parse = (color: string) => [1, 3, 5].map(index => parseInt(color.slice(index, index + 2), 16))
const split = (at: number, length: number) => { const from = Math.min(Math.floor(at), length - 1); return [from, Math.min(from + 1, length - 1), at - from] as const }

/** The value at a state, or in between two of them. */
export function between(values: number[], at: number) {
  const [from, to, part] = split(at, values.length)
  return values[from] + (values[to] - values[from]) * part
}

export function blend(colors: string[], at: number) {
  const [from, to, part] = split(at, colors.length)
  const [a, b] = [parse(colors[from]), parse(colors[to])]
  return `rgb(${a.map((value, index) => Math.round(value + (b[index] - value) * part)).join(' ')})`
}

/** How much a text of a state is there: it is gone halfway to the next. */
export const presence = (index: number, at: number) => Math.max(0, 1 - Math.abs(at - index) * 2)
