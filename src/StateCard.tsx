import { useEffect, useRef, useState, type CSSProperties } from 'react'
import Ruler, { stepAt } from './Ruler'

/** One state of the component: what it reads, and what it says when that is not good. */
export type State = {
  /** Short, for the ruler. */
  name: string
  label: [string, string]
  value: number
  unit: string
  /** The colours of the scale by mode, and the one that the value is on. */
  scale: { light: string[]; dark: string[] }
  at: number
  action: string
  /** Opens the red head with the icon and the message. */
  alert?: boolean
  icon: string
  title: string
  message: [string, string]
}

export type Specimen = { states: State[] }

/** A token with what it stands for, as the rest of the sheet shows it. */
type Spec = { token: string; value: string }

type StateCardProps = Specimen & {
  /** Read out by screen readers. */
  label: string
  icons: Record<string, string>
  main: { token: string; light: string; dark: string }
  ground: { token: string; light: string; dark: string }
  display: Spec
  body: Spec
  corner: Spec
}

const clamp = (value: number, max: number) => Math.min(Math.max(value, 0), max)
const ease = (part: number) => part < .5 ? 4 * part ** 3 : 1 - (2 - 2 * part) ** 3 / 2
const duration = 700

/** A real component of the project, large, with the tokens it is made of. A ruler goes through its states, and an upright line cuts it
    in Mode Light and Mode Dark, with a ruler of its own. Everything can be dragged or pressed, and the states go by on their own until someone does. */
