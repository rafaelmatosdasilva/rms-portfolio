/** The components of ComponentMatrix.tsx. Each project puts together its own rows from these, with its own words, after its real screens and prints. */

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

export type Layer = 'main' | 'card' | 'track' | 'line'
/** A box, by its centre. */
export type Shape = {
  layer: Layer
  x: number
  y: number
  w: number
  h: number
  r: number
  /** Another colour of the project than the one of its layer. */
  fill?: string
  /** How far the left side comes to a point, and how far the bottom right corner is cut away. */
  tip?: number
  slant?: number
}
export type Mark = { x: number; y?: number; size: number; color: string } & (
  | { kind: 'text'; text: string; anchor: 'start' | 'middle' | 'end'; weight: number }
  | { kind: 'path'; d: string; width: number; /** Icons are drawn on a 48px grid. */ icon?: string; /** Filled and without a line. */ solid?: boolean; /** Its ends are cut straight. */ flat?: boolean; /** Below the boxes. */ behind?: boolean }
)
export type Cell = { shapes: Shape[]; marks: Mark[] }

/** Every component fills the same box, and the four foundations are as high as that. */
export const [width, height, base] = [208, 52, 52]
const [edge, half, inset] = [width / 2, height / 2, 22]
const [start, end] = [-edge + inset, edge - inset]

/** What the components are drawn with, in the style of the brand. */
export type Tools = ReturnType<typeof tools>

export function tools(look: MatrixStyle, paths: Record<string, string>) {
  const pen = document.createElement('canvas').getContext('2d')!
  const measure = (text: string, size: number, weight: number) => {
    pen.font = `${weight} ${size}px ${look.font}`
    return pen.measureText(text)
  }
  const line = Math.max(1.5, look.stroke * 26 / 48)
  const shape = (layer: Layer, x: number, w: number, h = height, y = 0, more: Partial<Shape> = {}): Shape => ({ layer, x, y, w, h, r: Math.min(look.corner, w / 2, h / 2), ...more })
  type Text = { anchor?: 'start' | 'middle' | 'end'; size?: number; weight?: number; y?: number; /** It gets smaller to fit in this. */ room?: number }
  const text = (x: number, value: string, color = look.ink, { anchor = 'middle', size = 16, weight = look.weight, y = 0, room }: Text = {}): Mark => {
    const fitted = room ? Math.min(size, size * room / measure(value, size, weight).width) : size
    return { kind: 'text', x, y, text: value, color, anchor, size: fitted, weight }
  }
  const icon = (name: string, x: number, color = look.ink, size = 26, visible = line): Mark => ({ kind: 'path', icon: name, d: paths[name], x, color, size, width: visible * 48 / size })
  const sign = (d: string, x: number, color = look.ink, more: Partial<Extract<Mark, { kind: 'path' }>> = {}): Mark => ({ kind: 'path', d, x, color, size: 48, width: line + .2, ...more })
  return { ...look, line, paths, measure, shape, box: (layer: Layer) => shape(layer, 0, width), text, icon, sign, wide: (value: string, size = 16) => measure(value, size, look.weight).width, lettersSize: base / measure('Aa', 100, look.display).actualBoundingBoxAscent * 100 }
}

export type Part = (tools: Tools) => Cell

/** Colour. */
export const button = (label: string, arrow = false): Part => ({ box, text, sign, onMain }) => ({
  shapes: [box('main')],
  marks: arrow ? [text(start, label, onMain, { anchor: 'start' }), sign('M-4 -6L2 0L-4 6', end, onMain)] : [text(0, label, onMain)],
})

/** Values from cold to hot, or from new to worn, with a pointer. */
export const scale = (colors: string[], at: number): Part => ({ shape, sign, ink }) => {
  const gap = 5
  const w = (width - gap * (colors.length - 1)) / colors.length
  const x = (index: number) => -edge + w / 2 + index * (w + gap)
  return { shapes: colors.map((fill, index) => shape('main', x(index), w, 34, -9, { fill })), marks: [sign('M0 13L9 26H-9Z', x(at), ink, { solid: true })] }
}

/** A round gauge over its value. */
export const dial = (value: string, part: number): Part => ({ sign, text, track, main }) => {
  const arc = (to: number) => `M-46 24A46 46 0 0 1 ${(-46 * Math.cos(to * Math.PI)).toFixed(2)} ${(24 - 46 * Math.sin(to * Math.PI)).toFixed(2)}`
  const thick = { width: 9, flat: true }
  return { shapes: [], marks: [sign(arc(1), 0, track, thick), sign(arc(part), 0, main, thick), text(0, value, undefined, { size: 30, y: 12 })] }
}

