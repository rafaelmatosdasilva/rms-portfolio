import { useEffect, useRef } from 'react'

/** What the components say, in words and numbers of the project, and the icons they use, by their names. The first icon is the foundation. */
export type MatrixWords = {
  action: string
  other: string
  label: string
  option: string
  item: string
  value: string
  detail: string
  icons: [string, string, string]
}

export type MatrixStyle = {
  main: string
  onMain: string
  /** Cards, which are darker than the background. */
  card: string
  ink: string
  /** Tracks and everything that is off. */
  track: string
  font: string
  /** The weight of the large letters, and of the rest. */
  display: number
  weight: number
  /** The corner of a button, in pixels. A large number makes it round. */
  corner: number
  /** The line of the icons, on their 48px grid. */
  stroke: number
  cap: 'round' | 'butt'
  join: 'round' | 'miter'
}

type Layer = 'main' | 'card' | 'track' | 'line'
type Shape = { layer: Layer; x: number; y: number; w: number; h: number; r: number }
type Mark = { x: number; size: number; color: string } & (
  | { kind: 'text'; text: string; anchor: 'start' | 'middle' | 'end'; weight: number }
  | { kind: 'path'; d: string; width: number; /** Icons are drawn on a 48px grid. */ icon?: string }
)
type Cell = { shapes: Shape[]; marks: Mark[] }

/** Every component fills the same box, and the four foundations are as high as that. */
const [width, height, base] = [208, 52, 52]
/** Between the edge of a box and its text. */
const inset = 22

/** Milliseconds: how long a component takes to come out of the one before, when the next column starts, and when all go back. */
const [move, column, back, loop] = [800, 1050, 5400, 6900]

const mix = (a: number, b: number, t: number) => a + (b - a) * t
const clamp = (value: number) => Math.min(1, Math.max(0, value))
const ease = (t: number) => t < .5 ? 8 * t ** 4 : 1 - 8 * (1 - t) ** 4

function outline({ x, y, w, h, r }: Shape) {
  const corner = Math.min(r, w / 2, h / 2)
  const arc = (dx: number, dy: number) => corner ? `a${corner} ${corner} 0 0 1 ${dx * corner} ${dy * corner}` : ''
  return `M${x - w / 2 + corner} ${y - h / 2}h${w - 2 * corner}${arc(1, 1)}v${h - 2 * corner}${arc(-1, 1)}h${2 * corner - w}${arc(-1, -1)}v${2 * corner - h}${arc(1, -1)}Z`
}

const svgElement = (name: string) => document.createElementNS('http://www.w3.org/2000/svg', name)

