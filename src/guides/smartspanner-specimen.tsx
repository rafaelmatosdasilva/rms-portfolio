import type { Drawn, Dress } from '../SpecimenCard'
import { between, blend, pixel, presence } from '../drawing'

/** A job from when it is planned until it is finished, with the words and the times of the product. */
const states = [
  { label: 'PLANNED TIME', value: '2h', status: 'Planned', color: '#8c4600', done: .02, priority: 'Normal' },
  { label: 'TASK STARTED', value: '09:20', status: 'Active', color: '#ffd900', done: .4, priority: 'Normal' },
  { label: 'TASK STARTED', value: '09:20', status: 'Breakdown', color: '#fa0201', done: .7, priority: 'Urgent' },
  { label: 'TASK FINISHED', value: '11:21', status: 'Completed', color: '#31c22f', done: 1, priority: 'Normal' },
]
const [left, right] = [44, 513]

function Task({ at, main, ground, ink, display, heading, body, icons }: { at: number } & Dress) {
  const color = blend(states.map(state => state.color), at)
  const small = { fontSize: body.size * pixel, fontWeight: body.weight }
  const label = { fontSize: body.size * pixel * .82, fontWeight: 700, fill: main }
  const turn = between([180, 180, 0, 180], at)
  const urgent = blend(['#31c22f', '#31c22f', '#fa0201', '#31c22f'], at)
  return (
    <>
      <rect width="557" height="124" fill={main} />
      <path d={icons.tasks} transform={`translate(${left - 10} 30) scale(1.34)`} fill="none" stroke={ground} strokeWidth="3" />
      <text x="116" y="74" fill={ground} fontSize={heading.size * pixel} fontWeight={heading.weight}>OIL CHANGE</text>
      {states.map(({ label: name, value, status }, index) => (
        <g key={status} opacity={presence(index, at)}>
          <text x={left} y="176" {...label}>{name}</text>
          <text x={left - 3} y="246" fill={ink} fontSize={display.size * pixel} fontWeight={display.weight}>{value}</text>
          <text x={right} y="246" textAnchor="end" fill={ink} {...small}>{status}</text>
        </g>
      ))}
      <rect x={left} y="276" width={right - left} height="18" fill={ground} />
      <rect x={left} y="276" width={(right - left) * between(states.map(({ done }) => done), at)} height="18" fill={color} />
      {['DEADLINE', 'PRIORITY'].map((name, index) => (
        <g key={name} transform={`translate(${index ? 289 : left} 0)`}>
          <text y="346" {...label}>{name}</text>
          <rect x="1" y="361" width="222" height="58" fill={ground} stroke={main} strokeWidth="2" />
        </g>
      ))}
      <text x="62" y="398" fill={ink} {...small}>20/12/2018</text>
      <path d="M0 10V-9M-7 -2L0 -9.500L7 -2" transform={`translate(316 390) rotate(${turn})`} fill="none" stroke={urgent} strokeWidth="3.400" />
      {['Normal', 'Urgent'].map((name, index) => <text key={name} x="338" y="398" fill={ink} {...small} opacity={index ? presence(2, at) : Math.max(0, Math.abs(at - 2) * 2 - 1)}>{name}</text>)}
      <text x={left} y="468" {...label}>ASSIGNED USER</text>
      <text x={left} y="502" fill={ink} {...small}>Tom Brodie</text>
      <path d="M0 -8L9 0L0 8" transform={`translate(${right - 12} 494)`} fill="none" stroke={main} strokeWidth="4" />
    </>
  )
}

export const specimen: Drawn = {
  names: ['Planned', 'Active', 'Breakdown', 'Completed'],
  Drawing: Task,
  callouts: [
    { token: 'icon', name: 'tasks', side: 'left', y: 62, into: 36, over: true },
    { token: 'display', side: 'left', y: 224, into: 32, narrow: 'bottom' },
    { token: 'surface', side: 'left', y: 320 },
    { token: 'ground', side: 'left', y: 390, into: 56 },
    { token: 'heading', side: 'right', y: 62, into: 206, over: true },
    { token: 'main', side: 'right', y: 110, narrow: 'top' },
    { token: 'body', side: 'right', y: 238, into: 38 },
  ],
}

/** The symbol in every direction, as on the back of the cards. */
const symbol = 'M899.4 731.9V803L960.6 826.5L1021.1 802.8V778.4L1074.6 798.8V837.2L961.2 882L845.9 837.2V711.5L899.4 731.9ZM1074.6 693.2V746.8L845.9 659.7V604.9L1074.6 693.2ZM1143.1 282.4V527L1074.6 553.8V640.2L1013.7 617.1V504.7L1074.5 480.3V328.5L1013.7 304.6V433.1L960.6 451.8L906.9 431.8V303.4L846 328.5V480.3L906.9 502.9V576.2L777.4 526.3V282.4L960.6 213L1143.1 282.4Z'
export const pattern = <g fill="currentColor">{Array.from({ length: 60 }, (_, index) => [index % 15, Math.floor(index / 15)]).map(([x, y]) => <path key={`${x} ${y}`} d={symbol} transform={`translate(${x * 137 + (y % 2) * 68} ${y * 150 + 55}) rotate(${(x + y * 2) % 4 * 90 + 30}) scale(.2) translate(-960 -548)`} />)}</g>
/** The steel plate on the cover of the folder, and the days that are out of the range on the calendar. */
export const plate = <g fill="currentColor">{Array.from({ length: 80 }, (_, index) => [index % 8, Math.floor(index / 8)]).map(([x, y]) => <path key={`${x} ${y}`} d="M-27 0Q0 -9 27 0Q0 9 -27 0Z" transform={`translate(${x * 62 + 24} ${y * 62 + 4}) rotate(${(x + y) % 2 ? 45 : -45})`} />)}</g>
export const hatch = <path d={Array.from({ length: 40 }, (_, index) => `M${index * 28 - 560} 560L${index * 28} 0`).join('')} stroke="currentColor" strokeWidth="9" />