/** A recording, played up to a point. */
export const player = (played: number): Part => ({ shape, sign, onMain }) => {
  const heights = [10, 18, 30, 22, 40, 28, 16, 34, 46, 30, 20, 38, 26, 14, 30, 42, 24, 12, 20, 10]
  return {
    shapes: [shape('main', half - edge, height, height, 0, { r: half }), ...heights.map((h, index) => shape(index < played ? 'main' : 'track', -38 + index * 7.3, 3.4, h, 0, { r: 1.7 }))],
    marks: [sign('M-6 -9L9 0L-6 9Z', half - edge, onMain, { solid: true })],
  }
}

const path = (points: number[][]) => points.map(([x, y], index) => `${index ? 'L' : 'M'}${x} ${y}`).join('')
/** A value through time, with one day picked out. */
export const chart = (values: number[], picked: number, tip: string, other?: number[]): Part => ({ shape, sign, text, ink, main, onMain, track, wide }) => {
  const place = (list: number[]) => list.map((value, index) => [-edge + index * width / (list.length - 1), half - value])
  const points = place(values)
  const [x, y] = points[picked]
  const w = wide(tip, 12) + 18
  const side = x > 0 ? -1 : 1
  const area = (list: number[][]) => `${path(list)}V${half}H${-edge}Z`
  return {
    shapes: [shape('main', x + side * (w / 2 + 12), w, 22, Math.max(y - 4, 11 - half))],
    marks: [
      sign(area(points), 0, track, { solid: true, behind: true }),
      ...(other ? [sign(path(place(other)), 0, track, { flat: true, width: 2.2, behind: true })] : []),
      sign(path(points), 0, main, { flat: true, width: 2.2, behind: true }),
      sign(`M${x} ${y - 5}a5 5 0 1 0 0 10a5 5 0 1 0 0 -10`, 0, ink, { solid: true }),
      text(x + side * (w / 2 + 12), tip, onMain, { size: 12, y: Math.max(y - 4, 11 - half) }),
    ],
  }
}

/** A week, with today and the days that are out. */
export const week = (days: string[], picked: number): Part => ({ shape, text, ink, onMain }) => {
  const w = width / days.length
  const x = (index: number) => -edge + w * (index + .5)
  return {
    shapes: days.map((_, index) => shape(index === picked ? 'main' : 'card', x(index), w - 3, height)),
    marks: days.map((day, index) => text(x(index), day, index === picked ? onMain : ink, { size: 15 })),
  }
}

/** Colours to choose from, with a ring around one. */
export const swatches = (colors: string[], picked: number): Part => ({ shape, sign, ink }) => {
  const x = (index: number) => half - edge + index * (width - height) / (colors.length - 1)
  return { shapes: colors.map((fill, index) => shape('main', x(index), 34, 34, 0, { fill, r: 17 })), marks: [sign('M0 -24a24 24 0 1 0 0 48a24 24 0 1 0 0 -48', x(picked), ink, { flat: true })] }
}

/** A day of the calendar with what is on. */
export const day = (date: string, name: string, note: string): Part => ({ box, shape, text, onMain, main }) => ({
  shapes: [box('card'), shape('main', half - edge, height)],
  marks: [text(half - edge, date, onMain, { size: 20 }), text(height - edge + 14, name, undefined, { anchor: 'start', size: 14, y: -9, room: width - height - 26 }), text(height - edge + 14, note, main, { anchor: 'start', size: 13, y: 10 })],
})

/** Two sides of a printed card. */
export const cards = (fill: string): Part => ({ shape, sign, onMain, main }) => {
  const rings = [7, 14, 22, 31].map(size => `M${-size * 1.2} 0C${-size * 1.2} ${-size} ${size * .3} ${-size * .9} ${size * .9} ${-size * .45}S${size} ${size * .8} 0 ${size * .75}S${-size * 1.2} ${size * .7} ${-size * 1.2} 0`).filter((_, index) => index < 3).join('')
  return { shapes: [shape('main', -edge / 2 - 2, edge - 4), shape('card', edge / 2 + 2, edge - 4, height, 0, { fill })], marks: [sign(rings, -edge / 2 - 2, onMain, { flat: true, width: 1.2 }), sign(rings, edge / 2 + 2, main, { flat: true, width: 1.2 })] }
}

