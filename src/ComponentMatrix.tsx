import { useEffect, useRef } from 'react'
import { base, foundations, height, tools, type Cell, type Foundation, type MatrixStyle, type Part, type Shape } from './matrix-parts'

/** The rows of a project, each with the foundation that it starts from and the three components that come out of it, and the icon of the foundation. */
export type Matrix = { icon: string; rows: { from: Foundation; parts: [Part, Part, Part] }[] }

/** Milliseconds: how long a component takes to come out of the one before, when the next column starts, and when all go back. */
const [move, column, back, loop] = [800, 1050, 5400, 6900]

const mix = (a: number, b: number, t: number) => a + (b - a) * t
const clamp = (value: number) => Math.min(1, Math.max(0, value))
const ease = (t: number) => t < .5 ? 8 * t ** 4 : 1 - 8 * (1 - t) ** 4

function outline({ x, y, w, h, r, tip = 0, slant = 0 }: Shape) {
  const corner = Math.min(r, w / 2, h / 2)
  const arc = (dx: number, dy: number) => corner ? `a${corner} ${corner} 0 0 1 ${dx * corner} ${dy * corner}` : ''
  const [left, top] = [x - w / 2, y - h / 2]
  if (slant) return `M${left} ${top}h${w}l${-slant} ${h}h${slant - w}Z`
  if (tip) return `M${left + tip} ${top}h${w - tip - corner}${arc(1, 1)}v${h - 2 * corner}${arc(-1, 1)}h${corner + tip - w}L${left} ${y}Z`
  return `M${left + corner} ${top}h${w - 2 * corner}${arc(1, 1)}v${h - 2 * corner}${arc(-1, 1)}h${2 * corner - w}${arc(-1, -1)}v${2 * corner - h}${arc(1, -1)}Z`
}

const svgElement = (name: string) => document.createElementNS('http://www.w3.org/2000/svg', name)

/** The part of the component before that a part comes from, and whether both have the same colour. */
function origin(part: Shape, before: Cell | undefined, column: number, corner: boolean) {
  if (!before) return undefined
  const same = before.shapes.filter(({ layer, fill }) => layer === part.layer && fill === part.fill)
  const distance = (other: Shape) => Math.abs(other.x - part.x) + Math.abs(other.w - part.w)
  const [nearest] = (same.length ? same : before.shapes.filter(({ w }) => w >= height)).sort((a, b) => distance(a) - distance(b))
  const matches = same.length > 0 || part.layer === 'track'
  if (nearest && (column > 1 || matches)) return { from: nearest, matches }
  // The first component starts at the size of its foundation.
  if (column === 1) return { from: { ...part, x: 0, y: 0, w: base, h: base, r: corner && before.shapes[0] ? before.shapes[0].r : part.r, tip: 0, slant: 0 }, matches: false }
}

/** The places of the columns and rows for the room there is. Phones have one component per row, which changes in place. */
function layout(room: number) {
  if (room < 720) return { box: [390, 580], x: [-137, 65, 65, 65], y: [-186, -62, 62, 186], vertical: [], horizontal: [-124, 0, 124], edge: 248, single: true }
  const rest = { y: [-180, -60, 60, 180], horizontal: [-120, 0, 120], edge: 240, single: false }
  if (room < 1000) return { ...rest, box: [960, 600], x: [-408, -208, 64, 336], vertical: [-344, -72, 200] }
  return { ...rest, box: [1240, 600], x: [-468, -228, 84, 396], vertical: [-384, -72, 240] }
}

