import type { ComponentProps } from 'react'
import { Words as Text, type Piece, type PieceSet } from '../Pieces'
import { osmIcons } from './osm-icons'

const [red, raised, black, light, grey, green] = ['#ff4747', '#1d1616', '#120d0d', '#fafafa', '#a39c9c', '#00be00']

/** The app and the small text of the site use Roboto, the large numbers the font of the titles. */
const Words = (props: ComponentProps<typeof Text>) => <g style={{ fontFamily: 'Roboto' }}><Text {...props} /></g>
const Line = ({ d, x, y = 8, size = 48, color = red }: { d: string; x: number; y?: number; size?: number; color?: string }) => (
  <path d={d} transform={`translate(${x} ${y}) scale(${size / 48})`} fill="none" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
)
const Icon = ({ name, x, y = 13, size = 38, color }: { name: string; x: number; y?: number; size?: number; color: string }) => {
  const icon = osmIcons.find(icon => icon.name === name)
  const line = icon && 'width' in icon ? icon.width : undefined
  return <path d={icon?.path} transform={`translate(${x} ${y}) scale(${size / 48})`} fill={line ? 'none' : color} stroke={line ? color : undefined} strokeWidth={line} strokeLinecap="round" strokeLinejoin="round" />
}
const Pill = ({ x = 0, width = 272, line, fill = 'none' }: { x?: number; width?: number; line?: string; fill?: string }) => {
  const edge = line ? .75 : 0
  return <rect x={x + edge} y={edge} width={width - edge * 2} height={64 - edge * 2} rx={32 - edge} fill={fill} stroke={line} strokeWidth="1.5" />
}
const Arrow = ({ x, back, color = light }: { x: number; back?: boolean; color?: string }) => (
  <path d={back ? `M${x + 5} 21L${x - 6} 32L${x + 5} 43` : `M${x - 5} 21L${x + 6} 32L${x - 5} 43`} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
)

const open = 'M40.88 14.24A19.5 19.5 0 1 1 32.29 6.35'
const signs = {
  stop: 'M18.5 29.5v-4.5a5.5 5.5 0 0 1 11 0v4.5M15.5 32h17M24 13.5v2.5M14.5 17.5l2 2M33.5 17.5l-2 2',
  signal: 'M14.5 21.5a13.5 13.5 0 0 1 19 0M18.5 26a8 8 0 0 1 11 0M24 31h.01',
  heat: 'M26.5 21V15.5a2.5 2.5 0 0 0 -5 0V26.5a5 5 0 1 0 5 0v-2M31 16.5h2.5M31 20.5h2.5',
  alarm: 'M17 29.5c1.5 -2 2 -4 2 -7a5 5 0 0 1 10 0c0 3 .5 5 2 7H21.5M22 32.5a2.2 2.2 0 0 0 4 0M24 15v2.5',
}
const Sign = ({ name, color = red }: { name: keyof typeof signs; color?: string }) => <Line d={open + signs[name]} x={12} y={10} size={44} color={color} />

/** They all are as wide and as high. They come from the app that drives the machines, and from the site. */
const pieces: Omit<Piece, 'box'>[] = [
  { name: 'the button that stops the machine', art: () => <>
    <Pill fill={red} />
    <Sign name="stop" color={black} />
    <Words x={152} y={38} size={17} fill={black} anchor="middle">STOP MACHINE</Words>
  </> },
  { name: 'the alarm logs', art: () => <>
    <rect width="272" height="64" rx="14" fill={raised} />
    <Sign name="alarm" />
    <Words x={70} y={38} size={17} fill={light}>Alarm logs</Words>
    <circle cx="238" cy="32" r="16" fill={red} />
    <Words x={238} y={37} size={16} fill={black} anchor="middle">2</Words>
  </> },
  { name: 'the filter test', art: () => <>
    <Pill line={red} />
    <Words x={136} y={38} size={17} fill={red} anchor="middle">TEST FILTER</Words>
  </> },
  { name: 'a connected machine', art: () => <>
    <rect width="272" height="64" rx="14" fill={raised} />
    <Sign name="signal" />
    <Words x={70} y={29} size={17} fill={light}>Veloster A1</Words>
    <Words x={70} y={49} fill={green}>Connected</Words>
    {[0, 1, 2, 3].map(bar => <rect key={bar} x={224 + bar * 8} y={38 - bar * 6} width="5" height={6 + bar * 6} rx="1.5" fill={green} />)}
  </> },
  { name: 'the side movement', art: () => <>
    <Pill width={64} line={grey} />
    <Arrow x={32} back />
    <path d="M84 32H188" stroke={grey} strokeWidth="2" strokeDasharray="0 6.5" strokeLinecap="round" />
    <circle cx="158" cy="32" r="11" fill={red} />
    <Pill x={208} width={64} line={grey} />
    <Arrow x={240} />
  </> },
  { name: 'slide to start', art: () => <>
    <Pill line={grey} />
    <circle cx="32" cy="32" r="26" fill={red} />
    <Arrow x={33} color={black} />
    <Words x={160} y={38} size={17} fill={grey} anchor="middle">Slide to start</Words>
  </> },
  { name: 'the tabs of a product', art: () => <>
    <Pill width={112} line={red} />
    <Words x={56} y={38} size={15} fill={red} anchor="middle">360º view</Words>
    <Words x={162} y={38} size={15} fill={grey} anchor="middle">Materials</Words>
    <Words x={246} y={38} size={15} fill={grey} anchor="middle">Parts</Words>
  </> },
  { name: 'a warning', art: () => <>
    <rect width="272" height="64" rx="14" fill={red} />
    <Sign name="heat" color={black} />
    <Words x={70} y={29} size={17} fill={black}>High temperature</Words>
    <Words x={70} y={49} weight={400} fill={black}>Cool down to 50ºC</Words>
  </> },
  { name: 'the speed', art: () => <>
    <Pill width={64} line={grey} />
    <path d="M22 32H42" stroke={light} strokeWidth="2" strokeLinecap="round" />
    <Text x={136} y={51} size={52} weight={300} fill={light} anchor="middle">43</Text>
    <Pill x={208} width={64} fill={red} />
    <path d="M230 32H250M240 22V42" stroke={black} strokeWidth="2" strokeLinecap="round" />
  </> },
  { name: 'the kinds of work', art: () => <>
    <Pill fill={raised} />
    <circle cx="32" cy="32" r="26" fill={red} />
    {['hole', 'cutting', 'welding', 'heat-treatment', 'wire'].map((name, index) => <Icon key={name} name={name} x={13 + index * 52} color={index ? light : black} />)}
  </> },
  { name: 'manual or automatic', art: () => <>
    <Pill line={grey} />
    <Pill x={136} width={136} fill={red} />
    <Words x={70} y={38} size={17} fill={light} anchor="middle">Manual</Words>
    <Words x={204} y={38} size={17} fill={black} anchor="middle">Automatic</Words>
  </> },
  { name: 'the cutting speed', art: () => <>
    <Words x={0} y={14} fill={light}>CUTTING SPEED</Words>
    <Words x={272} y={14} size={15} fill={red} anchor="end">28 m/s</Words>
    <rect y="40" width="272" height="6" rx="3" fill={raised} />
    <rect y="40" width="170" height="6" rx="3" fill={red} />
    <circle cx="170" cy="43" r="13" fill={light} />
  </> },
]

export const osmPieces: PieceSet = { font: "Chevin, 'M PLUS Rounded 1c'", pieces: pieces.map(piece => ({ ...piece, box: [0, 0, 272, 64] })) }
