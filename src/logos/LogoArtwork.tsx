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

/** The construction grid. Everything on it stays grey, so that the colour is on the logo. */
export function Grid({ x = [], y = [], diagonals, circles }: { x?: number[]; y?: number[]; diagonals?: ReactNode; circles: ReactNode }) {
  const id = useId()
  return (
    <g fill="none" stroke="#fff">
      <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="1080">
        <stop offset="0" stopColor="#fff" stopOpacity="0" />
        <stop offset=".34" stopColor="#fff" />
        <stop offset=".66" stopColor="#fff" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      <path d={y.map(value => `M0 ${value}H1920`).join('')} strokeOpacity=".2" />
      <g fill={`url(#${id})`} stroke="none" opacity=".24">{x.map(value => <rect key={value} x={value} width="1.2" height="1080" />)}</g>
      {diagonals && <g stroke={`url(#${id})`} strokeOpacity=".24" strokeWidth="1.2">{diagonals}</g>}
      <g strokeOpacity=".5" strokeWidth="1.4" strokeDasharray="8 8">{circles}</g>
    </g>
  )
}

/** The registered mark. `thin` is for the construction drawings, where it has to match the outlines. */
export function Registered({ x, y, thin }: { x: number; y: number; thin?: boolean }) {
  return (
    <g {...round} strokeWidth={thin ? 4 : 5.6} transform={`translate(${x} ${y})`}>
      <circle r={thin ? 27.8 : 25.2} strokeWidth={thin ? 4 : 9.4} />
      <path d={thin ? 'M-6.6 11V-10.6H1.2A6.4 6.4 0 0 1 1.2 2.2H-6.6M1.6 2.2L7.6 11' : 'M-5.1 8.3V-8H.6A4.9 4.9 0 0 1 .6 1.8H-5.1M1.1 1.8L5.8 8.3'} />
    </g>
  )
}

/** The same for the logos that have their own letters in the mark. */
export function Mark({ d, thin }: { d: string; thin?: boolean }) {
  return <path {...round} strokeWidth={thin ? 2 : 3.2} d={d} />
}
