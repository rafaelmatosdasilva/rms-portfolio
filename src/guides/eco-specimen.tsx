import type { Drawn, Dress } from '../SpecimenCard'
import { between, blend, pixel, presence } from '../drawing'

/** Shares as the product lists them, two that went up and two that went down. The lines are only drawings of a day. */
const shares = [
  { name: 'EDP Renováveis SA', price: 6.31, digits: 2, change: '2,45%', up: true, line: [60, 52, 58, 66, 62, 74, 70, 92, 88, 104, 98, 116, 122, 118, 140] },
  { name: 'NOS SGPS SA', price: 5.433, digits: 3, change: '1,64%', up: true, line: [72, 80, 66, 60, 74, 82, 78, 70, 84, 96, 90, 102, 98, 112, 118] },
  { name: 'GALP Energia SGPS SA', price: 13.62, digits: 2, change: '4,42%', up: false, line: [132, 126, 134, 120, 112, 118, 98, 102, 84, 90, 72, 76, 58, 62, 44] },
  { name: 'PHarol SGPS SA', price: .326, digits: 3, change: '6,86%', up: false, line: [146, 138, 142, 118, 124, 96, 104, 88, 70, 78, 54, 48, 52, 34, 26] },
]
const periods = ['1D', '1M', '3M', '6M', '1A', '5A']
const loss = '#df0303'
const [left, right, floor] = [44, 513, 430]

function Share({ at, main, ground, ink, display, heading, body }: { at: number } & Dress) {
  const color = blend(shares.map(({ up }) => up ? main : loss), at)
  const near = Math.round(at)
  const { price, digits } = shares[near]
  const shown = between(shares.map(share => share.price), at)
  const points = shares[0].line.map((_, index) => [index * 557 / 14, floor - between(shares.map(({ line }) => line[index]), at)])
  const line = points.map(([x, y], index) => `${index ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('')
  const turn = between(shares.map(({ up }) => up ? 0 : 180), at)
  return (
    <>
      {shares.map(({ name }, index) => <text key={name} x={left} y="78" fill={ink} fontSize={heading.size * pixel} fontWeight={heading.weight} opacity={presence(index, at)}>{name}</text>)}
      <text x={left} y="186" fill={ink} fontSize={display.size * pixel} fontWeight={display.weight}>{(Math.abs(at - near) < .01 ? price : shown).toFixed(digits).replace('.', ',')}€</text>
      <rect x={right - 138} y="134" width="138" height="52" rx="8" fill={color} />
      <path d="M0 11V-9M-8 -2L0 -10L8 -2" transform={`translate(${right - 112} 160) rotate(${turn})`} fill="none" stroke={shares[near].up ? ground : ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {shares.map(({ name, change, up }, index) => <text key={name} x={right - 90} y="168" fill={up ? ground : ink} fontSize={body.size * pixel} fontWeight="500" opacity={presence(index, at)}>{change}</text>)}
      {[290, 360, 430].map(y => <path key={y} d={`M0 ${y}H557`} stroke={ink} strokeOpacity=".12" strokeWidth="2" />)}
      <path d={`${line}V${floor}H0Z`} fill={color} fillOpacity=".18" />
      <path d={line} fill="none" stroke={color} strokeWidth="4" strokeLinejoin="round" />
      <circle cx={points[10][0]} cy={points[10][1]} r="9" fill={ground} stroke={ink} strokeWidth="4" />
      <rect x={left + 4 * 80 - 10} y="462" width="66" height="46" rx="8" fill="none" stroke={ink} strokeOpacity=".5" strokeWidth="2" />
      {periods.map((name, index) => <text key={name} x={left + 23 + index * 80} y="493" textAnchor="middle" fill={ink} fillOpacity={index === 4 ? 1 : .6} fontSize={body.size * pixel} fontWeight={body.weight}>{name}</text>)}
    </>
  )
}

export const specimen: Drawn = {
  names: ['EDP Renováveis', 'NOS', 'GALP Energia', 'PHarol'],
  Drawing: Share,
  callouts: [
    { token: 'display', side: 'left', y: 160, into: 34, narrow: 'top' },
    { token: 'surface', side: 'left', y: 250, narrow: 'bottom' },
    { token: 'ground', side: 'left', y: 500 },
    { token: 'heading', side: 'right', y: 68, into: 110 },
    { token: 'main', side: 'right', y: 160, into: 44, only: [0, 1] },
    { token: 'body', side: 'right', y: 485, into: 44 },
  ],
}

/** The three open rings of the symbol, as large as on the pictures of the product. */
const rings = (x: number, y: number) => <g key={x} fill="none" stroke="currentColor" strokeWidth="52">{[70, 170, 270, 370].map(size => <circle key={size} cx={x} cy={y} r={size} />)}</g>
export const pattern = <>{rings(0, 560)}{rings(960, 0)}{rings(1920, 560)}</>
/** A title and its text before they are read, on bars of colour. */
export const bars = <g fill="currentColor">{[[60, 90, .5], [110, 360, 1], [160, 330, 1], [210, 372, 1], [260, 210, 1], [330, 340, .3], [356, 352, .3], [382, 318, .3], [408, 346, .3], [434, 180, .3]].map(([y, w, opacity]) => <rect key={y} x="54" y={y} width={w} height={opacity === 1 ? 42 : 16} rx="3" opacity={opacity} />)}</g>
