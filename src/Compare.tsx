import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'

type CompareProps = {
  /** What it starts from. The drawing of a logo has two steps in it, first the grid and then the outline. */
  before: ReactNode
  /** What it ends as. */
  after: ReactNode
  /** The name of each step. With three, `before` is a drawing from LogoArtwork.tsx. With two, both sides can be anything that fills the frame. */
  steps?: [string, string] | [string, string, string]
  /** What the control does, read out by screen readers. */
  action: string
  /** One description for all steps together. Leave it out when the content has its own, such as an image with alt text. */
  label?: string
  /** How much larger to show the content, from the centre of the frame. */
  zoom?: number
  /** The size and look of the frame, for example `aspect-video w-full`. */
  className?: string
}

/** The same thing from its construction to its finished form, with a small control at the bottom to drag through the steps. */
export default function Compare({ before, after, steps = ['Grid', 'Outline', 'Colour'], action, label, zoom, className = '' }: CompareProps) {
  const last = steps.length - 1
  const frame = useRef<HTMLDivElement>(null)
  const press = useRef<{ x: number; from: number } | null>(null)
  const dragged = useRef(false)
  const timers = useRef<number[]>([])
  /** From 0 to the last step. It is between two of them while dragging. */
  const [step, setStep] = useState<number>(last)
  const [dragging, setDragging] = useState(false)
  const near = Math.round(step)

  /** Ends the tour below, so the control only does what the visitor asks for. */
  const takeOver = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }

  // The first time the frame is in view, it goes through the steps once.
  useEffect(() => {
    const element = frame.current!
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || element.getBoundingClientRect().top < innerHeight * .6) return
    setStep(0)
    const arrive = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      arrive.disconnect()
      timers.current = Array.from({ length: last }, (_, index) => window.setTimeout(() => setStep(index + 1), 500 + index * 1100))
    }, { rootMargin: '-40% 0px' })
    arrive.observe(element)
    return () => {
      arrive.disconnect()
      takeOver()
    }
  }, [last])

  const down = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button) return
    takeOver()
    const { left, width } = event.currentTarget.getBoundingClientRect()
    const from = Math.min(Math.max(Math.floor((event.clientX - left) / width * steps.length), 0), last)
    press.current = { x: event.clientX, from }
    dragged.current = false
  }

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (!press.current) return
    const distance = event.clientX - press.current.x
    if (!dragged.current) {
      if (Math.abs(distance) < 4) return
      dragged.current = true
      setDragging(true)
      event.currentTarget.setPointerCapture(event.pointerId)
    }
    const cell = event.currentTarget.getBoundingClientRect().width / steps.length
    setStep(Math.min(Math.max(press.current.from + distance / cell, 0), last))
  }

  const up = () => {
    if (!press.current) return
    const { from } = press.current
    press.current = null
    setDragging(false)
    setStep(value => dragged.current ? Math.round(value) : from)
  }

  const cancel = () => {
    if (!press.current) return
    press.current = null
    setDragging(false)
    setStep(Math.round)
  }

  const key = (event: KeyboardEvent) => {
    const next = { ArrowLeft: near - 1, ArrowDown: near - 1, ArrowRight: near + 1, ArrowUp: near + 1, Home: 0, End: last }[event.key]
    if (next === undefined) return
    event.preventDefault()
    takeOver()
    setStep(Math.min(Math.max(next, 0), last))
  }

  const enlarged = { '--zoom': zoom, scale: zoom } as CSSProperties
  const drawing = steps.length === 3

  return (
    <div ref={frame} className={`compare ${className}`} style={{ '--step': step, '--steps': steps.length } as CSSProperties} data-dragging={dragging || undefined} data-name="Compare">
      <div className="compare-layers" role={label && 'img'} aria-label={label}>
        <div className={drawing ? 'compare-before compare-grid' : 'compare-before'}><div style={enlarged}>{before}</div></div>
        {drawing && <div className="compare-before compare-outline"><div style={enlarged}>{before}</div></div>}
        <div className="compare-after"><div style={enlarged}>{after}</div></div>
      </div>
      <div
        className="compare-control"
        role="slider"
        tabIndex={0}
        aria-label={action}
        aria-valuemin={0}
        aria-valuemax={last}
        aria-valuenow={near}
        aria-valuetext={steps[near]}
        onKeyDown={key}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={cancel}
      >
        {steps.map((name, index) => <span key={name} data-current={index === near || undefined}>{name}</span>)}
      </div>
    </div>
  )
}
