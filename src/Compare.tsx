import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'

type CompareProps = {
  /** What is on the left of the line: an image, a video or any other content that fills the frame. */
  before: ReactNode
  /** What is on the right of the line. */
  after: ReactNode
  /** What the line does, read out by screen readers. */
  action: string
  /** One description for both sides together. Leave it out when the content has its own, such as an image with alt text. */
  label?: string
  /** How much larger to show both sides, from the centre of the frame. */
  zoom?: number
  /** The size and look of the frame, for example `aspect-video w-full`. */
  className?: string
}

/** Two versions of the same thing in one frame, with a line between them to drag. */
export default function Compare({ before, after, action, label, zoom, className = '' }: CompareProps) {
  const stage = useRef<HTMLDivElement>(null)
  const start = useRef<{ x: number; y: number } | null>(null)
  const dragged = useRef(false)
  const entered = useRef(0)
  /** Empty until the visitor moves the line. Until then index.css moves it to both sides once, when the frame first comes into view. */
  const [split, setSplit] = useState<number>()
  const touched = split !== undefined

  useEffect(() => {
    const element = stage.current!
    if (touched) return
    const arrive = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      element.dataset.hint = 'true'
      arrive.disconnect()
    }, { rootMargin: '-40% 0px' })
    arrive.observe(element)
    return () => {
      arrive.disconnect()
      delete element.dataset.hint
    }
  }, [touched])

  const move = (value: number) => {
    // The frame can be wider than the screen on phones, and the line has to stay in view.
    const { left, width } = stage.current!.getBoundingClientRect()
    const edge = 28
    const min = (Math.max(left, 0) + edge - left) / width * 100
    const max = (Math.min(left + width, document.documentElement.clientWidth) - edge - left) / width * 100
    setSplit(Math.min(Math.max(value, min), max))
  }

  const moveTo = (x: number) => {
    const { left, width } = stage.current!.getBoundingClientRect()
    move((x - left) / width * 100)
  }

  const down = (event: PointerEvent) => {
    if (event.button) return
    start.current = { x: event.clientX, y: event.clientY }
    dragged.current = false
  }

  const follow = (event: PointerEvent) => {
    const element = stage.current!
    const { top, height } = element.getBoundingClientRect()
    if (event.pointerType === 'mouse' || dragged.current) {
      // The handle glides to the pointer as it comes in, and from then on stays right on it.
      if (event.timeStamp - entered.current > 150) element.dataset.following = 'true'
      element.style.setProperty('--handle', `${Math.min(Math.max(event.clientY - top, 32), height - 32)}px`)
    }
    if (start.current === null) return
    const x = Math.abs(event.clientX - start.current.x)
    const y = Math.abs(event.clientY - start.current.y)
    if (!dragged.current && event.pointerType !== 'mouse' && Math.max(x, y) > 6 && y > x) {
      // A finger going up or down is scrolling the page, so the rest of this gesture is not for the line.
      start.current = null
      return
    }
    if (!dragged.current && x > (event.pointerType === 'mouse' ? 3 : 10)) {
      dragged.current = true
      element.dataset.dragging = 'true'
      element.setPointerCapture(event.pointerId)
    }
    if (dragged.current) moveTo(event.clientX)
  }

  const release = () => {
    start.current = null
    delete stage.current!.dataset.dragging
  }

  const leave = () => {
    release()
    stage.current!.style.removeProperty('--handle')
    delete stage.current!.dataset.following
  }

  const press = (event: KeyboardEvent) => {
    const step = { ArrowLeft: -2, ArrowDown: -2, ArrowRight: 2, ArrowUp: 2, PageDown: -10, PageUp: 10, Home: -100, End: 100 }[event.key]
    if (!step) return
    event.preventDefault()
    move((split ?? 50) + step)
  }

  const enlarged = { '--zoom': zoom, scale: zoom } as CSSProperties

  return (
    <div ref={stage} className={`compare ${className}`} style={(touched ? { '--split': `${split}%` } : {}) as CSSProperties} onPointerEnter={event => { entered.current = event.timeStamp }} onPointerDown={down} onPointerMove={follow} onPointerUp={release} onPointerCancel={leave} onPointerLeave={leave} onClick={event => { if (!dragged.current) moveTo(event.clientX) }} data-name="Compare">
      <div role={label && 'img'} aria-label={label}>
        <div className="compare-before"><div style={enlarged}>{before}</div></div>
        <div className="compare-after"><div style={enlarged}>{after}</div></div>
      </div>
      <div className="compare-line">
        <div role="slider" tabIndex={0} aria-label={action} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(split ?? 50)} aria-valuetext={`${Math.round(split ?? 50)}%`} onKeyDown={press}>
          <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M3.5 2H5V14H3.5ZM7.25 2H8.75V14H7.25ZM11 2H12.5V14H11Z" /></svg>
        </div>
      </div>
    </div>
  )
}