/** Four rows. Each starts at a foundation, colour, type, corner and icon, and every component comes out of the one before. */
function rows(words: MatrixWords, look: MatrixStyle, paths: Record<string, string>): Cell[][] {
  const { main, onMain, ink, font, display, weight, stroke } = look
  const [edge, half] = [width / 2, height / 2]
  const pen = document.createElement('canvas').getContext('2d')!
  const measure = (text: string, size: number, bold: number) => {
    pen.font = `${bold} ${size}px ${font}`
    return pen.measureText(text)
  }
  const shape = (layer: Layer, x: number, w: number, h = height, y = 0): Shape => ({ layer, x, y, w, h, r: Math.min(look.corner, w / 2, h / 2) })
  const box = (layer: Layer) => shape(layer, 0, width)
  const text = (x: number, value: string, color = ink, anchor: 'start' | 'middle' | 'end' = 'middle', size = 16, bold = weight): Mark => ({ kind: 'text', x, text: value, color, anchor, size, weight: bold })
  const line = Math.max(1.5, stroke * 26 / 48)
  const icon = (name: string, x: number, color = ink, size = 26, visible = line): Mark => ({ kind: 'path', icon: name, d: paths[name], x, color, size, width: visible * 48 / size })
  const sign = (d: string, x: number, color: string): Mark => ({ kind: 'path', d, x, color, size: 48, width: line + .2 })

  const letters = measure('Aa', 100, display)
  const lettersSize = base / letters.actualBoundingBoxAscent * 100
  const [first, second, third] = words.icons
  const probe = svgElement('svg')
  const drawing = probe.appendChild(svgElement('path')) as SVGPathElement
  drawing.setAttribute('d', paths[first])
  document.body.append(probe)
  const bounds = drawing.getBBox()
  probe.remove()
  const heavy = Math.max(1.7, stroke * 1.4)
  const iconSize = (base - heavy) / Math.max(bounds.width, bounds.height) * 48
  // With the same corner as the components that come out of it.
  const foundation = (layer: Layer): Shape => ({ layer, x: 0, y: 0, w: base, h: base, r: Math.min(look.corner, base / 2) })
  const start = -edge + inset
  const end = edge - inset

  return [
    [
      { shapes: [foundation('main')], marks: [] },
      { shapes: [box('main')], marks: [text(0, words.action, onMain)] },
      { shapes: [box('track'), shape('main', -width * .19, width * .62)], marks: [text(start, words.label, onMain, 'start'), text(end, words.value, ink, 'end')] },
      { shapes: [36, 52, 30, 44, 22].map((h, index) => shape('main', (index - 2) * 45, 28, h, half - h / 2)), marks: [] },
    ],
    [
      { shapes: [], marks: [text(0, 'Aa', ink, 'middle', lettersSize, display)] },
      { shapes: [], marks: [text(0, words.value, main, 'middle', lettersSize, display)] },
      { shapes: [box('card')], marks: [text(start, words.item, ink, 'start'), text(end, words.detail, main, 'end')] },
      { shapes: [box('line')], marks: [text(start, words.label, ink, 'start'), sign('M0 -11V11', start + measure(words.label, 16, weight).width + 7, main)] },
    ],
    [
      { shapes: [foundation('line')], marks: [] },
      { shapes: [box('line'), shape('main', edge / 2, edge)], marks: [text(-edge / 2, words.other), text(edge / 2, words.action, onMain)] },
      { shapes: [box('line'), shape('main', edge - half, height)], marks: [text(start, words.option, ink, 'start'), sign('M-6.5 -3L0 3.5L6.5 -3', edge - half, onMain)] },
      { shapes: [box('track'), shape('main', edge - half, height)], marks: [text(start, words.other, ink, 'start')] },
    ],
    [
      { shapes: [], marks: [icon(first, 0, ink, iconSize, heavy)] },
      { shapes: [box('card'), shape('main', half - edge, height)], marks: [icon(first, half - edge, onMain), text(half - edge + half + 16, words.item, ink, 'start')] },
      { shapes: [box('card'), shape('main', half - edge, height)], marks: [icon(first, half - edge, onMain), icon(second, 0), icon(third, edge - half)] },
      { shapes: [shape('main', half - edge, height), shape('main', edge - half, height)], marks: [sign('M-7.5 0H7.5', half - edge, onMain), sign('M-7.5 0H7.5M0 -7.5V7.5', edge - half, onMain), text(0, words.value, ink, 'middle', 20)] },
    ],
  ]
}

/** The part of the component before that a part comes from, and whether both have the same colour. */
function origin(part: Shape, before: Cell | undefined, column: number, row: number) {
  if (!before) return undefined
  const same = before.shapes.filter(({ layer }) => layer === part.layer)
  const distance = (other: Shape) => Math.abs(other.x - part.x) + Math.abs(other.w - part.w)
  const [nearest] = (same.length ? same : before.shapes.filter(({ w }) => w >= height)).sort((a, b) => distance(a) - distance(b))
  const matches = nearest?.layer === part.layer || part.layer === 'track'
  if (nearest && (column > 1 || matches)) return { from: nearest, matches }
  // The first component starts at the size of its foundation.
  if (column === 1) return { from: { ...part, x: 0, w: base, h: row === 2 ? base : height, r: row === 2 && before.shapes[0] ? before.shapes[0].r : part.r }, matches: false }
}

