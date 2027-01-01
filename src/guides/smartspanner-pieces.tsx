import { Words, type Piece, type PieceSet } from '../Pieces'
import { icons } from './smartspanner-icons'

const [yellow, bright, brown, raised, black, light, grey] = ['#f0ac27', '#ffd900', '#8c4600', '#28251e', '#0e0d0b', '#fef9eb', '#fef9eb99']

/** Every line is as thick, of icons, arrows and outlines. */
const thick = 2.2
const Box = ({ x = 0, y = 0, width = 272, height = 64, fill = 'none', line }: { x?: number; y?: number; width?: number; height?: number; fill?: string; line?: string }) => {
  const edge = line ? thick / 2 : 0
  return <rect x={x + edge} y={y + edge} width={width - edge * 2} height={height - edge * 2} fill={fill} stroke={line} strokeWidth={thick} />
}
const Line = ({ d, color = black, width = thick }: { d: string; color?: string; width?: number }) => <path d={d} fill="none" stroke={color} strokeWidth={width} />
/** An arrow head that points right, or back. It stands a little towards its point, where the eye puts the middle. */
const Arrow = ({ x, back, color = black }: { x: number; back?: boolean; color?: string }) => <Line d={back ? `M${x + 2.5} 25L${x - 5} 32L${x + 2.5} 39` : `M${x - 2.5} 25L${x + 5} 32L${x - 2.5} 39`} color={color} />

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
  { name: 'a range of dates', art: () => [['From', '01/06/2018'], ['To', '30/06/2018']].map(([label, date], index) => <g key={label}>
    <Box x={index * 140} width={132} line={grey} />
    <Words x={20 + index * 140} y={26} size="small" fill={grey}>{label}</Words>
    <Words x={20 + index * 140} y={48}>{date}</Words>
  </g>) },
  { name: 'the button for a free trial', art: () => <>
    <Box fill={yellow} />
    <Words x={20} y={38} fill={black}>Start free trial</Words>
    <Arrow x={240} />
  </> },
  { name: 'a message to undo', art: () => <>
    <Box fill={raised} />
    <Words x={20} y={38}>Task deleted</Words>
    <Words x={252} y={38} fill={yellow} anchor="end">Undo</Words>
  </> },
  { name: 'the bar of the app', art: () => <>
    <Box fill={raised} />
    <Line d="M21 24H43M21 32H43M21 40H43" color={yellow} />
    <Line d="M177 22H199L191 33V43L185 39V33Z" color={yellow} />
    <circle cx="238" cy="30" r="8" fill="none" stroke={yellow} strokeWidth={thick} />
    <Line d="M244 36L251 43" color={yellow} />
  </> },
  { name: 'the tabs of a task', art: () => <>
    <Box fill={raised} />
    <Box width={112} fill={yellow} />
    <Words x={56} y={38} fill={black} anchor="middle">Schedule</Words>
    <Words x={154} y={38} fill={grey} anchor="middle">Logs</Words>
    <Words x={230} y={38} fill={grey} anchor="middle">Parts</Words>
  </> },
  { name: 'the month', art: () => <>
    <Box width={64} line={yellow} />
    <Arrow x={32} back color={yellow} />
    <Words x={136} y={38} anchor="middle">June 2018</Words>
    <Box x={208} width={64} line={yellow} />
    <Arrow x={240} color={yellow} />
  </> },
  { name: 'the types of task', art: () => <>
    {types.map(({ name, color, size, from }) => <circle key={name} cx="32" cy="32" r="25" fill="none" stroke={color} strokeWidth="13" strokeDasharray={`${size * round} ${round}`} strokeDashoffset={-from * round} transform="rotate(-90 32 32)" />)}
    {types.map(({ name, count, color }, index) => <g key={name}>
      <Box x={86} y={4 + index * 23} width={12} height={12} fill={color} />
      <Words x={108} y={15 + index * 23}>{name}</Words>
      <Words x={272} y={15 + index * 23} fill={grey} anchor="end">{count}</Words>
    </g>)}
  </> },
  { name: 'the days', art: () => ['Mon', 'Tue', 'Wed'].map((day, index) => <g key={day}>
    <Box x={index * 93} width={86} fill={index === 1 ? yellow : raised} />
    <Words x={43 + index * 93} y={24} size="small" fill={index === 1 ? black : grey} anchor="middle">{day}</Words>
    <Words x={43 + index * 93} y={48} fill={index === 1 ? black : grey} anchor="middle">{8 + index}</Words>
  </g>) },
  { name: 'the part of a chart to look at', art: () => <>
    <Box fill={black} line={yellow} />
    {downtime.map((hours, index) => <rect key={index} x={20 + index * 13.12} y={52 - hours * 2.2} width="9" height={hours * 2.2} fill={yellow} />)}
  </> },
  { name: 'the menu', art: () => <>
    <Box fill={raised} />
    <path d={icons.find(({ name }) => name === 'tasks')?.path} transform={`translate(12 12) scale(${40 / 48})`} fill="none" stroke={yellow} strokeWidth={thick * 48 / 40} />
    <Words x={68} y={38}>Tasks</Words>
    <Arrow x={240} color={grey} />
  </> },
  { name: 'a list or a calendar', art: () => <>
    <Box fill={raised} />
    <Box x={136} width={136} fill={yellow} />
    <Words x={68} y={38} fill={grey} anchor="middle">List</Words>
    <Words x={204} y={38} fill={black} anchor="middle">Calendar</Words>
  </> },
  { name: 'the way in', art: () => <>
    <Box line={grey} />
    <Words x={20} y={38} fill={grey}>Username</Words>
    <Box x={208} width={64} fill={yellow} />
    <Arrow x={240} />
  </> },
]

export const smartspannerPieces: PieceSet = { font: 'Montserrat', ink: light, weights: [700, 700], pieces: pieces.map(piece => ({ ...piece, box: [0, 0, 272, 64] })) }
