import { useId, type ReactNode } from 'react'

/** The frame that the brand artwork is drawn on. It fills its box as a photo would.
    Construction drawings keep the light grey, and only the finished logo takes the brand colour.
    `raise` moves a tall logo up, clear of the handle of Compare. */
export function LogoFrame({ color = '#c8c8c8', raise = 0, children }: { color?: string; raise?: number; children: ReactNode }) {
  return <svg aria-hidden className="absolute inset-0 size-full" viewBox={`0 ${raise} 1920 1080`} preserveAspectRatio="xMidYMid slice" style={{ color }}>{children}</svg>
}

const round = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round' } as const

/** Lines of the same width with round ends. */
export function Strokes({ lines, width }: { lines: string[]; width: number }) {
  return <g {...round} strokeWidth={width}>{lines.map(d => <path key={d} d={d} />)}</g>
}

/** The edge of those lines, as one shape. */
export function OutlinedStrokes({ lines, width, edge }: { lines: string[]; width: number; edge: number }) {
  const id = useId()
  return (
    <>
      <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080">
        <rect width="1920" height="1080" fill="#fff" />
        <g color="#000"><Strokes lines={lines} width={width - edge * 2} /></g>
      </mask>
      <g mask={`url(#${id})`}><Strokes lines={lines} width={width} /></g>
    </>
  )
}

/** The edge of a filled shape, drawn inside it. */
export function OutlinedShape({ d, edge }: { d: string; edge: number }) {
  const id = useId()
  return (
    <>
      <clipPath id={id}><path d={d} /></clipPath>
      <path d={d} fill="none" stroke="currentColor" strokeWidth={edge * 2} clipPath={`url(#${id})`} />
    </>
  )
}

/** How thick an outline is on the drawing, so that every logo ends up with the same outline on the page.
    `zoom` is the one given to Compare, and `width` is how much of the drawing its frame shows. */
export const edgeAt = (zoom: number, width = 1920) => .0018 * width / zoom

/** The construction grid. Every line on it has the same thickness and the same grey (see .logo-grid in index.css).
    The vertical lines fade out at the top and bottom of the part that shows, which depends on the `zoom` given to Compare. */
export function Grid({ x = [], y = [], zoom, raise = 0, diagonals, circles }: { x?: number[]; y?: number[]; zoom: number; raise?: number; diagonals?: ReactNode; circles?: ReactNode }) {
  const id = useId()
  const middle = 540 + raise
  const reach = 540 / zoom
  return (
    <g className="logo-grid">
      <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={middle - reach} y2={middle + reach}>
        {[[0, 0], [.35, 1], [.65, 1], [1, 0]].map(([offset, opacity]) => <stop key={offset} offset={offset} stopColor="#fff" stopOpacity={opacity * .22} />)}
      </linearGradient>
      {x.map(value => <path key={`x${value}`} d={`M${value} 0V1200`} style={{ stroke: `url(#${id})` }} />)}
      {y.map(value => <path key={`y${value}`} d={`M0 ${value}H1920`} />)}
      {diagonals}
      {circles && <g strokeDasharray="8 8">{circles}</g>}
    </g>
  )
}

/** The registered mark. `edge` is for the construction drawings, where it has to match the outlines. */
export function Registered({ x, y, edge }: { x: number; y: number; edge?: number }) {
  return (
    <g {...round} strokeWidth={edge ?? 5.6} transform={`translate(${x} ${y})`}>
      <circle r={edge ? 27.8 : 25.2} strokeWidth={edge ?? 9.4} />
      <path d={edge ? 'M-6.6 11V-10.6H1.2A6.4 6.4 0 0 1 1.2 2.2H-6.6M1.6 2.2L7.6 11' : 'M-5.1 8.3V-8H.6A4.9 4.9 0 0 1 .6 1.8H-5.1M1.1 1.8L5.8 8.3'} />
    </g>
  )
}

/** The same for the logos that have their own letters in the mark. */
export function Mark({ d, edge = 3.2 }: { d: string; edge?: number }) {
  return <path {...round} strokeWidth={edge} d={d} />
}