/** The tones of one colour, side by side. */
export const tones = (colors: string[]): Part => ({ shape }) => {
  const w = width / colors.length
  return { shapes: colors.map((fill, index) => shape('main', -edge + w * (index + .5), w, height, 0, { fill })), marks: [] }
}

/** Two pencils, sharpened. */
export const pencils = (): Part => ({ shape, sign, ink }) => ({
  shapes: [shape('main', 0, width, 20, -16, { tip: 24, r: 0 }), shape('track', 0, width, 20, 16, { tip: 24, r: 0 })],
  marks: [-16, 16].map(y => sign(`M${-edge} ${y}L${9 - edge} ${y - 4}V${y + 4}Z`, 0, ink, { solid: true })),
})

/** A price tag that points to the price. */
export const tag = (label: string): Part => ({ shape, text, onMain }) => ({ shapes: [shape('main', 0, width, height, 0, { tip: 24, r: 0 })], marks: [text(10, label, onMain)] })

/** Fabrics, drawn with their threads. */
export const fabrics = (colors: string[], picked: number): Part => ({ shape, sign, ink }) => {
  const w = (width - 8 * (colors.length - 1)) / colors.length
  const x = (index: number) => -edge + w / 2 + index * (w + 8)
  const threads = [-3, -1, 1, 3, 5].map(at => { const [from, to] = [Math.max(at * 9 - 26, -w / 2), Math.min(at * 9 + 26, w / 2)]; return from < to ? `M${from} ${at * 9 - from}L${to} ${at * 9 - to}` : '' }).join('')
  return {
    shapes: colors.map((fill, index) => shape('main', x(index), w, height, 0, { fill })),
    marks: [...colors.map((_, index) => sign(threads, x(index), ink, { width: index % 2 ? 2 : 5 })), sign(`M${-w / 2 + 1} 25H${w / 2 - 1}V-25H${-w / 2 + 1}Z`, x(picked), ink, { flat: true, width: 3 })],
  }
}

/** A way into a part of the shop, cut on the diagonal as the posters. */
export const banner = (label: string): Part => ({ box, shape, text, onMain }) => ({ shapes: [box('card'), shape('main', -24, width - 48, height, 0, { slant: 34, r: 0 })], marks: [text(start, label, onMain, { anchor: 'start', room: 118 })] })

/** Type. */
export const number = (value: string): Part => ({ text, main, lettersSize, display }) => ({ shapes: [], marks: [text(0, value, main, { size: lettersSize, weight: display, room: width })] })

export const row = (name: string, detail: string): Part => ({ box, text, main }) => ({ shapes: [box('card')], marks: [text(start, name, undefined, { anchor: 'start', room: 108 }), text(end, detail, main, { anchor: 'end' })] })

/** A field that someone is writing in. */
export const field = (value: string): Part => ({ box, text, sign, main, wide }) => ({ shapes: [box('line')], marks: [text(start, value, undefined, { anchor: 'start' }), sign('M0 -11V11', start + wide(value) + 7, main)] })

/** A password. */
export const secret = (count: number): Part => ({ box, sign, ink, main }) => ({
  shapes: [box('line')],
  marks: [sign(Array.from({ length: count }, (_, index) => `M${start + 3 + index * 13} -3.4a3.4 3.4 0 1 0 0 6.8a3.4 3.4 0 1 0 0 -6.8`).join(''), 0, ink, { solid: true }), sign('M0 -11V11', start + count * 13 + 6, main)],
})

/** A title set on bars of colour, one for each line. */
export const headline = (lines: [string, string]): Part => ({ shape, text, onMain, wide }) => ({
  shapes: lines.map((line, index) => { const w = Math.min(width, wide(line, 17) + 20); return shape('main', w / 2 - edge, w, 25, index ? 13.5 : -13.5, { r: 2 }) }),
  marks: lines.map((line, index) => text(10 - edge, line, onMain, { anchor: 'start', size: 17, y: index ? 13.5 : -13.5, room: width - 20 })),
})

/** A share with its price, and how much it went up. */
export const share = (name: string, price: string, change: string): Part => ({ box, shape, text, onMain, sign }) => ({
  shapes: [box('card'), shape('main', edge - 46, 80, 28)],
  marks: [text(14 - edge, name, undefined, { anchor: 'start', size: 15 }), text(edge - 96, price, undefined, { anchor: 'end', size: 15 }), sign('M0 6V-5M-5 0L0 -5.5L5 0', edge - 73, onMain), text(edge - 37, change, onMain, { size: 15 })],
})

