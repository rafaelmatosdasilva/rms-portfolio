/** The lines of the covers and the cards. They go around a centre, as if it vibrates, then straight down, and around a second centre the other way.
    The rest of the surface is filled with straight lines that stop before the circles. */
type Point = [x: number, y: number]

/** How far the smallest circle is from its centre, in steps. */
const first = .6
/** Further than any of the squares. */
const away = 2000

/** All there is around the upper centre. The lower one is the same, half a turn around. */
const half = ([x, y]: Point, [lowX, lowY]: Point, rings: number, step: number) => {
  const end = (rings + first) * step
  const edge = (distance: number) => Math.sqrt(end ** 2 - distance ** 2)
  let path = ''
  for (let ring = 0; ring < rings; ring++) {
    const size = (ring + first) * step
    const left = x - size
    const joins = left < lowX + end - step / 2
    path += `M${left} ${joins ? lowY : away}V${y}`
    // The smallest one is closed. The others end at the line down from it.
    path += ring ? `A${size} ${size} 0 1 1 ${x - first * step} ${y + Math.sqrt(size ** 2 - (first * step) ** 2)}` : `a${size} ${size} 0 1 1 ${2 * size} 0a${size} ${size} 0 1 1 ${-2 * size} 0`
  }
  for (let line = x - first * step + 40 * step; line > x - 90 * step; line -= step) {
    const [near, far] = [Math.abs(line - x), Math.abs(line - lowX)]
    if (near < end - step / 2) path += `M${line} ${-away}V${y - edge(near)}`
    else if (line < x && line < lowX && far < end - step / 2) path += `M${line} ${-away}V${lowY - edge(far)}`
    else if (line < x && line > lowX && far < end - step / 2) path += `M${line} ${-away}V${lowY}`
    else if (line < x) path += `M${line} ${-away}V${away}`
  }
  return path
}

const lines = (upper: Point, apart: number, down: number, rings: number, step: number) => {
  const lower: Point = [upper[0] - (apart + 2 * first) * step, upper[1] + down]
  const path = half(upper, lower, rings, step)
  return <><path d={path} /><path d={path} transform={`rotate(180 ${(upper[0] + lower[0]) / 2} ${(upper[1] + lower[1]) / 2})`} /></>
}

const drawn = (content: ReturnType<typeof lines>, opacity: number, width: number, transform?: string) => <g fill="none" stroke="currentColor" strokeWidth={width} opacity={opacity} transform={transform}>{content}</g>

/** From far away, both centres and the lines around them. */
export const card = drawn(lines([332, 150], 11, 180, 8, 13), .3, 2)
/** A detail, so close that one centre fills the square. */
export const detail = drawn(lines([262, 236], 50, 1400, 4, 56), .15, 5)
/** One centre from far away, among the straight lines. */
export const center = drawn(lines([240, 190], 50, 1400, 9, 15), .17, 2.5)
/** Close to where the lines go from one centre to the other, the other way around. */
export const turned = drawn(lines([420, 40], 7, 400, 6, 36), .26, 4, 'matrix(-1 0 0 1 480 0)')
