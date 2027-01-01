import { useEffect, useRef, type CSSProperties } from 'react'
import { Lettering } from './Lettering'

/** One letter as a path in a box of 600 by 600, in all the weights that the project uses. */
export type Letter = {
  character: string
  /** The commands of the path, such as MQQZ. They are the same in every weight, and only the numbers change. */
  commands: string
  /** Which of its points are drawn, counted from the start of the path. */
  points: number[]
  weights: Record<number, number[]>
}

export type Mosaic = {
  /** Where the blocks go, so that the projects do not all look the same: the main colour on the left or on the right. */
  arrangement: 'left' | 'right'
  /** The letter drawn as an outline with its points. It is not among the characters. */
  letter: Letter
  /** The weight of the capitals and figures, and the one of everything else. */
  weights: [number, number]
  /** Its letters are always among the characters, in a coloured box. */
  brand: string
  /** Any number. It decides which characters there are, in which order and which are large, so every project needs its own. */
  seed: number
}

const counts: Record<string, number> = { M: 1, L: 1, Q: 2, C: 3, Z: 0 }

const pathOf = (commands: string, numbers: number[]) => {
  let at = 0
  return [...commands].map(command => command + numbers.slice(at, at += counts[command] * 2).map(value => value.toFixed(1)).join(' ')).join('')
}

/** How long it stays in one weight, and how long it takes to get to the next, in milliseconds. */
const [rest, change] = [1100, 1300]

/** A letter of the typeface over its points. It gets heavier and lighter, through the weights of the project only. */
export function Outline({ letter: { commands, points, weights }, weight, token }: { letter: Letter; weight: number; token: string }) {
  const root = useRef<SVGSVGElement>(null)
  const label = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const svg = root.current!
    const steps = Object.keys(weights).map(Number)
    if (steps.length < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Up to the heaviest and back.
    const order = [...steps, ...steps.slice(1, -1).reverse()]
    const first = order.indexOf(weight)
    const path = svg.querySelector('path')!
    const handles = svg.querySelectorAll('rect')
    let frame = 0
    let time = 0
    let last = 0

    const draw = (now: number) => {
      // It goes on where it was after it was out of view.
      time += Math.min(Math.max(now - last, 0), 50)
      last = now
      const step = Math.floor(time / (rest + change))
      const part = Math.max(0, time % (rest + change) - rest) / change
      const eased = part * part * (3 - 2 * part)
      const [from, to] = [order[(first + step) % order.length], order[(first + step + 1) % order.length]]
      const numbers = weights[from].map((value, index) => value + (weights[to][index] - value) * eased)
      path.setAttribute('d', pathOf(commands, numbers))
      points.forEach((point, index) => {
        handles[index].setAttribute('x', `${numbers[point * 2] - 7}`)
        handles[index].setAttribute('y', `${numbers[point * 2 + 1] - 7}`)
      })
      label.current!.textContent = `${Math.round(from + (to - from) * eased)}`
      frame = requestAnimationFrame(draw)
    }
    const view = new IntersectionObserver(([{ isIntersecting }]) => {
      cancelAnimationFrame(frame)
      if (!isIntersecting) return
      last = performance.now()
      frame = requestAnimationFrame(draw)
    })
    view.observe(svg)
    return () => {
      view.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [commands, points, weights, weight])

  const numbers = weights[weight]
  return (
    <>
      <p className="guide-step"><span>{token}-</span><b>font-weight</b><span ref={label}>{weight}</span></p>
      <svg ref={root} className="mosaic-letter" viewBox="60 30 480 540" aria-hidden>
        <path d={pathOf(commands, numbers)} />
        {points.map(point => <rect key={point} x={numbers[point * 2] - 7} y={numbers[point * 2 + 1] - 7} width="14" height="14" />)}
      </svg>
    </>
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

const pickCharacters = (seed: number, brand: string, drawn: string, count: number) => {
  const shuffle = (list: string[], turn: number) => list.map((character, index) => ({ character, place: noise(index, seed + turn) })).sort((a, b) => a.place - b.place).map(({ character }) => character)
  const letters = [...new Set(brand)].filter(character => character !== drawn)
  const others = shuffle(pool.filter(character => character !== drawn && !letters.includes(character)), 11)
  return shuffle([...letters, ...others.slice(0, count - letters.length)], 23)
}

/** Some characters of the typeface. Some have a darker or lighter box behind, without a pattern, always in the neutral colours of the project. */
export function Characters({ family, mosaic: { brand, letter, seed, weights: [first, second] } }: { family: string; mosaic: Mosaic }) {
  const large = pickLarge(seed)
  const count = cells - 3 * large.length
  const beside = firstColumn(large, count)
  return (
    <div className="mosaic-characters" aria-hidden>
      {pickCharacters(seed, brand, letter.character, count).map((character, index) => {
        const tone = noise(index, seed + 7)
        // The box of the outline is dark, so the ones that touch it are always lighter.
        const kind = brand.includes(character) ? 'main' : tone > .93 ? 'light' : tone > .6 || beside.has(index) ? 'tint' : tone < .3 ? 'low' : undefined
        const weight = /[A-Z0-9]/.test(character) ? first : second
        return <span key={character} data-kind={kind} data-large={large.includes(index) ? '' : undefined} style={{ fontWeight: weight, '--tone': tone > .8 || (beside.has(index) && tone < .3) ? '15%' : '7%' } as CSSProperties}><Lettering family={family} weight={weight}>{character}</Lettering></span>
      })}
    </div>
  )
}
