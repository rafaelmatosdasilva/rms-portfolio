import type { CSSProperties, ReactNode } from 'react'

/** How much of each ring shows, from the one behind the photo to the last one. */
const fades = [.24, .17, .1, .05, 0]
/** The rings have the line and the distance of the ECO logo, with the photo as its centre. Every ring goes on where the next one was. */
const step = 74.8
const rings = fades.slice(1).map((faded, index) => ({ from: 75 + step * index, to: 75 + step * (index + 1), shown: fades[index], faded }))

/** Lets the photo of a quote send out rings in the colour of its project while the page scrolls (see index.css). */
export default function QuoteEcho({ children }: { children: ReactNode }) {
  return (
    <div className="quote-echo">
      <svg aria-hidden viewBox="-91.5 -91.5 183 183">
        {rings.map(({ from, to, shown, faded }) => <circle key={from} r={from} opacity={shown} style={{ '--from': `${from}px`, '--to': `${to}px`, '--shown': shown, '--faded': faded } as CSSProperties} />)}
      </svg>
      {children}
    </div>
  )
}
