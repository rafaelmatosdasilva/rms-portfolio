import { useEffect, useRef, useState, type CSSProperties } from 'react'
import Ruler, { stepAt } from './Ruler'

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
type TextStyle = { token: string; value: string; size: number; weight: number }
type Color = { token: string; dark: string }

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

const clamp = (value: number, max: number) => Math.min(Math.max(value, 0), max)
const ease = (part: number) => part < .5 ? 4 * part ** 3 : 1 - (2 - 2 * part) ** 3 / 2
const duration = 700

/** A real component of the project, large, with the tokens it is made of, in Mode Dark as the rest of the page. A ruler goes through its
    states, and it moves with the scroll until someone takes it, as in Compare.tsx. */
export default function StateCard({ states, label, icons, main, surface, ground, ink, display, heading, body, action, font, corner }: StateCardProps) {
  const root = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(0)
  /** What the card shows on the way from one state to the next. */
  const [reading, setReading] = useState({ value: states[0].value, at: states[0].at })
  /** The state that the head belongs to. It keeps its text while it goes away. */
  const [headed, setHeaded] = useState(0)
  const now = useRef(0)
  const own = useRef<{ pick: (index: number) => void }>(undefined)

  useEffect(() => {
    const element = root.current!
    const ruler = element.querySelector('.ruler')!
    const events = new AbortController()
    const { signal } = events
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let counting = 0
    let taken = false

    const go = (index: number) => {
      const from = states[now.current]
      const to = states[index]
      if (from === to) return
      const same = from.scale === to.scale
      now.current = index
      setCurrent(index)
      if (to.alert || same) setHeaded(index)
      cancelAnimationFrame(counting)
      const began = performance.now()
      const count = (time: number) => {
        const part = still || !same ? 1 : clamp((time - began) / duration, 1)
        const done = ease(part)
        setReading({ value: Math.round(from.value + (to.value - from.value) * done), at: Math.round(from.at + (to.at - from.at) * done) })
        if (part < 1) counting = requestAnimationFrame(count)
      }
      count(began)
    }
    const point = (place: number) => element.style.setProperty('--place', String(place))
    const stop = () => {
      taken = true
      delete element.dataset.held
    }
    const pick = (index: number) => {
      stop()
      go(index)
      point(index)
    }
    own.current = { pick }

    // A drag follows the hand at once, and a press makes the handle go there.
    const place = (event: PointerEvent) => stepAt(ruler, event.clientX, states.length)
    let start: { x: number; moved: boolean } | undefined
    element.addEventListener('pointerdown', event => {
      if (!event.button && (event.target as Element).closest('.state-row')) start = { x: event.clientX, moved: false }
    }, { signal })
    element.addEventListener('pointermove', event => {
      if (!start || (!start.moved && Math.abs(event.clientX - start.x) < 5)) return
      if (!start.moved) {
        start.moved = true
        element.setPointerCapture(event.pointerId)
        stop()
        element.dataset.held = ''
      }
      point(place(event))
      go(Math.round(place(event)))
    }, { signal })
    const release = (event: PointerEvent) => {
      if (!start) return
      const { moved } = start
      start = undefined
      delete element.dataset.held
      if (moved) point(now.current)
      else if (event.type === 'pointerup') pick(Math.round(place(event)))
    }
    element.addEventListener('pointerup', release, { signal })
    element.addEventListener('pointercancel', release, { signal })

    // From when the ruler comes in until the card starts to leave at the top. The handle slows down at each mark, so it seldom stops in between.
    const scroll = () => {
      if (taken || still || !element.offsetHeight) return
      const { top, height } = element.getBoundingClientRect()
      const from = innerHeight * 1.25 - height
      const to = (innerHeight - height) / 2 - height * .1
      const way = clamp((from - top) / (from - to), 1) * (states.length - 1)
      const passed = Math.floor(way)
      element.dataset.held = ''
      point(passed + ease(way - passed))
      go(Math.round(way))
    }
    addEventListener('scroll', scroll, { signal, passive: true })
    const size = new ResizeObserver(scroll)
    size.observe(element)
    return () => {
      events.abort()
      size.disconnect()
      cancelAnimationFrame(counting)
    }
  }, [states])

  const state = states[current]
  const head = states[headed]
  const note = ({ token, value }: { token: string; value: string }) => <>{token}<small>{value}</small></>

  const color = ({ token, dark }: Color) => note({ token, value: `Mode Dark ${dark}` })

  return (
    <div ref={root} className="state" role="group" aria-label={label} style={{ '--main': `var(${main.token})`, '--ground': `var(${ground.token})`, '--card': `var(${surface.token})`, '--ink': ink, '--corner': corner, '--font': font,
      '--display': display.size, '--display-weight': display.weight, '--heading': heading.size, '--heading-weight': heading.weight, '--body': body.size, '--body-weight': body.weight, '--action': action.size, '--action-weight': action.weight } as CSSProperties}>
      <div className="state-stage">
        <div className="state-card" data-alert={state.alert ? '' : undefined} style={{ '--mark': state.at } as CSSProperties}>
          <div className="state-box">
            <div className="state-head">
              <svg viewBox="7 7 34 34" aria-hidden><circle cx="24" cy="24" r="17" /><path d={icons[head.icon]} /></svg>
              <strong><span>{head.title}</span><i /></strong>
            </div>
            <p className="state-name">{state.label[0]}<br />{state.label[1]}</p>
            <p className="state-value" style={{ color: state.scale[reading.at] }}><i />{reading.value}{state.unit}</p>
            <div className="state-scale"><p>{state.scale.map(value => <i key={value} style={{ background: value }} />)}</p><svg viewBox="0 0 26 13" aria-hidden><path d="M13 0L26 13H0z" /></svg></div>
            <p className="state-action"><b>{state.action}</b><i /></p>
            <p className="state-message"><span>{head.message[0]}<br />{head.message[1]}</span><i /></p>
            <p className="state-done"><b>Done</b></p>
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
          {states.map(({ name }, index) => <button key={name} type="button" aria-pressed={index === current} data-current={index === current ? '' : undefined} onClick={() => own.current?.pick(index)}>{name}</button>)}
        </Ruler>
      </div>
    </div>
  )
}