/** The places of the columns and rows for the room there is. Phones have one component per row, which changes in place. */
function layout(room: number) {
  if (room < 720) return { box: [390, 580], x: [-137, 65, 65, 65], y: [-186, -62, 62, 186], vertical: [], horizontal: [-124, 0, 124], edge: 248, single: true }
  const rest = { y: [-180, -60, 60, 180], horizontal: [-120, 0, 120], edge: 240, single: false }
  if (room < 1000) return { ...rest, box: [960, 600], x: [-408, -208, 64, 336], vertical: [-344, -72, 200] }
  return { ...rest, box: [1240, 600], x: [-468, -228, 84, 396], vertical: [-384, -72, 240] }
}

function draw(container: HTMLElement, words: MatrixWords, look: MatrixStyle, paths: Record<string, string>) {
  const cells = rows(words, look, paths)
  const { box, x, y, vertical, horizontal, edge, single } = layout(container.clientWidth)
  const scale = container.clientHeight / box[1]
  const [w, h] = [container.clientWidth / scale, box[1]]
  const svg = svgElement('svg')
  svg.setAttribute('viewBox', `${-w / 2} ${-h / 2} ${w} ${h}`)
  svg.setAttribute('aria-hidden', 'true')
  const grid = svg.appendChild(svgElement('path'))
  grid.setAttribute('class', 'matrix-grid')
  grid.setAttribute('d', vertical.map(at => `M${at} ${-edge}V${edge}`).join('') + horizontal.map(at => `M${-w} ${at}H${w}`).join(''))
  // The lines that close it at the top and the bottom are easier to see.
  const ends = svg.appendChild(svgElement('path'))
  ends.setAttribute('class', 'matrix-grid')
  ends.setAttribute('d', `M${-w} ${-edge}H${w}M${-w} ${edge}H${w}`)
  ends.style.strokeOpacity = '.22'

  const parts = cells.flatMap((row, rowIndex) => row.map(({ shapes, marks }, columnIndex) => {
    const before = row[columnIndex - 1]
    const group = svgElement('g')
    const bodies = shapes.map(to => {
      const element = group.appendChild(svgElement('path')) as SVGPathElement
      if (to.layer === 'line') element.setAttribute('class', 'matrix-line')
      else element.style.fill = look[to.layer]
      // The foundation of the corner: one of them is drawn in full, and the rest of the shape is dotted.
      if (to.layer === 'line' && !before) {
        element.style.strokeDasharray = '2 4'
        const corner = group.appendChild(svgElement('path'))
        const [half, round] = [to.w / 2, Math.min(to.r, to.w / 2)]
        corner.setAttribute('d', `M0 ${-half}H${half - round}${round ? `a${round} ${round} 0 0 1 ${round} ${round}` : ''}V0`)
        corner.setAttribute('class', 'matrix-corner')
      }
      return { element, to, ...origin(to, before, columnIndex, rowIndex) }
    })
    const drawn = marks.map(mark => {
      const element = group.appendChild(svgElement(mark.kind)) as SVGElement
      if (mark.kind === 'text') {
        element.textContent = mark.text
        element.setAttribute('text-anchor', mark.anchor)
        element.setAttribute('dy', '.355em')
        Object.assign(element.style, { fill: mark.color, fontFamily: look.font, fontSize: `${mark.size}px`, fontWeight: `${mark.weight}` })
      } else {
        element.setAttribute('d', mark.d)
        Object.assign(element.style, { fill: 'none', stroke: mark.color, strokeWidth: `${mark.width}`, strokeLinecap: look.cap, strokeLinejoin: look.join })
      }
      // The same icon travels from one component to the next.
      const from = mark.kind === 'path' && mark.icon ? before?.marks.find(other => other.kind === 'path' && other.icon === mark.icon) : undefined
      return { element, mark, from }
    })
    return {
      group, bodies, drawn, row: rowIndex, column: columnIndex, last: -1,
      from: columnIndex ? x[columnIndex - 1] : x[0],
      enter: 500 + (columnIndex - 1) * column + rowIndex * 80,
      leave: back + (3 - columnIndex) * 180 + rowIndex * 40,
    }
  }))
  // A component comes out from under the one before.
  ;[...parts].sort((a, b) => b.column - a.column).forEach(({ group }) => svg.append(group))
  container.replaceChildren(svg)

  const progress = (part: typeof parts[number], time: number) => !part.column ? 1 : time < part.leave ? clamp((time - part.enter) / move) : 1 - clamp((time - part.leave) / 600)
  return (time: number) => parts.forEach(part => {
    const done = progress(part, time)
    const next = single && part.column && part.column < 3 ? progress(parts[part.row * 4 + part.column + 1], time) : 0
    if (done + next * 2 === part.last) return
    part.last = done + next * 2
    part.group.style.display = done > 0 && next < 1 ? '' : 'none'
    if (!done) return
    const k = ease(done)
    part.group.setAttribute('transform', `translate(${mix(part.from, x[part.column], k)} ${y[part.row]})`)
    part.bodies.forEach(({ element, to, from, matches }) => {
      const now = { ...to }
      if (from) for (const key of ['x', 'y', 'w', 'h', 'r'] as const) now[key] = mix(from[key], to[key], k)
      element.setAttribute('d', outline(now))
      element.style.opacity = `${(matches ? 1 : clamp(done / .5)) * (1 - clamp(next / .35))}`
    })
    part.drawn.forEach(({ element, mark, from }) => {
      const size = from ? mix(from.size, mark.size, k) : mark.size
      const place = `translate(${from ? mix(from.x, mark.x, k) : mark.x} 0)`
      if (mark.kind === 'path' && mark.icon) element.setAttribute('transform', `${place} translate(${-size / 2} ${-size / 2}) scale(${size / 48})`)
      else element.setAttribute('transform', place)
      if (from?.kind === 'path' && mark.kind === 'path') {
        // Its line looks equally thick all the way.
        element.style.strokeWidth = `${mix(from.width * from.size, mark.width * mark.size, k) / size}`
        element.style.stroke = k > .5 ? mark.color : from.color
        element.style.opacity = next > 0 ? '0' : '1'
      } else element.style.opacity = `${(part.column ? ease(clamp((done - .55) / .45)) : 1) * (1 - clamp(next / .3))}`
    })
  })
}