/** A price with what it is for. */
export const price = (value: string, note: string): Part => ({ text, main, display, measure, wide }) => {
  const w = measure(value, 44, display).width
  const whole = w + 12 + wide(note, 15)
  return { shapes: [], marks: [text(-whole / 2, value, main, { anchor: 'start', size: 44, weight: display }), text(w + 12 - whole / 2, note, undefined, { anchor: 'start', size: 15, y: 9 })] }
}

/** The title of a page, over what the page is for. */
export const title = (name: string, note: string, fill: string, onFill: string): Part => ({ shape, text, onMain, wide }) => {
  const w = Math.min(width, wide(note, 13) + 24)
  return { shapes: [shape('main', 0, w, 24, 14, { fill }), shape('main', 0, wide(name, 21) + 30, 32, -10)], marks: [text(0, name, onMain, { size: 21, y: -10 }), text(0, note, onFill, { size: 13, y: 15, room: width - 20 })] }
}

/** What it costs, with a tag to buy it. */
export const buy = (value: string, name: string): Part => ({ shape, text, main, display, icon, onMain }) => ({ shapes: [shape('main', edge - 39, 78, 44, 0, { tip: 18 })], marks: [text(-edge, value, main, { anchor: 'start', size: 50, weight: display, room: 112 }), icon(name, edge - 34, onMain)] })

/** Sizes, steps or times to choose from. */
export const choices = (names: string[], picked: number): Part => ({ shape, text, ink, onMain }) => {
  const size = Math.min(44, width / names.length - 4)
  const x = (index: number) => size / 2 - edge + index * (width - size) / (names.length - 1)
  return { shapes: names.map((_, index) => shape(index === picked ? 'main' : 'card', x(index), size, size)), marks: names.map((name, index) => text(x(index), name, index === picked ? onMain : ink, { size: Math.min(16, size * .44) })) }
}

/** A command on its way. */
export const command = (value: string): Part => ({ box, text, sign, main, wide }) => ({ shapes: [box('card')], marks: [sign('M-4 -6L2 0L-4 6', start + 2, main), text(start + 18, value, undefined, { anchor: 'start' }), sign('M0 8H11', start + 24 + wide(value), main)] })

/** An address, with its line. */
export const address = (value: string): Part => ({ text, sign, main, wide }) => { const w = Math.min(width, wide(value, 22)); return { shapes: [], marks: [text(0, value, undefined, { size: 22, y: -3, room: width }), sign(`M${-w / 2} 18H${w / 2}`, 0, main, { flat: true, width: 3 })] } }

/** A measuring tape. */
export const tape = (from: number): Part => ({ box, text, sign, onMain }) => ({
  shapes: [box('main')],
  marks: [sign(Array.from({ length: 21 }, (_, index) => `M${(index - 10) * 10} ${-half}v${index % 4 === 2 ? 20 : 11}`).join(''), 0, onMain, { width: 1.5 }), ...[-80, -40, 0, 40, 80].map((x, index) => text(x, String(from + index), onMain, { size: 15, y: 11 }))],
})

/** Corner. */
export const tabs = (other: string, on: string): Part => ({ box, shape, text, onMain }) => ({ shapes: [box('line'), shape('main', edge / 2, edge)], marks: [text(-edge / 2, other, undefined, { room: 84 }), text(edge / 2, on, onMain, { room: 84 })] })

export const select = (option: string): Part => ({ box, shape, text, sign, onMain }) => ({ shapes: [box('line'), shape('main', edge - half, height)], marks: [text(start, option, undefined, { anchor: 'start', room: 122 }), sign('M-6.5 -3L0 3.5L6.5 -3', edge - half, onMain)] })

export const stepper = (value: string): Part => ({ shape, text, sign, onMain }) => ({ shapes: [shape('main', half - edge, height), shape('main', edge - half, height)], marks: [sign('M-7.5 0H7.5', half - edge, onMain), sign('M-7.5 0H7.5M0 -7.5V7.5', edge - half, onMain), text(0, value, undefined, { size: 20 })] })

