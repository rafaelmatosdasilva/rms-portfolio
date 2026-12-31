import { useId, type CSSProperties, type ReactNode } from 'react'

/** The frame that the brand artwork is drawn on. All of it stays in view, and on a wide and low frame the lines run on to the sides.
    Construction drawings keep the light grey, and only the finished logo takes the brand colour. */
export function LogoFrame({ color = '#c8c8c8', children }: { color?: string; children: ReactNode }) {
  return <svg aria-hidden className="absolute inset-0 size-full overflow-visible" viewBox="0 0 1920 1080" style={{ color }}>{children}</svg>
}

const round = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round' } as const

/** `--line` on the drawing. Compare.tsx sets `--unit` to the size of one unit of the drawing on the page, so an outline has the
    thickness of every other line on the site, whatever the size of the logo. */
const line = 'var(--line) / var(--unit, 1)'

/** Lines of the same width with round ends. */
export function Strokes({ lines, width }: { lines: string[]; width: number | string }) {
  return <g {...round} style={{ strokeWidth: width }}>{lines.map(d => <path key={d} d={d} />)}</g>
}

/** The edge of those lines, as one shape. */
export function OutlinedStrokes({ lines, width }: { lines: string[]; width: number }) {
  const id = useId()
  return (
    <>
      <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080">
        <rect width="1920" height="1080" fill="#fff" />
        <g color="#000"><Strokes lines={lines} width={`calc(${width}px - 2 * ${line})`} /></g>
      </mask>
      <g mask={`url(#${id})`} data-trace><Strokes lines={lines} width={width} /></g>
    </>
  )
}

/** The closed lines of a shape, from left to right: every letter, and every hole in one. */
const contours = (d: string) => d.split(/(?=M)/).sort((a, b) => parseFloat(a.slice(1)) - parseFloat(b.slice(1)))

/** The edge of a filled shape, drawn inside it. A `thin` shape is hardly wider than the line itself, so its edges close up into one. */
export function OutlinedShape({ d, thin }: { d: string; thin?: boolean }) {
  const id = useId()
  return (
    <>
      <clipPath id={id}><path d={d} /></clipPath>
      <g fill="none" stroke="currentColor" style={{ strokeWidth: `calc(${thin ? 4 : 2} * ${line})` }} clipPath={`url(#${id})`} data-trace>
        {contours(d).map(contour => <path key={contour} d={contour} />)}
      </g>
    </>
  )
}

/** The construction grid. Every line on it has the same thickness and the same grey (see .logo-grid in index.css).
    The vertical and diagonal lines fade out at the top and bottom of the part that shows, which depends on the `zoom` given to Compare.
    Diagonals that stay inside the frame fade at their own ends instead: `across` is where they start and stop. */
export function Grid({ x = [], y = [], zoom, diagonals, dashedDiagonals, across, circles }: { x?: number[]; y?: number[]; zoom: number; diagonals?: string; dashedDiagonals?: string; across?: [number, number]; circles?: ReactNode }) {
  const id = useId()
  const reach = 540 / zoom
  const fade = { stroke: `url(#${id})` }
  const stops = [[0, 0], [.35, 1], [.65, 1], [1, 0]].map(([offset, opacity]) => <stop key={offset} offset={offset} stopColor="#fff" stopOpacity={opacity} />)
  return (
    <g className="logo-grid">
      <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={540 - reach} y2={540 + reach}>{stops}</linearGradient>
      {across && <linearGradient id={`${id}across`} gradientUnits="userSpaceOnUse" x1={across[0]} x2={across[1]} y1="0" y2="0">{stops}</linearGradient>}
      {x.map(value => <path key={`x${value}`} d={`M${value} 0V1200`} style={fade} />)}
      {y.map(value => <path key={`y${value}`} d={`M-1920 ${value}H3840`} />)}
      {diagonals && <path d={diagonals} style={across ? { stroke: `url(#${id}across)` } : fade} />}
      {dashedDiagonals && <path d={dashedDiagonals} style={fade} strokeDasharray="8 8" />}
      {circles && <g strokeDasharray="8 8">{circles}</g>}
    </g>
  )
}

/** The registered mark. Construction drawings show it as an `outline`, which stays inside the finished mark. */
export function Registered({ x, y, outline }: { x: number; y: number; outline?: boolean }) {
  return (
    <g {...round} data-trace style={{ strokeWidth: outline ? `calc(${line})` : 5.6 }} transform={`translate(${x} ${y})`}>
      <circle r="25.2" style={outline ? { r: `calc(29.9px - ${line} / 2)` } as CSSProperties : { strokeWidth: 9.4 }} />
      <path d="M-5.1 8.3V-8H.6A4.9 4.9 0 0 1 .6 1.8H-5.1M1.1 1.8L5.8 8.3" />
    </g>
  )
}

/** The same for the logos that have their own letters in the mark. */
export function Mark({ d, outline }: { d: string; outline?: boolean }) {
  return <g {...round} style={{ strokeWidth: outline ? `calc(${line})` : 3.2 }} data-trace><path d={d} /></g>
}