export default function StateCard({ states, label, icons, main, ground, display, body, corner }: StateCardProps) {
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
    const find = (name: string) => element.querySelector<HTMLElement>(name)!
    const [slider, stage, ruler] = [find('.state-modes'), find('.state-stage'), find('.state-steps .ruler')]
    const events = new AbortController()
    const { signal } = events
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let counting = 0
    let gliding = 0
    let timer: number | undefined
    let taken = false
    let line = 0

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
    const point = (place: number) => element.style.setProperty('--step', String(place))
    const stop = () => {
      taken = true
      clearInterval(timer)
    }
    const pick = (index: number) => {
      stop()
      go(index)
      point(index)
    }
    own.current = { pick }

    const cut = (place: number) => {
      line = clamp(place, 100)
      element.style.setProperty('--at', String(line))
      element.style.setProperty('--mode', String(line / 100))
      slider.setAttribute('aria-valuenow', String(Math.round(line)))
      slider.setAttribute('aria-valuetext', `${Math.round(line)}% light, ${100 - Math.round(line)}% dark`)
    }
    const glide = (place: number, time = 500) => {
      cancelAnimationFrame(gliding)
      if (still) return cut(place)
      const from = line
      const began = performance.now()
      const move = (now: number) => {
        const part = clamp((now - began) / time, 1)
        cut(from + (place - from) * (1 - (1 - part) ** 3))
        if (part < 1) gliding = requestAnimationFrame(move)
      }
      gliding = requestAnimationFrame(move)
    }

    // A drag follows the hand at once. A press makes the line, or the point of the ruler, go there.
    const onLine = (event: PointerEvent) => {
      const { left, width } = element.getBoundingClientRect()
      return (event.clientX - left) / width * 100
    }
    const onRuler = (event: PointerEvent) => stepAt(ruler, event.clientX, states.length)
    const onModes = (event: PointerEvent) => stepAt(slider.firstElementChild!, event.clientX, 2) * 100
    let start: { x: number; on: 'steps' | 'modes' | 'stage'; moved: boolean } | undefined
    element.addEventListener('pointerdown', event => {
      if (event.button) return
      const target = event.target as Element
      start = { x: event.clientX, on: target.closest('.state-modes') ? 'modes' : target.closest('.state-steps') ? 'steps' : 'stage', moved: false }
    }, { signal })
    element.addEventListener('pointermove', event => {
      if (!start || (!start.moved && Math.abs(event.clientX - start.x) < 5)) return
      if (!start.moved) {
        start.moved = true
        element.setPointerCapture(event.pointerId)
        element.dataset.held = ''
        if (start.on === 'steps') stop()
        else cancelAnimationFrame(gliding)
      }
      if (start.on !== 'steps') return cut(start.on === 'modes' ? onModes(event) : onLine(event))
      point(onRuler(event))
      go(Math.round(onRuler(event)))
    }, { signal })
    const release = (event: PointerEvent) => {
      if (!start) return
      const { on, moved } = start
      start = undefined
      delete element.dataset.held
      if (moved) return on === 'steps' ? point(now.current) : undefined
      if (event.type === 'pointercancel') return
      if (on !== 'steps') glide(on === 'modes' ? onModes(event) : onLine(event))
      else pick(Math.round(onRuler(event)))
    }
    element.addEventListener('pointerup', release, { signal })
    element.addEventListener('pointercancel', release, { signal })
    slider.addEventListener('keydown', event => {
      const change = { ArrowLeft: -2, ArrowDown: -2, ArrowRight: 2, ArrowUp: 2, PageDown: -10, PageUp: 10, Home: -100, End: 100 }[event.key]
      if (!change) return
      event.preventDefault()
      cancelAnimationFrame(gliding)
      cut(line + change)
    }, { signal })

    // All dark at first, like the page, and then the light comes in up to the middle.
    cut(still ? 50 : 0)
    let seen = still
    const observer = new IntersectionObserver(([{ isIntersecting }]) => {
      clearInterval(timer)
      if (!isIntersecting) return
      if (!seen) glide(50, 1100)
      seen = true
      if (!taken && !still) timer = window.setInterval(() => {
        const next = (now.current + 1) % states.length
        go(next)
        point(next)
      }, 3000)
    }, { threshold: .5 })
    observer.observe(stage)
    return () => {
      events.abort()
      observer.disconnect()
      clearInterval(timer)
      cancelAnimationFrame(counting)
      cancelAnimationFrame(gliding)
    }
  }, [states])

  const state = states[current]
  const head = states[headed]
  const note = ({ token, value }: Spec) => <>{token}<small>{value}</small></>

  return (
    <div ref={root} className="state" role="group" aria-label={label}>
      {(['light', 'dark'] as const).map(mode => {
        const color = ({ token, [mode]: value }: typeof main) => note({ token, value: `Mode ${mode === 'light' ? 'Light' : 'Dark'} ${value}` })
        return (
          <div key={mode} className="state-layer" data-mode={mode} aria-hidden={mode === 'dark' || undefined} style={{ '--main': `var(${main.token})`, '--ground': `var(${ground.token})` } as CSSProperties}>
            <div className="state-stage">
              <div className="state-card" data-alert={state.alert ? '' : undefined} style={{ '--mark': state.at } as CSSProperties}>
                <div className="state-box">
                  <div className="state-head">
                    <svg viewBox="7 7 34 34" aria-hidden><circle cx="24" cy="24" r="17" /><path d={icons[head.icon]} /></svg>
                    <strong>{head.title}</strong>
                  </div>
                  <p className="state-name">{state.label[0]}<br />{state.label[1]}</p>
                  <p className="state-value" style={{ color: state.scale[mode][reading.at] }}><i />{reading.value}{state.unit}</p>
                  <div className="state-scale"><p>{state.scale[mode].map(value => <i key={value} style={{ background: value }} />)}</p><svg viewBox="0 0 26 13" aria-hidden><path d="M13 0L26 13H0z" /></svg></div>
                  <p className="state-action"><b>{state.action}</b></p>
                  <p className="state-message"><i />{head.message[0]}<br />{head.message[1]}</p>
                  <p className="state-done">Done</p>
                </div>
                <div aria-hidden>
                  <p className="state-note" data-side="left" data-for="main">{color(main)}</p>
                  <p className="state-note" data-side="left" data-for="value">{note(display)}</p>
                  <p className="state-note" data-side="left" data-for="ground">{color(ground)}</p>
                  <p className="state-note" data-side="left" data-for="corner">{note(corner)}</p>
                  <p className="state-note" data-side="right" data-for="icon">{note({ token: head.icon, value: 'Icon' })}</p>
                  <p className="state-note" data-side="right" data-for="main-right">{color(main)}</p>
                  <p className="state-note" data-side="right" data-for="message">{note(body)}</p>
                  <p className="state-note" data-side="right" data-for="shadow">{note({ token: state.alert ? 'shadow-alert' : 'shadow-card', value: 'Elevation' })}</p>
                </div>
              </div>
            </div>
            <div className="state-row">
              <div className="state-steps">
                <Ruler count={states.length}>
                  {states.map(({ name }, index) => <button key={name} type="button" tabIndex={mode === 'dark' ? -1 : undefined} aria-pressed={index === current} data-current={index === current ? '' : undefined} onClick={() => own.current?.pick(index)}>{name}</button>)}
                </Ruler>
              </div>
              <div className="state-modes" {...mode === 'light' && { role: 'slider', tabIndex: 0, 'aria-label': 'Go from Mode Dark to Mode Light', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': 50 }}>
                <Ruler count={2}><span>Mode Dark</span><span>Mode Light</span></Ruler>
              </div>
            </div>
          </div>
        )
      })}
      <i className="compare-line" />
    </div>
  )
}
