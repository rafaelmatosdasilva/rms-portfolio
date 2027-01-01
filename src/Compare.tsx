import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

type CompareProps = {
  /** The side it starts from, a picture or the drawing of a logo from LogoArtwork.tsx, with its grid and its outline. */
  before: ReactNode
  /** What it ends as. */
  after: ReactNode
  /** The names of two pictures, from left to right. Without them `before` is the construction of a logo, which draws itself first. */
  steps?: [string, string]
  /** What the handle does, read out by screen readers. */
  action: string
  /** One description for all steps together. Leave it out when the content has its own, such as an image with alt text. */
  label?: string
  /** How much larger to show the content, from the centre of the frame. */
  zoom?: number
  /** The size and look of the frame, for example `aspect-video w-full`. */
  className?: string
}

const clamp = (value: number, max = 1) => Math.min(Math.max(value, 0), max)

/** Only calls `draw` when its value changes. A drag redraws many times a second, and most lines stay as they were. */
function changing<Value>(draw: (value: Value) => void) {
  let last: Value | undefined
  return (value: Value) => {
    if (value === last) return
    last = value
    draw(value)
  }
}

/** How much of the grid and of the outline is spent on the way to the right. The rest is for the last lines to finish. */
const sweep = .75

/** The point of a line that is furthest to the left, as a part of its length, and whether it ends where it starts. */
function leftmost(shape: SVGGeometryElement, length: number) {
  const samples = 120
  const points = Array.from({ length: samples + 1 }, (_, index) => shape.getPointAtLength(length * index / samples))
  const from = points.reduce((best, { x }, index) => x < points[best].x - .01 ? index : best, 0) / samples
  return { from, closed: Math.hypot(points[0].x - points[samples].x, points[0].y - points[samples].y) < 1 }
}

/** Draws the construction of a logo by hand, always from left to right. The upright lines of the grid come down one by one, and then
    every line of the outline is traced from its left end to its right one. */
function plotter(grid: Element, outline: Element) {
  // Both are measured on the first stroke, as that needs the drawing to be on the page.
  let lines: ((drawn: number) => void)[] | undefined
  const rule = () => {
    const { left, width } = grid.getBoundingClientRect()
    return [...grid.querySelectorAll<SVGElement>('.logo-grid path')].flatMap(line => {
      const x = line.getAttribute('d')?.match(/^M(\S+) 0V1200$/)?.[1]
      if (!x) return []
      const place = clamp((line.getBoundingClientRect().left - left) / width) * sweep
      const extend = changing((part: number) => line.setAttribute('d', `M${x} 0V${part < 1 ? 60 + 980 * part : 1200}`))
      return (drawn: number) => extend(clamp((drawn - place) / (1 - sweep)))
    })
  }
  let pen: ((traced: number) => void)[] | undefined
  const pick = () => {
    const paths = [...outline.querySelectorAll('[data-trace]')].flatMap(part => {
      const [lines, holes] = [part, part.previousElementSibling].map(element => [...element?.querySelectorAll<SVGGeometryElement>('path, circle') ?? []])
      // Lines with an open middle have a mask with the same lines, which goes along.
      return lines.map((line, index) => ({ line, box: line.getBoundingClientRect(), shapes: part.hasAttribute('mask') ? [line, holes[index]] : [line] }))
    })
    const left = Math.min(...paths.map(({ box }) => box.left))
    const width = Math.max(...paths.map(({ box }) => box.right)) - left
    return paths.map(({ line, box, shapes }) => {
      const { from, closed } = leftmost(line, line.getTotalLength())
      const start = (box.left - left) / width * sweep
      // A wide line takes as long as the way to its right end.
      const time = Math.max(box.width / width * sweep, 1 - sweep)
      const trace = changing((part: number) => {
        for (const shape of shapes) {
          // It grows from that point to both sides, and the two meet at the other end of a closed line.
          shape.style.strokeDasharray = `${part} ${1 - part}`
          // One whole round more changes nothing, and Safari needs it to be above 0.
          shape.style.strokeDashoffset = String(1 + (closed ? part / 2 - from : from * (part - 1)))
          // Round ends would leave a dot where a line starts.
          shape.style.visibility = part ? '' : 'hidden'
        }
      })
      for (const shape of shapes) shape.setAttribute('pathLength', '1')
      return (traced: number) => trace(clamp((traced - start) / time))
    })
  }
  return (drawn: number, traced: number) => {
    if (drawn) (lines ??= rule()).forEach(line => line(drawn))
    ;(outline as HTMLElement).style.opacity = traced ? '1' : '0'
    if (traced) (pen ??= pick()).forEach(line => line(traced))
  }
}