/** How the foundations of a brand become its components. */
export default function ComponentMatrix({ words, look, paths, label }: { words: MatrixWords; look: MatrixStyle; paths: Record<string, string>; label: string }) {
  const container = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = container.current!
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame: ((time: number) => void) | undefined
    let request = 0
    let time = still ? back - 1 : 0
    let visible = false
    let stopped = false
    let room = 0

    const run = () => {
      cancelAnimationFrame(request)
      if (still || !visible || !frame) return
      let began = performance.now() - time
      const tick = (now: number) => {
        time = Math.max(0, now - began)
        if (time > loop) {
          began = now
          time = 0
        }
        frame!(time)
        request = requestAnimationFrame(tick)
      }
      request = requestAnimationFrame(tick)
    }
    const observer = new IntersectionObserver(([{ isIntersecting }]) => {
      visible = isIntersecting
      run()
    }, { threshold: .15 })
    const resize = new ResizeObserver(() => {
      if (element.clientWidth === room) return
      room = element.clientWidth
      frame = draw(element, words, look, paths)
      frame(time)
      run()
    })
    // The large letters are measured, so the font has to be there first.
    Promise.all([look.display, look.weight].map(weight => document.fonts.load(`${weight} 20px ${look.font}`))).catch(() => {}).then(() => {
      if (stopped) return
      resize.observe(element)
      observer.observe(element)
    })
    return () => {
      stopped = true
      cancelAnimationFrame(request)
      observer.disconnect()
      resize.disconnect()
    }
    // Everything comes from the guide of the project, which never changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return <div ref={container} className="guide-matrix-view" role="img" aria-label={label} />
}
