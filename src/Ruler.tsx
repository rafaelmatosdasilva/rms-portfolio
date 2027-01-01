import type { CSSProperties, ReactNode } from 'react'

/** The one control for everything that goes from one thing to another: a line with a mark for each step, its name below it, and a point
    to drag. The step that the point is on goes in `--place`, from 0, on the ruler or anything around it. */
export default function Ruler({ count, children }: { count: number; /** A name for each step, as spans or buttons. */ children: ReactNode }) {
  return <div className="ruler" style={{ '--count': count } as CSSProperties}><i />{children}</div>
}

/** The step of the ruler below the pointer, with what is in between. */
export function stepAt(ruler: Element, x: number, count: number) {
  const { left, width } = ruler.getBoundingClientRect()
  return Math.min(Math.max((x - left) / width * count - .5, 0), count - 1)
}
