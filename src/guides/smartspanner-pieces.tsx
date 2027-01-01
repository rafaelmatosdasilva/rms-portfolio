import type { ComponentProps } from 'react'
import { Words as Text, type Piece, type PieceSet } from '../Pieces'
import { icons } from './smartspanner-icons'

const [yellow, bright, brown, raised, black, light, grey] = ['#ffb92e', '#ffd900', '#8c4600', '#28251e', '#0e0d0b', '#fef9eb', '#98938a']

const Words = (props: ComponentProps<typeof Text>) => <Text weight={700} {...props} />
const Box = ({ x = 0, y = 0, width = 272, height = 64, fill = 'none', line }: { x?: number; y?: number; width?: number; height?: number; fill?: string; line?: string }) => {
  const edge = line ? .75 : 0
  return <rect x={x + edge} y={y + edge} width={width - edge * 2} height={height - edge * 2} fill={fill} stroke={line} strokeWidth="1.5" />
}
const Line = ({ d, color = black, width = 2.5 }: { d: string; color?: string; width?: number }) => <path d={d} fill="none" stroke={color} strokeWidth={width} />
/** An arrow head that points right, or back. */
const Arrow = ({ x, back, color = black }: { x: number; back?: boolean; color?: string }) => <Line d={back ? `M${x + 4} 24L${x - 4} 32L${x + 4} 40` : `M${x - 4} 24L${x + 4} 32L${x - 4} 40`} color={color} />

/** The hours of downtime of each month, from the statistics. */
const downtime = [11, 8.7, 18, 11, 9, 7.8, 6.2, 6.2, 5, 3.4, 8.3, 9, 11, 8.7, 18, 11, 9, 7.8]
const round = 2 * Math.PI * 25
const types = [
  { name: 'Preventative', count: 70, color: bright, size: .46, from: 0 },
  { name: 'Monitoring', count: 34, color: yellow, size: .3, from: .46 },
  { name: 'Breakdown', count: 33, color: brown, size: .24, from: .76 },
]

/** They all are as wide and as high, after the product, its app and its site. */
const pieces: Omit<Piece, 'box'>[] = [
  { name: 'the way in', art: () => <>
    <Box width={208} fill={raised} />
    <Words x={18} y={38} size={16} fill={grey}>USERNAME</Words>
    <Line d="M122 21V43" color={yellow} width={2} />
    <Box x={208} width={64} fill={yellow} />
    <Arrow x={240} />
  </> },
  { name: 'the tabs of a task', art: () => <>
    <Box fill={yellow} />
    <Words x={18} y={38} size={16} fill={black}>SCHEDULE</Words>
    <Words x={134} y={38} size={16} fill={black}>LOGS</Words>
    <Words x={254} y={38} size={16} fill={black} anchor="end">PARTS</Words>
    <Box x={18} y={58} width={92} height={6} fill={black} />
  </> },
  { name: 'a message to undo', art: () => <>
    <Box fill={raised} />
    <Words x={18} y={38} size={17}>Task deleted</Words>
    <Words x={254} y={38} size={17} fill={yellow} anchor="end">UNDO</Words>
  </> },
  { name: 'the part of a chart to look at', art: () => <>
    <Box fill={raised} />
    {downtime.map((hours, index) => <rect key={index} x={10 + index * 14} y={54 - hours * 2.2} width="9" height={hours * 2.2} fill={yellow} opacity={index > 7 && index < 15 ? 1 : .35} />)}
    <Box x={118} width={106} line={light} />
  </> },
  { name: 'the days', art: () => ['M', 'T', 'W'].map((day, index) => <g key={day}>
    <Box x={index * 93} width={86} fill={index === 1 ? yellow : raised} />
    <Words x={43 + index * 93} y={24} size={14} fill={index === 1 ? black : grey} anchor="middle">{day}</Words>
    <Words x={43 + index * 93} y={51} size={24} fill={index === 1 ? black : light} anchor="middle">{8 + index}</Words>
  </g>) },
  { name: 'the types of task', art: () => <>
    {types.map(({ name, color, size, from }) => <circle key={name} cx="32" cy="32" r="25" fill="none" stroke={color} strokeWidth="13" strokeDasharray={`${size * round} ${round}`} strokeDashoffset={-from * round} transform="rotate(-90 32 32)" />)}
    {types.map(({ name, count, color }, index) => <g key={name}>
      <Box x={86} y={4 + index * 23} width={12} height={12} fill={color} />
      <Words x={108} y={15 + index * 23} size={15}>{name}</Words>
      <Words x={272} y={15 + index * 23} size={15} fill={grey} anchor="end">{count}</Words>
    </g>)}
  </> },
  { name: 'the menu', art: () => <>
    <Box fill="#000" />
    <Box width={6} fill={yellow} />
    <path d={icons.find(({ name }) => name === 'tasks')?.path} transform={`translate(20 10) scale(${44 / 48})`} fill="none" stroke={yellow} strokeWidth="3" />
    <Words x={80} y={39} size={19}>TASKS</Words>
  </> },
  { name: 'the button for a free trial', art: () => <>
    <Box fill={yellow} />
    <Words x={20} y={39} size={19} fill={black}>START FREE TRIAL</Words>
    <Arrow x={250} />
  </> },
  { name: 'a list or a calendar', art: () => <>
    <Box line={yellow} />
    <Box x={136} width={136} fill={yellow} />
    <Words x={68} y={38} size={18} fill={light} anchor="middle">List</Words>
    <Words x={204} y={38} size={18} fill={black} anchor="middle">Calendar</Words>
  </> },
  { name: 'a range of dates', art: () => <>
    <Words x={0} y={13} size={13} fill={yellow}>DATE RANGE</Words>
    {['01/06/2018', '30/06/2018'].map((date, index) => <g key={date}>
      <Box x={index * 144} y={22} width={128} height={42} line={yellow} />
      <Words x={64 + index * 144} y={49} size={16} fill={light} anchor="middle">{date}</Words>
    </g>)}
    <Words x={136} y={49} size={18} fill={grey} anchor="middle">-</Words>
  </> },
  { name: 'the bar of the app', art: () => <>
    <Box fill={yellow} />
    <Line d="M20 24H42M20 32H42M20 40H42" width={3} />
    <Words x={62} y={39} size={19} fill={black}>TASKS</Words>
    <Line d="M174 22H196L188 33V43L182 39V33Z" />
    <circle cx="238" cy="30" r="8" fill="none" stroke={black} strokeWidth="2.5" />
    <Line d="M244 36L252 44" width={3} />
  </> },
  { name: 'the month', art: () => <>
    <Box width={64} fill={raised} />
    <Arrow x={32} back color={yellow} />
    <Words x={136} y={39} size={20} fill={light} anchor="middle">JUNE 2018</Words>
    <Box x={208} width={64} fill={raised} />
    <Arrow x={240} color={yellow} />
  </> },
]

export const smartspannerPieces: PieceSet = { font: 'Montserrat', pieces: pieces.map(piece => ({ ...piece, box: [0, 0, 272, 64] })) }
