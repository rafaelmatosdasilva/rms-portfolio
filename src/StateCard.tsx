import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Lettering } from './Lettering'
import Ruler from './Ruler'
import { clamp, ease, useStates } from './states'

/** One state of the component: what it reads, and what it says when that is not good. */
export type State = {
  /** Short, for the ruler. */
  name: string
  label: [string, string]
  value: number
  unit: string
  /** The colours of the scale, and the one that the value is on. */
  scale: string[]
  at: number
  action: string
  /** Opens the red head with the icon and the message. */
  alert?: boolean
  icon: string
  title: string
  message: [string, string]
}

export type Specimen = { states: State[] }

/** A text style of the sheet: its token, what it stands for, and its values. */
export type TextStyle = { token: string; value: string; size: number; weight: number }
export type Color = { token: string; dark: string }

/** Everything but the states comes from the tokens that the sheet shows above it, so the two can never say something different. */
type StateCardProps = Specimen & {
  /** Read out by screen readers. */
  label: string
  icons: Record<string, string>
  /** The colours of the head, the card and what is behind it. */
  main: Color
  surface: Color
  ground: Color
  /** The colour of the texts. */
  ink: string
  /** The styles of the value, the title, the rest and the buttons. */
  display: TextStyle
  heading: TextStyle
  body: TextStyle
  action: TextStyle
  /** The CSS family of the texts. */
  font: string
  corner: string
}

const duration = 700

/** A real component of the project, large, with the tokens it is made of, in Mode Dark as the rest of the page. A ruler goes through its
    states, and it moves with the scroll until someone takes it, as in Compare.tsx. */
export default function StateCard({ states, label, icons, main, surface, ground, ink, display, heading, body, action, font, corner }: StateCardProps) {
  /** What the card shows on the way from one state to the next. */
  const [reading, setReading] = useState({ value: states[0].value, at: states[0].at })
  /** The state that the head belongs to. It keeps its text while it goes away. */
  const [headed, setHeaded] = useState(0)
  const counting = useRef(0)
  useEffect(() => () => cancelAnimationFrame(counting.current), [])
  const { root, current, pick } = useStates(states.length, (index, before) => {
    const [from, to] = [states[before], states[index]]
    const same = from.scale === to.scale
    if (to.alert || same) setHeaded(index)
    cancelAnimationFrame(counting.current)
    const began = performance.now()
    const count = (time: number) => {
      const part = !same || matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : clamp((time - began) / duration, 1)
      const done = ease(part)
      setReading({ value: Math.round(from.value + (to.value - from.value) * done), at: Math.round(from.at + (to.at - from.at) * done) })
      if (part < 1) counting.current = requestAnimationFrame(count)
    }
    count(began)
  })

  const state = states[current]
  const head = states[headed]
  const note = ({ token, value }: { token: string; value: string }) => <>{token}<small>{value}</small></>

  const write = (text: string, { weight }: TextStyle, tracking?: number) => <Lettering family={font} weight={weight} tracking={tracking}>{text}</Lettering>
  /** Short texts are in capitals. */
  const capitals = (text: string, style: TextStyle) => write(text.toUpperCase(), style)

  const color = ({ token, dark }: Color) => note({ token, value: `Dark ${dark}` })

  return (
    <div ref={root} className="state" role="group" aria-label={label} style={{ '--main': `var(${main.token})`, '--ground': `var(${ground.token})`, '--card': `var(${surface.token})`, '--ink': ink, '--corner': corner, '--font': font,
      '--display': display.size, '--display-weight': display.weight, '--heading': heading.size, '--heading-weight': heading.weight, '--body': body.size, '--body-weight': body.weight, '--action': action.size, '--action-weight': action.weight } as CSSProperties}>
      <div className="state-stage">
        <div className="state-card" data-alert={state.alert ? '' : undefined} style={{ '--mark': state.at } as CSSProperties}>
          <div className="state-box">
            <div className="state-head">
              <svg viewBox="7 7 34 34" aria-hidden><circle cx="24" cy="24" r="17" /><path d={icons[head.icon]} /></svg>
              <strong><span>{capitals(head.title, heading)}</span><i /></strong>
            </div>
            <p className="state-name">{capitals(state.label[0], body)}<br />{capitals(state.label[1], body)}</p>
            <p className="state-value" style={{ color: state.scale[reading.at] }}><i />{write(`${reading.value}${state.unit}`, display, -.03)}</p>
            <div className="state-scale"><p>{state.scale.map(value => <i key={value} style={{ background: value }} />)}</p><svg viewBox="0 0 26 13" aria-hidden><path d="M13 0L26 13H0z" /></svg></div>
            <p className="state-action"><b>{capitals(state.action, action)}</b><i /></p>
            <p className="state-message"><span>{write(head.message[0], body)}<br />{write(head.message[1], body)}</span><i /></p>
            <p className="state-done"><b>{capitals('Done', action)}</b></p>
          </div>
          <div aria-hidden>
            <p className="state-note" data-side="left" data-for="main">{color(main)}</p>
            <p className="state-note" data-side="left" data-for="value">{note(display)}</p>
            <p className="state-note" data-side="left" data-for="ground">{color(ground)}</p>
            <p className="state-note" data-side="left" data-for="surface">{color(surface)}</p>
            <p className="state-note" data-side="right" data-for="icon">{note({ token: head.icon, value: 'Icon' })}</p>
            <p className="state-note" data-side="right" data-for="heading">{note(heading)}</p>
            <p className="state-note" data-side="right" data-for="message">{note(body)}</p>
            <p className="state-note" data-side="right" data-for="action">{note(action)}</p>
            <p className="state-note" data-side="right" data-for="surface-right">{color(surface)}</p>
          </div>
        </div>
      </div>
      <div className="state-row">
        <Ruler count={states.length}>
          {states.map(({ name }, index) => <button key={name} type="button" aria-pressed={index === current} data-current={index === current ? '' : undefined} onClick={() => pick(index)}>{name}</button>)}
        </Ruler>
      </div>
    </div>
  )
}
