import { Words, type Piece, type PieceSet } from '../Pieces'
import { osmIcons } from './osm-icons'

const [red, raised, black, light, grey, green] = ['#ff4747', '#1d1616', '#120d0d', '#fafafa', '#fafafa99', '#00be00']

/** The signs of the app, drawn like the other icons of the brand and added to its library. The page shows sixteen others above. */
const icons = [
  ...osmIcons,
  { name: 'stop', path: 'M11.37 34.36V26.53A12.63 12.63 0 0 1 30.32 15.59M33.85 18.62A12.63 12.63 0 0 1 36.63 26.53V34.36M6.32 41.94H41.68M24 4.29V8.34M7.83 10.36L10.86 13.39M40.17 10.36L37.14 13.39', width: 1.68 },
  { name: 'alarm', path: 'M19.2 35.87H9.09C12.13 32.08 13.39 27.79 13.39 21.73V18.95A10.61 10.61 0 0 1 34.61 18.95V21.73C34.61 27.79 35.87 32.08 38.91 35.87H26.27M19.96 41.94A4.55 4.55 0 0 0 28.04 41.94M24 4.29V8.34', width: 1.68 },
  { name: 'connection', path: 'M5.05 17.43A26.78 26.78 0 0 1 32.84 11.12M37.14 13.04A26.78 26.78 0 0 1 42.95 17.43M12.13 24.63A16.67 16.67 0 0 1 35.87 24.63M18.69 31.07A7.58 7.58 0 0 1 29.31 31.07M24 37.89H24.03', width: 1.68 },
  { name: 'temperature', path: 'M25.01 21.22V9.6A5.05 5.05 0 0 0 14.91 9.6V26.02A9.52 9.52 0 1 0 25.01 26.02M19.96 34.11V18.19M31.83 9.09H38.91M31.83 16.67H35.87', width: 1.68 },
]
/** An icon around the middle of its place. */
const Icon = ({ name, x, color = red }: { name: string; x: number; color?: string }) => {
  const icon = icons.find(icon => icon.name === name)
  const line = icon && 'width' in icon ? icon.width : undefined
  const size = 42
  return <path d={icon?.path} transform={`translate(${x - size / 2} ${32 - size / 2}) scale(${size / 48})`} fill={line ? 'none' : color} stroke={line ? color : undefined} strokeWidth={line} strokeLinecap="round" strokeLinejoin="round" />
}
/** Outlines and arrows are as thick as the lines of the icons. */
const thick = 1.5
const Pill = ({ x = 0, width = 272, line, fill = 'none' }: { x?: number; width?: number; line?: string; fill?: string }) => {
  const edge = line ? thick / 2 : 0
  return <rect x={x + edge} y={edge} width={width - edge * 2} height={64 - edge * 2} rx={32 - edge} fill={fill} stroke={line} strokeWidth={thick} />
}
/** The head of an arrow. It stands a little towards its point, where the eye puts the middle. */
const Arrow = ({ x, back, color = light }: { x: number; back?: boolean; color?: string }) => (
  <path d={back ? `M${x + 2.5} 25L${x - 5} 32L${x + 2.5} 39` : `M${x - 2.5} 25L${x + 5} 32L${x - 2.5} 39`} fill="none" stroke={color} strokeWidth={thick} strokeLinecap="round" strokeLinejoin="round" />
)