/** A moment on a line of years. */
export const moment = (name: string, years: [string, string]): Part => ({ shape, text, sign, track, main, ink }) => ({
  shapes: [shape('main', 0, width - 40, 28, -12, { r: 8 })],
  marks: [
    sign(Array.from({ length: 27 }, (_, index) => `M${(index - 13) * 8} 20v6`).join(''), 0, track, { width: 1.5 }),
    sign('M0 -6V26', 20 - edge + 1.5, main, { width: 3 }),
    text(0, name, undefined, { size: 15, y: -12 }),
    ...years.map((year, index) => text(index ? edge : 34 - edge, year, ink, { anchor: index ? 'end' as const : 'start' as const, size: 11, y: 10 })),
  ],
})

/** What a text is about. */
export const topic = (name: string): Part => ({ shape, text, main, wide }) => ({ shapes: [shape('line', 0, wide(name, 19) + 48, height, 0, { r: half })], marks: [text(0, name, main, { size: 19 })] })

/** Times to look at, in one box. */
export const ranges = (names: string[], picked: number): Part => ({ box, shape, text, ink, onMain }) => {
  const w = width / names.length
  const x = (index: number) => -edge + w * (index + .5)
  return { shapes: [box('line'), shape('main', x(picked), w, height)], marks: names.map((name, index) => text(x(index), name, index === picked ? onMain : ink, { size: 14 })) }
}

/** A field with something to look for, or a date. */
export const search = (value: string, name: string): Part => ({ box, text, icon, main }) => ({ shapes: [box('line')], marks: [text(start, value, undefined, { anchor: 'start', room: 122 }), icon(name, edge - 28, main)] })

/** Two boxes, with one that is ticked. */
export const checks = (on: string, off: string): Part => ({ shape, text, sign, onMain }) => ({
  shapes: [shape('main', 11 - edge, 22, 22, -15), shape('line', 11 - edge, 22, 22, 15)],
  marks: [sign('M-5.5 0L-1.5 4.5L6 -4.5', 11 - edge, onMain, { y: -15 }), text(36 - edge, on, undefined, { anchor: 'start', size: 17, y: -15 }), text(36 - edge, off, undefined, { anchor: 'start', size: 17, y: 15 })],
})

/** A card on the sheet that it is cut from. */
export const sheet = (): Part => ({ shape, sign, ink, main }) => ({
  shapes: [shape('line', 0, 92, height)],
  marks: [sign(['', '-'].flatMap(h => ['', '-'].map(v => `M${h}56 ${v}26h${h}12M${h}46 ${v}32v${v}10`)).join(''), 0, ink, { width: 1.5 }), sign('M-32 -10H6M-32 0H-6M-32 10H-14', 0, main, { flat: true, width: 3 })],
})

/** An envelope, closed. */
export const envelope = (): Part => ({ shape, sign, ink, main }) => ({ shapes: [shape('line', 0, 120, height)], marks: [sign('M-59 -25L0 8L59 -25', 0, ink, { flat: true, width: 1.5 }), sign('M0 1a7 7 0 1 0 0 14a7 7 0 1 0 0 -14', 0, main, { solid: true })] })

/** A notebook with its band. */
export const notebook = (): Part => ({ shape, sign, track }) => ({ shapes: [shape('line', 0, width), shape('main', edge - 30, 10)], marks: [sign('M-88 -12H52M-88 0H52M-88 12H10', 0, track, { flat: true, width: 3 })] })

/** Icon. */
export const badge = (name: string, label: string): Part => ({ box, shape, text, icon, onMain }) => ({ shapes: [box('card'), shape('main', half - edge, height)], marks: [icon(name, half - edge, onMain), text(height - edge + 16, label, undefined, { anchor: 'start', room: width - height - 30 })] })

export const nav = (...names: string[]): Part => ({ box, shape, icon, onMain }) => ({ shapes: [box('card'), shape('main', half - edge, height)], marks: names.map((name, index) => icon(name, half - edge + index * (width - height) / (names.length - 1), index ? undefined : onMain)) })

/** Something that is linked, and how well. */
export const connection = (name: string, device: string, state: string, good: string): Part => ({ box, shape, text, icon, onMain, track }) => ({
  shapes: [box('card'), shape('main', half - edge, height), ...[8, 13, 18, 23].map((h, index) => shape(index < 3 ? 'main' : 'track', edge - 42 + index * 7, 4, h, 11 - h / 2, { fill: index < 3 ? good : track, r: 2 }))],
  marks: [icon(name, half - edge, onMain), text(height - edge + 14, device, undefined, { anchor: 'start', size: 15, y: -9, room: 86 }), text(height - edge + 14, state, good, { anchor: 'start', size: 12, y: 10 })],
})

