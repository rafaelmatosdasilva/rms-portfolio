import { useId, type ReactNode } from 'react'

/** The frame that the brand artwork is drawn on. All of it stays in view, and on a wide and low frame the lines run on to the sides.
    `width` is the part of the drawing to show, around its centre.
    Construction drawings keep the light grey, and only the finished logo takes the brand colour. */
export function LogoFrame({ color = '#c8c8c8', width = 1920, children }: { color?: string; width?: number; children: ReactNode }) {
  return <svg aria-hidden className="absolute inset-0 size-full overflow-visible" viewBox={`${960 - width / 2} 0 ${width} 1080`} style={{ color }}>{children}</svg>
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
    `zoom` is the one given to Compare. */
export const edgeAt = (zoom: number) => 3.456 / zoom

/** The construction grid. Every line on it has the same thickness and the same grey (see .logo-grid in index.css).
    The vertical and diagonal lines fade out at the top and bottom of the part that shows, which depends on the `zoom` given to Compare.
    Diagonals that stay inside the frame fade at their own ends instead: `across` is where they start and stop. */
export function Grid({ x = [], y = [], zoom, diagonals, dashedDiagonals, across, circles }: { x?: number[]; y?: number[]; zoom: number; diagonals?: string; dashedDiagonals?: string; across?: [number, number]; circles?: ReactNode }) {
  const id = useId()
  const reach = 540 / zoom
  const fade = { stroke: `url(#${id})` }
  const stops = [[0, 0], [.35, 1], [.65, 1], [1, 0]].map(([offset, opacity]) => <stop key={offset} offset={offset} stopColor="#fff" stopOpacity={opacity * .22} />)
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
