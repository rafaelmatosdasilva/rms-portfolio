import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import Ruler, { stepAt } from './Ruler'

type CompareProps = {
  /** What it starts from. The drawing of a logo has two steps in it, first the grid and then the outline. */
  before: ReactNode
  /** What it ends as. */
  after: ReactNode
  /** The names on the ruler. Without them `before` is the drawing of a logo, and the ruler goes through its steps. With two they are for
      two pictures, which can be anything that fills the frame. */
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

/** How wide the soft edge is that the grid leaves with, in % of the frame. */
const soft = 40
/** The stops of that edge, from full to nothing, with no visible start or end. */
const fade = [0, .2, .4, .6, .8, 1].map(part => [part, 1 - part * part * (3 - 2 * part)])
/** A mask that is empty up to the edge and full after it. The edge goes over the whole frame. */
const edge = (part: number) => fade.map(([place, strength]) =>
  `rgb(0 0 0/${(1 - strength).toFixed(3)}) ${(-soft + (100 + soft) * part + soft * place).toFixed(2)}%`).join()

/** A square of the colour, by its centre, and when it starts to show, from 0 to 1. */
type Pixel = { x: number, y: number, start: number }
/** How much of the colour is spent on the way to the right, how far apart squares of one column can be, and how long one takes to grow. */
const [crossing, scatter, growing] = [.5, .38, .12]

/** Squares that cover a box. They fill it from left to right, in an order that looks random but is always the same. */
function pixels(left: number, top: number, width: number, height: number) {
  const size = Math.max(Math.round(width / 44), 7)
  const [columns, rows] = [Math.ceil(width / size), Math.ceil(height / size)]
  const all: Pixel[] = Array.from({ length: columns * rows }, (_, index) => {
    const [column, row] = [index % columns, Math.floor(index / columns)]
    const noise = Math.sin(column * 127.1 + row * 311.7) * 43758.5453
    return { x: left + (column + .5) * size, y: top + (row + .5) * size, start: column / columns * crossing + (noise - Math.floor(noise)) * scatter }
  })
  return { size, all }
}
/** The outline of the squares that show by now. */
const filledPath = ({ size, all }: ReturnType<typeof pixels>, part: number) => all.map(({ x, y, start }) => {
  const side = size * clamp((part - start) / growing)
  return side ? `M${(x - side / 2).toFixed(1)} ${(y - side / 2).toFixed(1)}h${side.toFixed(1)}v${side.toFixed(1)}h${(-side).toFixed(1)}z` : ''
}).join('')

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

/** The same thing from its construction to its finished form, with a ruler below it. Two pictures are cut at an upright line, which can be
    dragged too. Everything moves with the scroll until someone takes it. */
export default function Compare({ before, after, steps, action, label, zoom, className = '' }: CompareProps) {
  const frame = useRef<HTMLDivElement>(null)
  const drawing = !steps
  const list = steps ?? ['Start', 'Grid', 'Outline', 'Colour']
  const names = list.join()

  useEffect(() => {
    const element = frame.current!
    const find = (name: string) => element.querySelector<HTMLElement>(`.compare-${name}`)!
    const [layers, grid, finished, slider, handle] = [find('layers'), find('before'), find('after'), find('slider'), element.querySelector<HTMLElement>('.ruler > i')!]
    const ruler = element.querySelector('.ruler')!
    const labels = [...ruler.querySelectorAll('span')]
    const outline = drawing ? find('outline') : undefined
    const plot = outline && plotter(grid, outline)
    const maskGrid = changing((mask: string) => { grid.style.mask = `linear-gradient(to right,${mask})` })
    const list = names.split(',')
    const events = new AbortController()
    const { signal } = events
    let value = -1
    let taken = false
    /** The squares over the finished version, so every bit of the way shows something. */
    let squares = pixels(0, 0, 0, 0)
    const fill = (part: number) => {
      finished.style.visibility = part ? '' : 'hidden'
      outline!.style.visibility = part < 1 ? '' : 'hidden'
      const path = part && part < 1 ? filledPath(squares, part) : ''
      finished.style.clipPath = part && part < 1 ? `path("${path || 'M0 0'}")` : ''
      // The outline is everywhere that the colour is not.
      outline!.style.clipPath = path && `path(evenodd,"M-9999 -9999H9999V9999H-9999z${path}")`
    }

    const colour = () => {
      const part = value / 100 * 3
      plot?.(clamp(part), clamp(part - 1))
      // The grid comes in from the left, with a soft edge.
      const reached = part / sweep * 112 - 12
      const filled = clamp(part - 2)
      // The colour takes the place of the outline square by square, and the grid fades over the whole frame.
      fill(filled)
      maskGrid(reached < 100 ? `#000 ${reached.toFixed(1)}%,#0000 ${(reached + 12).toFixed(1)}%` : edge(filled))
    }

    const draw = (next: number) => {
      value = clamp(next, 100)
      const read = Math.round(value)
      // Two pictures are cut at the line, so there the frame has to know. With a logo only the ruler does.
      if (!drawing) element.style.setProperty('--at', String(value))
      const place = value / 100 * (list.length - 1)
      slider.style.setProperty('--place', String(place))
      slider.setAttribute('aria-valuenow', String(read))
      // Between two pictures it is never on just one of them.
      if (drawing) labels.forEach((name, index) => name.toggleAttribute('data-current', index === Math.round(place)))
      slider.setAttribute('aria-valuetext', drawing ? `${list[Math.round(place)]}, ${read}` : `${100 - read}% ${list[0]}, ${read}% ${list[1]}`)
      if (drawing) colour()
    }

    const measure = () => {
      if (!drawing) return
      const box = layers.getBoundingClientRect()
      if (!box.width) return
      layers.style.setProperty('--unit', String(Math.min(layers.clientWidth / 1920, layers.clientHeight / 1080) * Number(getComputedStyle(finished.firstElementChild!).scale)))
      const shapes = [...finished.querySelectorAll(':is(path, circle, ellipse, line):not(clipPath *, mask *)')].map(shape => {
        const { left, right, top, bottom } = shape.getBoundingClientRect()
        // The box leaves out the thickness of the line.
        const { stroke, strokeWidth } = getComputedStyle(shape)
        const line = stroke === 'none' ? 0 : parseFloat(strokeWidth) / 2 * ((shape as SVGGraphicsElement).getScreenCTM()?.a ?? 1)
        return { left: left - line, right: right + line, top: top - line, bottom: bottom + line }
      })
      const [left, top] = [Math.min(...shapes.map(shape => shape.left)) - 1, Math.min(...shapes.map(shape => shape.top)) - 1]
      squares = pixels(left - box.left, top - box.top, Math.max(...shapes.map(shape => shape.right)) + 1 - left, Math.max(...shapes.map(shape => shape.bottom)) + 1 - top)
      if (value >= 0) draw(value)
    }

    // Until someone takes the handle, it moves with the scroll. The grid starts as soon as the frame comes in, so it is never empty.
    // The outline starts at the top of the logo, once that is on the screen, and the colour ends with the frame in the middle of the screen.
    // The line between two pictures comes in from the left and stops in the middle.
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const scroll = () => {
      if (taken || !layers.clientHeight) return
      const box = element.getBoundingClientRect()
      const enter = innerHeight * .95
      const end = (innerHeight - box.height) / 2
      const seen = innerHeight * .9 - layers.clientHeight * .35
      const traced = seen + (end - seen) * .55
      const passed = (from: number, to: number) => clamp((from - box.top) / (from - to))
      const next = !drawing ? 10 + 40 * (still ? 1 : passed(innerHeight * .75, (innerHeight - box.height) / 2)) : still ? 100 : (passed(enter, seen) + passed(seen, traced) + passed(traced, end)) / 3 * 100
      if (next !== value) draw(next)
    }

    // The handle follows the hand while it is held. A press anywhere else, on the picture too, makes it
    // glide to that point, and the drawing with it.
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
    let onRuler = true
    const follow = (event: PointerEvent) => {
      const { left, width } = element.getBoundingClientRect()
      const x = event.clientX + offset
      taken = true
      target = onRuler ? stepAt(ruler, x, list.length) / (list.length - 1) * 100 : clamp((x - left) / width * 100, 100)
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
      // On a picture the line goes to the pointer, and anywhere else the point of the ruler does.
      onRuler = drawing || slider.contains(event.target as Node)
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
      taken = true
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
      {!drawing && <i className="compare-line" />}
      <div className="compare-slider" role="slider" tabIndex={0} aria-label={action} aria-valuemin={0} aria-valuemax={100} aria-valuenow={drawing ? 100 : 50} style={{ '--place': drawing ? list.length - 1 : .5 } as CSSProperties}>
        <Ruler count={list.length}>{list.map(name => <span key={name}>{name}</span>)}</Ruler>
      </div>
    </div>
  )
}
