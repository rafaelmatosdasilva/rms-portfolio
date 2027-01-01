import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

/** A pattern: its background, the colour of the lines, and another drawing than the one that all of them share. */
export type Texture = { fill: string; ink: string; pattern?: ReactNode }

/** Where a photo in the colours of the brand is. */
export type Photo = string

/** The size of the drawing that the patterns share. Each of them shows the middle of its part. A pattern of its own is drawn on a square of `part`. */
export const [part, tall] = [480, 560]

/** How many squares there are, and the pairs that change together: a pattern and a photo, so there are always two of each. */
const squares = 4
const pairs = [[0, 3], [2, 1]]

/** The patterns of a project, as they are on its prints and screens, and photos, in four squares that change two at a time, one up and the other down a little later.
    The list has a pattern, a photo, a pattern and a photo first, and then those that wait, a photo first. So every pattern makes way for a photo and the other way around. */
export default function Textures({ textures, pattern, label }: { textures: (Texture | Photo)[]; /** Drawn on a strip as wide as all the parts, in `currentColor`. */ pattern?: ReactNode; label: string }) {
  const grid = useRef<HTMLDivElement>(null)
  /** What every square shows, what it showed before, which the new one pushes out, whether that goes up, and whether it is the second one of its pair. */
  const [shown, setShown] = useState<{ now: number; before?: number; up?: boolean; second?: boolean }[]>(() => Array.from({ length: squares }, (_, now) => ({ now })))

  useEffect(() => {
    // With only four of them there is nothing to change.
    if (textures.length <= squares || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let timer = 0
    let turn = 0
    const now = Array.from({ length: squares }, (_, index) => index)
    const waiting = textures.map((_, index) => index).slice(squares)
    /** Loads the next photo ahead of its turn. It is one of the next two. */
    const load = () => {
      const photo = new Image()
      photo.src = waiting.slice(0, 2).map((index) => textures[index]).find((next) => typeof next === 'string') ?? ''
      return photo
    }
    let photo: HTMLImageElement
    const observer = new IntersectionObserver(([{ isIntersecting }]) => {
      clearInterval(timer)
      if (!isIntersecting) return
      photo = load()
      timer = window.setInterval(() => {
        if (!photo.complete) return
        const changes = new Map(pairs[turn % 2].map((square, index) => {
          const [before, next] = [now[square], waiting.shift()!]
          now[square] = next
          waiting.push(before)
          // The other way around the next time in the same square.
          return [square, { now: next, before, up: (Math.floor(turn / 2) + index) % 2 === 1, second: index === 1 }]
        }))
        turn++
        setShown((all) => all.map((one, square) => changes.get(square) ?? one))
        photo = load()
      }, 2400)
    })
    observer.observe(grid.current!)
    return () => {
      observer.disconnect()
      clearInterval(timer)
    }
  }, [textures])

  const draw = (index: number) => {
    const texture = textures[index]
    if (typeof texture === 'string') return <img src={texture} width={720} height={720} alt="" loading="lazy" decoding="async" />
    const { fill, ink, pattern: own } = texture
    return <svg viewBox={`${own ? 0 : index % squares * part} ${own ? 0 : (tall - part) / 2} ${part} ${part}`} style={{ background: fill, color: ink }}>{own ?? pattern}</svg>
  }

  return (
    <div ref={grid} className="textures" role="img" aria-label={label}>
      {shown.map(({ now, before, up, second }, square) => (
        <div key={square} style={{ '--from': up ? '100%' : '-100%', '--wait': second ? '300ms' : '0ms' } as CSSProperties}>
          {before !== undefined && <div key={before} className="texture-old">{draw(before)}</div>}
          <div key={now} className={before === undefined ? undefined : 'texture-new'}>{draw(now)}</div>
        </div>
      ))}
    </div>
  )
}