function draw(container: HTMLElement, { icon, rows }: Matrix, look: MatrixStyle, paths: Record<string, string>) {
  const pens = tools(look, paths)
  const cells = rows.map(({ from, parts }) => [foundations[from](icon), ...parts].map(part => part(pens)))
  const { box, x, y, vertical, horizontal, edge, single } = layout(container.clientWidth)
  const scale = container.clientHeight / box[1]
  const [w, h] = [container.clientWidth / scale, box[1]]
  const svg = svgElement('svg')
  svg.setAttribute('viewBox', `${-w / 2} ${-h / 2} ${w} ${h}`)
  svg.setAttribute('aria-hidden', 'true')
  const grid = svg.appendChild(svgElement('path'))
  grid.setAttribute('class', 'matrix-grid')
  grid.setAttribute('d', vertical.map(at => `M${at} ${-edge}V${edge}`).join('') + [-edge, ...horizontal, edge].map(at => `M${-w} ${at}H${w}`).join(''))

  const parts = cells.flatMap((row, rowIndex) => row.map(({ shapes, marks }, columnIndex) => {
    const before = row[columnIndex - 1]
    const group = svgElement('g')
    const bodies = shapes.map(to => {
      const element = group.appendChild(svgElement('path')) as SVGPathElement
      if (to.layer === 'line') element.setAttribute('class', 'matrix-line')
      else element.style.fill = to.fill ?? look[to.layer]
      // The foundation of the corner: one of them is drawn in full, and the rest of the shape is dotted.
      if (to.layer === 'line' && !before) {
        element.style.strokeDasharray = '2 4'
        const corner = group.appendChild(svgElement('path'))
        const [half, round] = [to.w / 2, Math.min(to.r, to.w / 2)]
        corner.setAttribute('d', `M0 ${-half}H${half - round}${round ? `a${round} ${round} 0 0 1 ${round} ${round}` : ''}V0`)
        corner.setAttribute('class', 'matrix-corner')
      }
      return { element, to, ...origin(to, before, columnIndex, rows[rowIndex].from === 'corner') }
    })
    const drawn = marks.map(mark => {
      const element = svgElement(mark.kind) as SVGElement
      if (mark.kind === 'path' && mark.behind) group.insertBefore(element, bodies[0].element)
      else group.append(element)
      if (mark.kind === 'text') {
        element.textContent = mark.text
        element.setAttribute('text-anchor', mark.anchor)
        element.setAttribute('dy', '.355em')
        Object.assign(element.style, { fill: mark.color, fontFamily: look.font, fontSize: `${mark.size}px`, fontWeight: `${mark.weight}` })
      } else {
        element.setAttribute('d', mark.d)
        if (mark.draw) element.setAttribute('pathLength', '1')
        Object.assign(element.style, mark.solid ? { fill: mark.color } : { fill: 'none', stroke: mark.color, strokeWidth: `${mark.width}`, strokeLinecap: look.cap, strokeLinejoin: look.join })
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
      if (from) for (const key of ['x', 'y', 'w', 'h', 'r', 'tip', 'slant'] as const) now[key] = mix(from[key] ?? 0, to[key] ?? 0, k)
      element.setAttribute('d', outline(now))
      element.style.opacity = `${(matches ? 1 : clamp(done / .5)) * (1 - clamp(next / .35))}`
    })
    part.drawn.forEach(({ element, mark, from }) => {
      const size = from ? mix(from.size, mark.size, k) : mark.size
      const place = `translate(${from ? mix(from.x, mark.x, k) : mark.x} ${mark.y ?? 0})`
      if (mark.kind === 'path' && mark.icon) element.setAttribute('transform', `${place} translate(${-size / 2} ${-size / 2}) scale(${size / 48})`)
      else element.setAttribute('transform', place)
      if (from?.kind === 'path' && mark.kind === 'path') {
        // Its line looks equally thick all the way.
        element.style.strokeWidth = `${mix(from.width * from.size, mark.width * mark.size, k) / size}`
        element.style.stroke = k > .5 ? mark.color : from.color
        element.style.opacity = next > 0 ? '0' : '1'
      } else if (mark.kind === 'path' && mark.draw) {
        // A chart or a line goes on drawing itself after its box is there.
        element.style.strokeDasharray = `${ease(clamp((done - .3) / .7))} 1.01`
        element.style.strokeLinecap = 'butt'
        element.style.opacity = `${(done > .3 ? 1 : 0) * (1 - clamp(next / .3))}`
      } else element.style.opacity = `${(part.column ? ease(clamp((done - .55) / .45)) : 1) * (1 - clamp(next / .3))}`
    })
  })
}

/** How the foundations of a brand become its components. */
export default function ComponentMatrix({ matrix, look, paths, label }: { matrix: Matrix; look: MatrixStyle; paths: Record<string, string>; label: string }) {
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
      frame = draw(element, matrix, look, paths)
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