/** They all are as wide and as high. They come from the app that drives the machines, and from the site. */
const pieces: Omit<Piece, 'box'>[] = [
  { name: 'the speed', art: () => <>
    <Pill width={64} line={red} />
    <path d="M22 32H42" stroke={red} strokeWidth={thick} strokeLinecap="round" />
    <Words x={136} y={46} size="large" anchor="middle">43</Words>
    <Pill x={208} width={64} line={red} />
    <path d="M230 32H250M240 22V42" stroke={red} strokeWidth={thick} strokeLinecap="round" />
  </> },
  { name: 'the kinds of work', art: () => <>
    <Pill fill={raised} />
    <circle cx="32" cy="32" r="32" fill={red} />
    {['hole', 'cutting', 'welding', 'heat-treatment', 'wire'].map((name, index) => <Icon key={name} name={name} x={index ? 46 + index * 48 : 32} color={index ? grey : black} />)}
  </> },
  { name: 'the alarm logs', art: () => <>
    <Pill fill={raised} />
    <Icon name="alarm" x={32} />
    <Words x={66} y={38} fill={light}>Alarm logs</Words>
    <circle cx="240" cy="32" r="16" fill={red} />
    <Words x={240} y={37} fill={black} anchor="middle">2</Words>
  </> },
  { name: 'the tabs of a product', art: () => <>
    <Pill fill={raised} />
    <Pill width={112} fill={red} />
    <Words x={56} y={38} fill={black} anchor="middle">360º view</Words>
    <Words x={158} y={38} fill={grey} anchor="middle">Materials</Words>
    <Words x={232} y={38} fill={grey} anchor="middle">Parts</Words>
  </> },
  { name: 'the button that stops the machine', art: () => <>
    <Pill fill={red} />
    <Icon name="stop" x={32} color={black} />
    <Words x={152} y={38} fill={black} anchor="middle">Stop machine</Words>
  </> },
  { name: 'the side movement', art: () => <>
    <Pill width={64} line={red} />
    <Arrow x={32} back color={red} />
    <path d="M84 32H188" stroke={grey} strokeWidth="2" strokeDasharray="0 6.5" strokeLinecap="round" />
    <circle cx="158" cy="32" r="11" fill={light} />
    <Pill x={208} width={64} line={red} />
    <Arrow x={240} color={red} />
  </> },
  { name: 'a warning', art: () => <>
    <Pill fill={raised} />
    <Icon name="temperature" x={32} />
    <Words x={66} y={28} fill={red}>High temperature</Words>
    <Words x={66} y={49} size="small" fill={grey}>Cool down to 50ºC</Words>
  </> },
  { name: 'a connected machine', art: () => <>
    <Pill fill={raised} />
    <Icon name="connection" x={32} />
    <Words x={66} y={29} fill={light}>Veloster A1</Words>
    <Words x={66} y={49} size="small" fill={green}>Connected</Words>
    {[0, 1, 2, 3].map(bar => <rect key={bar} x={223 + bar * 8} y={38 - bar * 6} width="5" height={6 + bar * 6} rx="1.5" fill={green} />)}
  </> },
  { name: 'the filter test', art: () => <>
    <Pill line={red} />
    <Words x={136} y={38} fill={red} anchor="middle">Test filter</Words>
  </> },
  { name: 'the cutting speed', art: () => <>
    <Words x={0} y={14} fill={light}>Cutting speed</Words>
    <Words x={272} y={14} fill={red} anchor="end">28 m/s</Words>
    <rect y="40" width="272" height="6" rx="3" fill={raised} />
    <rect y="40" width="170" height="6" rx="3" fill={red} />
    <circle cx="170" cy="43" r="13" fill={light} />
  </> },
  { name: 'slide to start', art: () => <>
    <Pill fill={raised} />
    <circle cx="32" cy="32" r="32" fill={red} />
    <Arrow x={32} color={black} />
    <Words x={166} y={38} fill={light} anchor="middle">Slide to start</Words>
  </> },
  { name: 'manual or automatic', art: () => <>
    <Pill fill={raised} />
    <Pill x={136} width={136} fill={red} />
    <Words x={68} y={38} fill={grey} anchor="middle">Manual</Words>
    <Words x={204} y={38} fill={black} anchor="middle">Automatic</Words>
  </> },
]

export const osmPieces: PieceSet = { font: "Chevin, 'M PLUS Rounded 1c'", ink: light, weights: [500, 300], pieces: pieces.map(piece => ({ ...piece, box: [0, 0, 272, 64] })) }