/** The same thing in two forms, one on each side of an upright line to drag. Every comparison works the same way. The line comes in from
    the left with the scroll and stops in the middle, until someone takes it. The construction of a logo is drawn before that. */
export default function Compare({ before, after, steps, action, label, zoom, className = '' }: CompareProps) {
  const frame = useRef<HTMLDivElement>(null)
  const drawing = !steps
  const names = (steps ?? ['colour', 'construction']).join()

  useEffect(() => {
    const element = frame.current!
    const find = (name: string) => element.querySelector<HTMLElement>(`.compare-${name}`)!
    const [layers, grid, finished, slider, handle] = [find('layers'), find('before'), find('after'), find('slider'), find('handle')]
    const outline = drawing ? find('outline') : undefined
    const plot = outline && plotter(grid, outline)
    const maskGrid = changing((mask: string) => { grid.style.mask = mask })
    const list = names.split(',')
    const events = new AbortController()
    const { signal } = events
    let value = -1
    let taken = false

    /** Draws the construction of a logo, first the grid and then the outline, both from 0 to 1. */
    const construct = (drawn: number, traced: number) => {
      plot?.(drawn, traced)
      // The grid comes in from the left, with a soft edge.
      const reached = drawn / sweep * 112 - 12
      maskGrid(reached < 100 ? `linear-gradient(to right,#000 ${reached.toFixed(1)}%,#0000 ${(reached + 12).toFixed(1)}%)` : '')
    }

    const draw = (next: number) => {
      value = clamp(next, 100)
      const read = Math.round(value)
      element.style.setProperty('--at', String(value))
      slider.setAttribute('aria-valuenow', String(read))
      slider.setAttribute('aria-valuetext', `${read}% ${list[0]}, ${100 - read}% ${list[1]}`)
    }

    const measure = () => {
      if (!drawing) return
      if (!layers.clientWidth) return
      layers.style.setProperty('--unit', String(Math.min(layers.clientWidth / 1920, layers.clientHeight / 1080) * Number(getComputedStyle(finished.firstElementChild!).scale)))
    }

    // The grid starts as soon as the frame comes in, so it is never empty. The outline starts at the top of the logo, once that is on the
    // screen, and then the line comes in. It is in the middle when the frame is in the middle of the screen.
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const scroll = () => {
      if (taken || !layers.clientHeight) return
      const box = element.getBoundingClientRect()
      const enter = innerHeight * .95
      const end = (innerHeight - box.height) / 2
      const seen = innerHeight * .9 - layers.clientHeight * .35
      const traced = seen + (end - seen) * .75
      const passed = (from: number, to: number) => clamp((from - box.top) / (from - to))
      if (drawing) construct(still ? 1 : passed(enter, seen), still ? 1 : passed(seen, traced))
      const next = still ? 50 : drawing ? 50 * passed(traced, end) : 10 + 40 * passed(innerHeight * .75, end)
      // The line is not there yet while the logo is being drawn.
      slider.toggleAttribute('data-waiting', !next)
      if (next !== value) draw(next)
    }

    // The handle follows the hand while it is held. A press anywhere else, on the picture too, makes it
    // glide to that point.
    const take = () => {
      // Someone may be faster than the drawing.
      if (drawing && !taken) construct(1, 1)
      taken = true
      slider.removeAttribute('data-waiting')
    }
    let target = 0
    let held = false
    let offset = 0
    let frameId = 0
    let last = 0
    const glide = (now: number) => {
      const next = value + (target - value) * (1 - Math.exp((last - now) / 120))
      last = now
      const arrived = Math.abs(target - next) < .3
      draw(arrived ? target : next)
      if (arrived) held = start !== null
      frameId = arrived ? 0 : requestAnimationFrame(glide)
    }
    const stop = () => {
      cancelAnimationFrame(frameId)
      frameId = 0
    }
    const follow = (event: PointerEvent) => {
      const { left, width } = element.getBoundingClientRect()
      take()
      target = clamp((event.clientX + offset - left) / width * 100, 100)
      if (held || still) return draw(target)
      if (frameId) return
      last = performance.now()
      frameId = requestAnimationFrame(glide)
    }

    let start: number | null = null
    let dragging = false
    element.addEventListener('pointerdown', event => {
      if (event.button) return
      stop()
      start = event.clientX
      held = handle.contains(event.target as Node)
      const box = handle.getBoundingClientRect()
      offset = held ? box.left + box.width / 2 - event.clientX : 0
      // A finger may be about to scroll the page, so it only counts once it goes sideways or lets go.
      dragging = event.pointerType === 'mouse'
      if (!dragging) return
      element.setPointerCapture(event.pointerId)
      follow(event)
    }, { signal })
    element.addEventListener('pointermove', event => {
      if (start === null) return
      if (!dragging && Math.abs(event.clientX - start) > 6) {
        dragging = true
        element.setPointerCapture(event.pointerId)
      }
      if (!dragging) return
      // From the first move on there is no glide, the handle is right under the hand.
      if (!held && Math.abs(event.clientX - start) > 2) {
        held = true
        stop()
      }
      follow(event)
    }, { signal })
    element.addEventListener('pointerup', event => {
      if (start !== null) follow(event)
      start = null
    }, { signal })
    element.addEventListener('pointercancel', () => { start = null }, { signal })
    slider.addEventListener('keydown', event => {
      const change = { ArrowLeft: -2, ArrowDown: -2, ArrowRight: 2, ArrowUp: 2, PageDown: -10, PageUp: 10, Home: -100, End: 100 }[event.key]
      if (!change) return
      event.preventDefault()
      take()
      stop()
      draw(value + change)
    }, { signal })
    addEventListener('scroll', scroll, { signal, passive: true })

    const size = new ResizeObserver(() => {
      measure()
      scroll()
    })
    size.observe(layers)
    element.dataset.ready = ''
    return () => {
      events.abort()
      stop()
      size.disconnect()
    }
  }, [drawing, names])

  const enlarged = { '--zoom': zoom } as CSSProperties

  return (
    <div ref={frame} className={`compare ${drawing ? 'compare-logo' : 'compare-pictures'} ${className}`} data-name="Compare">
      <div className="compare-layers" role={label && 'img'} aria-label={label}>
        <div className="compare-before"><div style={enlarged}>{before}</div></div>
        {drawing && <div className="compare-outline"><div style={enlarged}>{before}</div></div>}
        <div className="compare-after"><div style={enlarged}>{after}</div></div>
      </div>
      <div className="compare-slider" role="slider" tabIndex={0} aria-label={action} aria-valuemin={0} aria-valuemax={100} aria-valuenow={50}>
        <span className="compare-handle" data-name="Button/Secondary">
          <svg aria-hidden width="2" height="16" stroke="currentColor" style={{ strokeWidth: 'var(--line)' }}><path d="M1 0V16" /></svg>
        </span>
      </div>
    </div>
  )
}