/** How often it was shared and commented on. */
export const reactions = (first: [string, string], second: [string, string]): Part => ({ icon, text, main }) => ({ shapes: [], marks: [first, second].flatMap(([name, count], index) => [icon(name, index ? 20 : 16 - edge, main, 32), text(index ? 44 : 40 - edge, count, undefined, { anchor: 'start', size: 21 })]) })

/** A link with its arrow in a circle. */
export const link = (label: string): Part => ({ shape, sign, text, main, ink }) => ({ shapes: [shape('line', 24 - edge, 40, 40, 0, { r: 20 })], marks: [sign('M-8 0H8M2 -6.5L8.5 0L2 6.5', 24 - edge, main), text(60 - edge, label, ink, { anchor: 'start', size: 19, room: width - 62 })] })

/** How many there are. */
export const count = (name: string, value: string, label: string): Part => ({ icon, text, main, display, measure }) => ({ shapes: [], marks: [text(-edge, value, main, { anchor: 'start', size: 50, weight: display }), icon(name, measure(value, 50, display).width + 24 - edge, main, 26), text(measure(value, 50, display).width + 44 - edge, label, undefined, { anchor: 'start', size: 16 })] })

/** A job with how soon it has to be done. */
export const priority = (job: string, label: string, color: string): Part => ({ box, text, sign, wide }) => ({ shapes: [box('card')], marks: [text(16 - edge, job, undefined, { anchor: 'start', size: 15, room: 88 }), text(edge - 16, label, color, { anchor: 'end', size: 14 }), sign('M0 7V-6M-5 -1L0 -6.5L5 -1', edge - 28 - wide(label, 14), color)] })

/** The large way in on the home page, with an icon at each end. */
export const entry = (name: string, label: string, last: string): Part => ({ box, shape, text, icon, onMain }) => ({ shapes: [shape('main', 0, width, height, 0, { r: half }), { ...box('track'), x: edge - half, w: 40, h: 40, r: 20 }], marks: [icon(name, 28 - edge, onMain), text(50 - edge, label, onMain, { anchor: 'start', size: 15, room: 104 }), icon(last, edge - half, onMain, 20)] })

/** An icon with how many are waiting. */
export const waiting = (names: string[], amount: string): Part => ({ shape, icon, text, onMain }) => {
  const x = (index: number) => 20 - edge + index * (width - 56) / (names.length - 1)
  return { shapes: [shape('main', x(names.length - 1) + 20, 24, 24, -13, { r: 12 })], marks: [...names.map((name, index) => icon(name, x(index), undefined, 36)), text(x(names.length - 1) + 20, amount, onMain, { size: 14, y: -13 })] }
}

/** Services that are linked to each other. */
export const nodes = (...names: string[]): Part => ({ shape, icon, sign, onMain, track }) => {
  const x = (index: number) => half - edge + index * (width - height) / (names.length - 1)
  return { shapes: names.map((_, index) => shape(index ? 'line' : 'main', x(index), height - 4, height - 4)), marks: [sign(names.slice(1).map((_, index) => `M${x(index) + 25} 0H${x(index + 1) - 25}`).join(''), 0, track, { flat: true, width: 3 }), ...names.map((name, index) => icon(name, x(index), index ? undefined : onMain))] }
}

/** The four foundations that the rows start from. */
export type Foundation = 'colour' | 'type' | 'corner' | 'icon'
export const foundations: Record<Foundation, (name: string) => Part> = {
  colour: () => ({ shape }) => ({ shapes: [shape('main', 0, base, base)], marks: [] }),
  type: () => ({ text, lettersSize, display }) => ({ shapes: [], marks: [text(0, 'Aa', undefined, { size: lettersSize, weight: display })] }),
  corner: () => ({ shape }) => ({ shapes: [shape('line', 0, base, base)], marks: [] }),
  icon: name => ({ icon, paths, stroke }) => {
    const probe = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    const drawing = probe.appendChild(document.createElementNS('http://www.w3.org/2000/svg', 'path'))
    drawing.setAttribute('d', paths[name])
    document.body.append(probe)
    const bounds = drawing.getBBox()
    probe.remove()
    const heavy = Math.max(1.7, stroke * 1.4)
    return { shapes: [], marks: [icon(name, 0, undefined, (base - heavy) / Math.max(bounds.width, bounds.height) * 48, heavy)] }
  },
}
