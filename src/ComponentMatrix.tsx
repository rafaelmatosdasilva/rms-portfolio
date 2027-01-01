import { useEffect, useRef } from 'react'
import { foundations, tools, type Foundation, type MatrixStyle, type Part, type Shape } from './matrix-parts'

/** The rows of a project, each with the foundation that it starts from and the three components that come out of it, and the icon of the foundation. */
export type Matrix = { icon: string; rows: { from: Foundation; parts: [Part, Part, Part] }[] }

function outline({ x, y, w, h, r, tip = 0, slant = 0 }: Shape) {
  const corner = Math.min(r, w / 2, h / 2)
  const arc = (dx: number, dy: number) => corner ? `a${corner} ${corner} 0 0 1 ${dx * corner} ${dy * corner}` : ''
  const [left, top] = [x - w / 2, y - h / 2]
  if (slant) return `M${left} ${top}h${w}l${-slant} ${h}h${slant - w}Z`
  if (tip) return `M${left + tip} ${top}h${w - tip - corner}${arc(1, 1)}v${h - 2 * corner}${arc(-1, 1)}h${corner + tip - w}L${left} ${y}Z`
  return `M${left + corner} ${top}h${w - 2 * corner}${arc(1, 1)}v${h - 2 * corner}${arc(-1, 1)}h${2 * corner - w}${arc(-1, -1)}v${2 * corner - h}${arc(1, -1)}Z`
}

const svgElement = (name: string) => document.createElementNS('http://www.w3.org/2000/svg', name)

/** The places of the columns and rows for the room there is. Phones have all the components in two columns, without the foundations. */
function layout(room: number) {
  if (room < 720) return { box: 580, x: [-122, 122], y: [-240, -144, -48, 48, 144, 240], vertical: [0], horizontal: [-192, -96, 0, 96, 192], edge: 288, phone: true }
  const rest = { box: 600, y: [-180, -60, 60, 180], horizontal: [-120, 0, 120], edge: 240, phone: false }
  return room < 1000 ? { ...rest, x: [-408, -208, 64, 336], vertical: [-344, -72, 200] } : { ...rest, x: [-468, -228, 84, 396], vertical: [-384, -72, 240] }
}

function draw(container: HTMLElement, { icon, rows }: Matrix, look: MatrixStyle, paths: Record<string, string>) {
  const pens = tools(look, paths)
  const { box, x, y, vertical, horizontal, edge, phone } = layout(container.clientWidth)
  const scale = container.clientHeight / box
  const [w, h] = [container.clientWidth / scale, box]
  const svg = svgElement('svg')
  svg.setAttribute('viewBox', `${-w / 2} ${-h / 2} ${w} ${h}`)
  svg.setAttribute('aria-hidden', 'true')
  const grid = svg.appendChild(svgElement('path'))
  grid.setAttribute('class', 'matrix-grid')
  grid.setAttribute('d', vertical.map(at => `M${at} ${-edge}V${edge}`).join('') + [-edge, ...horizontal, edge].map(at => `M${-w} ${at}H${w}`).join(''))

  const cells = rows.flatMap(({ from, parts }) => [...phone ? [] : [{ part: foundations[from](icon), foundation: true }], ...parts.map(part => ({ part, foundation: false }))])
  cells.forEach(({ part, foundation }, index) => {
    const { shapes, marks } = part(pens)
    const group = svg.appendChild(svgElement('g'))
    group.setAttribute('transform', `translate(${x[index % x.length]} ${y[Math.floor(index / x.length)]})`)
    shapes.forEach(shape => {
      const element = group.appendChild(svgElement('path'))
      element.setAttribute('d', outline(shape))
      if (shape.layer === 'line') element.setAttribute('class', 'matrix-line')
      else element.style.fill = shape.fill ?? look[shape.layer]
      // The foundation of the corner: one of them is drawn in full, and the rest of the shape is dotted.
      if (shape.layer === 'line' && foundation) {
        element.style.strokeDasharray = '2 4'
        const corner = group.appendChild(svgElement('path'))
        const [half, round] = [shape.w / 2, Math.min(shape.r, shape.w / 2)]
        corner.setAttribute('d', `M0 ${-half}H${half - round}${round ? `a${round} ${round} 0 0 1 ${round} ${round}` : ''}V0`)
        corner.setAttribute('class', 'matrix-corner')
      }
    })
    marks.forEach(mark => {
      const element = svgElement(mark.kind)
      if (mark.kind === 'path' && mark.behind) group.prepend(element)
      else group.append(element)
      const place = `translate(${mark.x} ${mark.y ?? 0})`
      if (mark.kind === 'text') {
        element.textContent = mark.text
        element.setAttribute('transform', place)
        element.setAttribute('text-anchor', mark.anchor)
        element.setAttribute('dy', '.355em')
        Object.assign(element.style, { fill: mark.color, fontFamily: look.font, fontSize: `${mark.size}px`, fontWeight: `${mark.weight}` })
      } else {
        element.setAttribute('d', mark.d)
        element.setAttribute('transform', mark.icon ? `${place} translate(${-mark.size / 2} ${-mark.size / 2}) scale(${mark.size / 48})` : place)
        Object.assign(element.style, mark.solid ? { fill: mark.color } : { fill: 'none', stroke: mark.color, strokeWidth: `${mark.width}`, strokeLinecap: mark.flat ? 'butt' : look.cap, strokeLinejoin: look.join })
      }
    })
  })
  container.replaceChildren(svg)
}

/** The foundations of a brand, each next to three components that are made with it. */
export default function ComponentMatrix({ matrix, look, paths, label }: { matrix: Matrix; look: MatrixStyle; paths: Record<string, string>; label: string }) {
  const container = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = container.current!
    let stopped = false
    let room = 0
    const resize = new ResizeObserver(() => {
      if (element.clientWidth === room) return
      room = element.clientWidth
      if (room) draw(element, matrix, look, paths)
    })
    // The large letters are measured, so the font has to be there first.
    Promise.all([look.display, look.weight].map(weight => document.fonts.load(`${weight} 20px ${look.font}`))).catch(() => {}).then(() => {
      if (!stopped) resize.observe(element)
    })
    return () => {
      stopped = true
      resize.disconnect()
    }
    // Everything comes from the guide of the project, which never changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return <div ref={container} className="guide-matrix-view" role="img" aria-label={label} />
}
