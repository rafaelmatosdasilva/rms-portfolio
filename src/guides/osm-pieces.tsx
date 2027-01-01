import { Words, type Piece, type PieceSet } from '../Pieces'
import { osmIcons } from './osm-icons'

const [red, raised, black, light, grey, green] = ['#ff4747', '#1d1616', '#120d0d', '#fafafa', '#fafafa99', '#00be00']

/** Only icons of the library of the brand. Safety is not one of the sixteen that the page shows above. */
const icons = [...osmIcons, { name: 'safety', path: 'M37.3 8.18C38.33 8.29 39.38 8.34 40.42 8.34C41.12 8.34 41.68 8.9 41.68 9.6V24.25C41.68 34.64 33.47 41.27 24.53 45.36C24.19 45.51 23.81 45.51 23.47 45.36C16.1 41.99 9.26 36.92 7.05 29.42C6.85 28.75 7.24 28.05 7.9 27.85C8.57 27.65 9.28 28.04 9.47 28.7C11.32 34.97 17.06 39.55 24 42.81C32.49 38.82 39.16 32.89 39.16 24.25V10.84C38.45 10.81 37.75 10.77 37.05 10.7C36.36 10.63 35.85 10.01 35.92 9.32C35.99 8.62 36.61 8.11 37.3 8.18ZM24 15.66C24.7 15.66 25.26 16.23 25.26 16.93V22.74H31.07C31.77 22.74 32.34 23.3 32.34 24C32.34 24.7 31.77 25.26 31.07 25.26H25.26V31.07C25.26 31.77 24.7 32.34 24 32.34C23.3 32.34 22.74 31.77 22.74 31.07V25.26H16.93C16.23 25.26 15.66 24.7 15.66 24C15.66 23.3 16.23 22.74 16.93 22.74H22.74V16.93C22.74 16.23 23.3 15.66 24 15.66ZM24 2.53C24.35 2.53 24.68 2.67 24.92 2.93C26.78 4.91 29.36 6.34 32.33 7.23C33 7.43 33.38 8.13 33.18 8.8C32.98 9.47 32.28 9.85 31.61 9.65C28.76 8.79 26.11 7.46 24 5.55C20.12 9.04 14.46 10.64 8.84 10.84V23.82C8.84 24.52 8.28 25.09 7.58 25.09C6.88 25.09 6.32 24.52 6.32 23.82V9.6C6.32 8.9 6.88 8.34 7.58 8.34C13.72 8.34 19.62 6.61 23.08 2.93C23.32 2.67 23.65 2.53 24 2.53Z' }]
/** How high an icon is drawn, for the flame and the remote control are narrow, and the others fill their square. */
const heights: Record<string, number> = { 'heat-treatment': 46, 'remote-control': 40, safety: 42 }
/** An icon around the middle of its place. */
const Icon = ({ name, x, color = red }: { name: string; x: number; color?: string }) => {
  const icon = icons.find(icon => icon.name === name)
  const line = icon && 'width' in icon ? icon.width : undefined
  const size = heights[name] ?? 42
  return <path d={icon?.path} transform={`translate(${x - size / 2} ${32 - size / 2}) scale(${size / 48})`} fill={line ? 'none' : color} stroke={line ? color : undefined} strokeWidth={line} strokeLinecap="round" strokeLinejoin="round" />
}
const Pill = ({ x = 0, width = 272, line, fill = 'none' }: { x?: number; width?: number; line?: string; fill?: string }) => {
  const edge = line ? .75 : 0
  return <rect x={x + edge} y={edge} width={width - edge * 2} height={64 - edge * 2} rx={32 - edge} fill={fill} stroke={line} strokeWidth="1.5" />
}
/** The head of an arrow. It stands a little towards its point, where the eye puts the middle. */
const Arrow = ({ x, back, color = light }: { x: number; back?: boolean; color?: string }) => (
  <path d={back ? `M${x + 2.5} 25L${x - 5} 32L${x + 2.5} 39` : `M${x - 2.5} 25L${x + 5} 32L${x - 2.5} 39`} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
)


/** They all are as wide and as high. They come from the app that drives the machines, and from the site. */
const pieces: Omit<Piece, 'box'>[] = [
  { name: 'the speed', art: () => <>
    <Pill width={64} line={red} />
    <path d="M22 32H42" stroke={red} strokeWidth="2" strokeLinecap="round" />
    <Words x={136} y={46} size="large" anchor="middle">43</Words>
    <Pill x={208} width={64} line={red} />
    <path d="M230 32H250M240 22V42" stroke={red} strokeWidth="2" strokeLinecap="round" />
  </> },
  { name: 'the kinds of work', art: () => <>
    <Pill fill={raised} />
    <circle cx="32" cy="32" r="32" fill={red} />
    {['hole', 'cutting', 'welding', 'heat-treatment', 'wire'].map((name, index) => <Icon key={name} name={name} x={index ? 46 + index * 48 : 32} color={index ? grey : black} />)}
  </> },
  { name: 'the alarm logs', art: () => <>
    <Pill fill={raised} />
    <Icon name="safety" x={36} />
    <Words x={70} y={38} fill={light}>Alarm logs</Words>
    <circle cx="238" cy="32" r="16" fill={red} />
    <Words x={238} y={37} fill={black} anchor="middle">2</Words>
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
    <Icon name="machining" x={36} color={black} />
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
    <Icon name="heat-treatment" x={36} />
    <Words x={70} y={28} fill={red}>High temperature</Words>
    <Words x={70} y={49} size="small" fill={grey}>Cool down to 50ºC</Words>
  </> },
  { name: 'a connected machine', art: () => <>
    <Pill fill={raised} />
    <Icon name="remote-control" x={36} />
    <Words x={70} y={29} fill={light}>Veloster A1</Words>
    <Words x={70} y={49} size="small" fill={green}>Connected</Words>
    {[0, 1, 2, 3].map(bar => <rect key={bar} x={224 + bar * 8} y={38 - bar * 6} width="5" height={6 + bar * 6} rx="1.5" fill={green} />)}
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
