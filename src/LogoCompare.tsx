import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'

/** How the logo is built on the left and the finished logo on the right, with a line between them to drag. */
export default function LogoCompare({ label, className, before, after }: { label: string; className: string; before: ReactNode; after: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null)
  const [split, setSplit] = useState(50)

  // Moves the line slightly, once, to show that it can be dragged (see index.css).
  useEffect(() => {
    const element = stage.current!
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      element.dataset.hint = 'true'
      observer.disconnect()
    }, { threshold: .6 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const move = (value: number) => {
    delete stage.current!.dataset.hint
    // On phones the artwork is wider than the screen, and the line has to stay in view.
    const { left, width } = stage.current!.getBoundingClientRect()
    const edge = 28
    const min = (Math.max(left, 0) + edge - left) / width * 100
    const max = (Math.min(left + width, document.documentElement.clientWidth) - edge - left) / width * 100
    setSplit(Math.min(Math.max(value, min), max))
  }

  const drag = (event: PointerEvent) => {
    if (event.type === 'pointerdown') {
      if (event.button) return
      stage.current!.setPointerCapture(event.pointerId)
    } else if (!stage.current!.hasPointerCapture(event.pointerId)) return
    const { left, width } = stage.current!.getBoundingClientRect()
    move((event.clientX - left) / width * 100)
  }

  const press = (event: KeyboardEvent) => {
    const step = { ArrowLeft: -2, ArrowDown: -2, ArrowRight: 2, ArrowUp: 2, PageDown: -10, PageUp: 10, Home: -100, End: 100 }[event.key]
    if (!step) return
    event.preventDefault()
    move(split + step)
  }

  return (
    <div ref={stage} className={`logo-compare ${className}`} style={{ '--split': `${split}%` } as CSSProperties} onPointerDown={drag} onPointerMove={drag} data-name="Smartspanner/BrandGrid">
      <div role="img" aria-label={label}>
        <div className="logo-compare-before">{before}</div>
        <div className="logo-compare-after">{after}</div>
      </div>
      <div className="logo-compare-line">
        <div role="slider" tabIndex={0} aria-label="Compare how the logo is built with the finished logo" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(split)} aria-valuetext={`${Math.round(split)}% construction`} onKeyDown={press}>
          <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M5.6 2.6V13.4L.2 8ZM10.4 2.6V13.4L15.8 8Z" /></svg>
        </div>
      </div>
    </div>
  )
}
