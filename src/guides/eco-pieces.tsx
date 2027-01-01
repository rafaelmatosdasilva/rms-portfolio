import { Words, type Piece, type PieceSet } from '../Pieces'
import { icons } from './eco-icons'

const [green, rise, deep, black, light, red, wine, grey] = ['#18d818', '#03a303', '#012702', '#090c09', '#f5f5f5', '#df0303', '#2a0701', '#f5f5f599']

const Icon = ({ name, x, y = 13, size = 38, color = light }: { name: string; x: number; y?: number; size?: number; color?: string }) => (
  <path d={icons.find(icon => icon.name === name)?.path} transform={`translate(${x} ${y}) scale(${size / 48})`} fill="none" stroke={color} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" />
)
const Box = ({ x = 0, width = 272, fill = 'none', line }: { x?: number; width?: number; fill?: string; line?: string }) => {
  const edge = line ? .75 : 0
  return <rect x={x + edge} y={edge} width={width - edge * 2} height={64 - edge * 2} rx="8" fill={fill} stroke={line} strokeWidth="1.5" />
}
/** How much a share went up or down today. */
const Change = ({ x, width, height = 40, down, children }: { x: number; width: number; height?: number; down?: boolean; children: string }) => (
  <g transform={`translate(${x})`}>
    <rect y={32 - height / 2} width={width} height={height} rx="8" fill={down ? red : rise} />
    <path transform={`translate(${width / 2 - 28} 32)`} d={down ? 'M0 -6V6M-5 1L0 6L5 1' : 'M0 6V-6M-5 -1L0 -6L5 -1'} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <Words x={width / 2 + 9} y={38} anchor="middle">{children}</Words>
  </g>
)
const Tools = ({ names, on }: { names: string[]; on: number }) => (
  <>
    <Box fill={deep} />
    {names.map((name, index) => <Icon key={name} name={name} x={8 + index * 54.4} color={index === on ? green : grey} />)}
  </>
)

const sound = [6, 26, 22, 8, 14, 10, 17, 8, 28, 25, 10, 24, 14, 11, 7, 19, 19, 14, 30, 20, 13, 19, 6, 13, 11, 25]

/** They all are as wide and as high, after the site and the app. */
const pieces: Omit<Piece, 'box'>[] = [
  { name: 'the period of a chart', art: () => <>
    <Box fill={deep} />
    <Box x={181.3} width={45.3} fill={green} />
    {['1D', '1M', '3M', '6M', '1A', '5A'].map((period, index) => <Words key={period} x={22.7 + index * 45.3} y={38} fill={index === 4 ? black : light} anchor="middle">{period}</Words>)}
  </> },
  { name: 'the bar of the app', art: () => <Tools names={['open', 'markets', 'favourites', 'explore', 'profile']} on={3} /> },
  { name: 'an interview to listen to', art: () => <>
    <circle cx="32" cy="32" r="32" fill={green} />
    <path d="M25 19L45 32L25 45Z" fill={black} />
    {sound.map((height, index) => <rect key={index} x={78 + index * 7.5} y={32 - height} width="4" height={height * 2} rx="2" fill={index < 16 ? green : grey} opacity={index < 16 ? 1 : .5} />)}
  </> },
  { name: 'the best and the worst of the day', art: () => <>
    <Box width={132} fill={deep} line={green} />
    <Words x={66} y={38} fill={green} anchor="middle">Melhores</Words>
    <Box x={140} width={132} fill={wine} line={red} />
    <Words x={206} y={38} fill={light} anchor="middle">Piores</Words>
  </> },
  { name: 'a link to read more', art: () => <>
    <Box line={green} />
    <Words x={18} y={38} fill={green}>Ler mais</Words>
    <circle cx="236" cy="32" r="15" fill="none" stroke={green} strokeWidth="2" />
    <path d="M229 32H243M237 26L243 32L237 38" fill="none" stroke={green} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </> },
  { name: 'an index that goes down', art: () => <>
    <Words x={0} y={46} size="large">FTSE</Words>
    <Change x={160} width={112} height={64} down>4,77%</Change>
  </> },
  { name: 'shares and comments', art: () => <>
    <Icon name="share" x={0} y={8} size={48} color={green} />
    <Words x={56} y={46} size="large">272</Words>
    <Icon name="comment" x={150} y={8} size={48} color={green} />
    <Words x={206} y={46} size="large">18</Words>
  </> },
  { name: 'a company on the list', art: () => <>
    <circle cx="32" cy="32" r="32" fill={deep} />
    <Words x={32} y={38} fill={green} anchor="middle">G</Words>
    <Words x={78} y={28}>Galp Energia</Words>
    <Words x={78} y={49} size="small" fill={grey}>16,98€</Words>
    <Change x={184} width={88}>1,68%</Change>
  </> },
  { name: 'a link to copy', art: () => <>
    <Box fill={deep} />
    <Words x={18} y={38} fill={light}>eco.pt/R9JR6</Words>
    <Box x={178} width={94} fill={green} />
    <Words x={225} y={38} fill={black} anchor="middle">Copiar</Words>
  </> },
  { name: 'the line of the market', art: () => <>
    <Box fill={deep} />
    <Change x={12} width={88}>1,17%</Change>
    <path d="M114 52L134 44L150 48L168 30L184 36L204 18L224 26L256 12" fill="none" stroke={green} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="256" cy="12" r="5" fill={green} />
  </> },
  { name: 'a live story', art: () => <>
    <Box width={96} fill={red} />
    <circle cx="20" cy="32" r="4" fill="currentColor" />
    <Words x={33} y={38}>Direto</Words>
    <Words x={114} y={38} fill={light}>Bolsa abre em alta</Words>
  </> },
  { name: 'the most read', art: () => [1, 2, 3, 4, 5].map((place, index) => <g key={place}>
    <circle cx={23 + index * 56.5} cy="32" r="22" fill={index ? 'none' : green} stroke={green} strokeWidth="2" />
    <Words x={23 + index * 56.5} y={38} fill={index ? green : black} anchor="middle">{place}</Words>
  </g>) },
]

export const ecoPieces: PieceSet = { font: 'Fira Sans', ink: light, weights: [500, 500], pieces: pieces.map(piece => ({ ...piece, box: [0, 0, 272, 64] })) }
