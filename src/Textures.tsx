import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

/** A pattern: its background, the colour of the lines, and another drawing than the one that all of them share. */
export type Texture = { fill: string; ink: string; pattern?: ReactNode }

/** Where a photo in the colours of the brand is. */
export type Photo = string

/** The size of the drawing that the patterns share. Each of them shows the middle of its part. A pattern of its own is drawn on a square of `part`. */
export const [part, tall] = [480, 560]

/** How many squares there are, and the order in which they change, so it does not read as a wave. */
const squares = 4
const turns = [0, 3, 2, 1]

/** The patterns of a project, as they are on its prints and screens, and photos, in four squares that change in turn.
    The list has a pattern, a photo, a pattern and a photo first, and then those that wait, a photo first. So every pattern makes way for a photo and the other way around. */
export default function Textures({ textures, pattern, label }: { textures: (Texture | Photo)[]; /** Drawn on a strip as wide as all the parts, in `currentColor`. */ pattern?: ReactNode; label: string }) {
  const grid = useRef<HTMLDivElement>(null)
  /** What every square shows, what it showed before, which the new one pushes out, and whether that goes up. */
  const [shown, setShown] = useState<{ now: number; before?: number; up?: boolean }[]>(() => Array.from({ length: squares }, (_, now) => ({ now })))

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let timer = 0
    let turn = 0
    const now = Array.from({ length: squares }, (_, index) => index)
    const waiting = textures.map((_, index) => index).slice(squares)
    /** Loads the next photo ahead of its turn. */
    const load = () => {
      const next = textures[waiting[0]]
      const photo = new Image()
      if (typeof next === 'string') photo.src = next
      return photo
    }
    let photo: HTMLImageElement
    const observer = new IntersectionObserver(([{ isIntersecting }]) => {
      clearInterval(timer)
      if (!isIntersecting) return
      photo = load()
      timer = window.setInterval(() => {
        if (photo.src && !photo.complete) return
        const square = turns[turn % squares]
        // Down and up in turn, and the other way around the next time in the same square.
        const up = (turn + Math.floor(turn / squares)) % 2 === 1
        turn++
        const [before, next] = [now[square], waiting.shift()!]
        now[square] = next
        waiting.push(before)
        setShown((all) => all.map((one, index) => index === square ? { now: next, before, up } : one))
        photo = load()
      }, 800)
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
      {shown.map(({ now, before, up }, square) => (
        <div key={square} style={{ '--from': up ? '100%' : '-100%' } as CSSProperties}>
          {before !== undefined && <div key={before} className="texture-old">{draw(before)}</div>}
          <div key={now} className={before === undefined ? undefined : 'texture-new'}>{draw(now)}</div>
        </div>
      ))}
    </div>
  )
}
