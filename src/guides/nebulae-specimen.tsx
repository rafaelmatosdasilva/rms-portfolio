import type { Drawn, Dress } from '../SpecimenCard'
import { blend, pixel, presence } from '../drawing'

const symbol = 'M37.7 35.1L34.9 35.1Q33.3 35.1 33.3 33.5L33.3 28.1Q33.3 25.1 29.9 24.0M37.7 12.9L34.9 12.9Q33.3 12.9 33.3 14.5L33.3 19.9Q33.3 22.9 29.9 24.0M7.5 30.3L9.0 27.9Q9.7 26.5 11.1 27.3L15.8 30.0Q18.4 31.5 21.1 29.1M26.8 41.4L28.2 39.0Q29.0 37.6 27.6 36.8L22.9 34.1Q20.3 32.6 21.1 29.1M26.8 6.6L28.2 9.0Q29.0 10.4 27.6 11.2L22.9 13.9Q20.3 15.4 21.1 18.9M7.5 17.7L9.0 20.1Q9.7 21.5 11.1 20.7L15.8 18.0Q18.4 16.5 21.1 18.9M24 19.6a4.4 4.4 0 1 0 0 8.8a4.4 4.4 0 1 0 0 -8.8'

/** One of the contour lines around the symbol. The turn makes its shape change as it goes from one side to the next. */
function contour(x: number, y: number, size: number, turn = 0) {
  const points = Array.from({ length: 36 }, (_, index) => {
    const angle = index / 18 * Math.PI
    const reach = size * (1 + .26 * Math.cos(2 * angle + turn) + .07 * Math.cos(3 * angle + 1 - turn * 1.6))
    return [x + reach * Math.cos(angle), y + reach * Math.sin(angle) * .92]
  })
  const middle = (index: number) => { const [a, b] = [points[index % 36], points[(index + 1) % 36]]; return `${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)}` }
  return `M${middle(35)}${points.map(([px, py], index) => `Q${px.toFixed(1)} ${py.toFixed(1)} ${middle(index)}`).join('')}Z`
}

const [night, magenta, white] = ['#000023', '#f02da1', '#ffffff']
/** The sides of the business card, and the card before it is printed. */
const sides = [
  { fill: night, lines: magenta, mark: magenta },
  { fill: magenta, lines: white, mark: night },
  { fill: white, lines: magenta, mark: magenta },
  { fill: '#0a0b10', lines: '#55555f', mark: white },
]
const [top, high] = [106, 340]

function Card({ at, ink, heading, body }: { at: number } & Dress) {
  const color = (part: 'fill' | 'lines' | 'mark') => blend(sides.map(side => side[part]), at)
  // On the second side the symbol makes room for the text.
  const text = presence(1, at)
  const aside = Math.max(0, 1 - Math.abs(at - 1))
  const proof = Math.max(0, at - 2)
  return (
    <>
      <clipPath id="card-side"><rect y={top} width="557" height={high} /></clipPath>
      <rect y={top} width="557" height={high} fill={color('fill')} style={{ filter: 'drop-shadow(0 14px 28px #000000b3)' }} />
      <g clipPath="url(#card-side)">
        <g fill="none" stroke={color('lines')} strokeWidth="2">{[70, 105, 145, 190, 240, 300, 370].map((size, index) => <path key={size} d={contour(278 + aside * 120, top + high / 2, size, at * .9)} opacity={1 - index * .11} />)}</g>
        <path d={symbol} transform={`translate(${278 + aside * 150} ${top + high / 2}) scale(${3.1 - aside * 1.1}) translate(-22.600 -24)`} fill="none" stroke={color('mark')} strokeWidth={3.6 - proof * 3.2} strokeLinejoin="round" />
        <g fill={night} opacity={text}>
          <text x="44" y={top + 78} fontSize={heading.size * pixel} fontWeight={heading.weight}>founder</text>
          <text x="44" y={top + high - 74} fontSize={body.size * pixel * .9} fontWeight={body.weight}>business</text>
          <text x="44" y={top + high - 46} fontSize={body.size * pixel * .9} fontWeight={body.weight}>development</text>
        </g>
      </g>
      {/* The marks where the card is cut. */}
      <path d={[0, 557].flatMap(x => [top, top + high].map(y => `M${x} ${y + (y === top ? -18 : 18)}v${y === top ? -30 : 30}M${x + (x ? 18 : -18)} ${y}h${x ? 30 : -30}`)).join('')} stroke={ink} strokeOpacity=".6" strokeWidth="2" />
    </>
  )
}

export const specimen: Drawn = {
  names: ['Front', 'Back', 'White', 'Outline'],
  Drawing: Card,
  bare: true,
  callouts: [
    { token: 'heading', side: 'left', y: 176, into: 34, only: [1], narrow: 'bottom' },
    { token: 'body', side: 'left', y: 380, into: 34, only: [1] },
    { token: 'ground', side: 'left', y: 520 },
    { token: 'main', side: 'right', y: 276, only: [0, 1, 2], narrow: 'top' },
  ],
}

/** The contour lines of the stationery, around two centres. */
export const pattern = <g fill="none" stroke="currentColor" strokeWidth="2.500">{[[480, 300], [1500, 250]].flatMap(([x, y], turn) => [40, 75, 115, 160, 210, 265, 325, 390, 460].map(size => <path key={`${x} ${size}`} d={contour(x, y, size, turn * 1.2)} />))}</g>
