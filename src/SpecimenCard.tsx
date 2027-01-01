import { useEffect, useRef, useState, type ComponentType, type CSSProperties } from 'react'
import Ruler from './Ruler'
import { clamp, ease, useStates } from './states'
import type { Color, TextStyle } from './StateCard'

/** What a specimen is drawn with. All of it comes from the tokens that the sheet shows above it. */
export type Dress = {
  main: string
  surface: string
  ground: string
  ink: string
  font: string
  display: TextStyle
  heading: TextStyle
  body: TextStyle
  icons: Record<string, string>
}

/** A token at the end of a line from the part that it is for. */
type Callout = {
  token: 'main' | 'surface' | 'ground' | 'display' | 'heading' | 'body' | 'icon'
  /** The name of the icon. */
  name?: string
  side: 'left' | 'right'
  /** How far down the card, and how far the line goes into it, in units of the drawing. */
  y: number
  into?: number
  /** The line is on the main colour. */
  over?: boolean
  /** Where it goes on narrow screens, above or below the card. The others are not there. */
  narrow?: 'top' | 'bottom'
  /** The states that it is for, when not all. */
  only?: number[]
}

/** A real component of the project, drawn in a box of 557 by 552. `at` is the state, with everything in between on the way to the next. */
export type Drawn = { names: string[]; Drawing: ComponentType<{ at: number } & Dress>; callouts: Callout[]; /** It brings its own shape instead of a card. */ bare?: boolean; /** The colour of the card, when it is not the secondary one. */ card?: string }

const duration = 700

/** The component of a project, large, with its states on a ruler and the tokens it is made of, in Mode Dark as the rest of the page. */
export default function SpecimenCard({ names, Drawing, callouts, bare, card, label, main, surface, ground, corner, ...dress }: Drawn & Omit<Dress, 'main' | 'surface' | 'ground'> & { label: string; main: Color; surface: Color; ground: Color; corner: string }) {
  const [at, setAt] = useState(0)
  const shown = useRef(0)
  const moving = useRef(0)
  useEffect(() => () => cancelAnimationFrame(moving.current), [])
  const { root, current, pick } = useStates(names.length, index => {
    cancelAnimationFrame(moving.current)
    const from = shown.current
    const began = performance.now()
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const move = (time: number) => {
      const part = still ? 1 : clamp((time - began) / duration, 1)
      shown.current = from + (index - from) * ease(part)
      setAt(shown.current)
      if (part < 1) moving.current = requestAnimationFrame(move)
    }
    move(began)
  })

  const colors = { main, surface, ground }
  const note = ({ token, name }: Callout) => {
    if (token === 'icon') return { token: name!, value: 'Icon' }
    if (token === 'main' || token === 'surface' || token === 'ground') return { token: colors[token].token, value: `Mode Dark ${colors[token].dark}` }
    return dress[token]
  }

  return (
    <div ref={root} className="state" role="group" aria-label={label} style={{ '--ground': `var(${ground.token})`, '--card': card ?? `var(${surface.token})`, '--ink': dress.ink, '--corner': corner } as CSSProperties}>
      <div className="state-stage">
        <div className="state-card">
          <div className="state-box" data-bare={bare ? '' : undefined}>
            <svg viewBox="0 0 557 552" style={{ fontFamily: dress.font }} aria-hidden><Drawing at={at} main={main.dark} surface={card ?? surface.dark} ground={ground.dark} {...dress} /></svg>
          </div>
          <div aria-hidden>
            {callouts.map(callout => {
              const { token, value } = note(callout)
              return <p key={callout.side + callout.y} className="state-note" data-side={callout.side} data-short={callout.token === 'ground' && !callout.into ? '' : undefined} data-free data-narrow={callout.narrow} data-over={callout.over ? '' : undefined} data-off={callout.only && !callout.only.includes(current) ? '' : undefined} style={{ '--y': callout.y, '--into': callout.into ?? 0 } as CSSProperties}>{token}<small>{value}</small></p>
            })}
          </div>
        </div>
      </div>
      <div className="state-row">
        <Ruler count={names.length}>
          {names.map((name, index) => <button key={name} type="button" aria-pressed={index === current} data-current={index === current ? '' : undefined} onClick={() => pick(index)}>{name}</button>)}
        </Ruler>
      </div>
    </div>
  )
}
