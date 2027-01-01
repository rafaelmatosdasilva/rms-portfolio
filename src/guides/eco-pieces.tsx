import { Words, type Piece, type PieceSet } from '../Pieces'
import { icons } from './eco-icons'

const [green, rise, deep, black, light, red, grey] = ['#18d818', '#03a303', '#012702', '#090c09', '#f5f5f5', '#df0303', '#f5f5f599']

/** Every line is as thick, of icons of any size and of outlines. */
const thick = 2
const Icon = ({ name, x, y = 13, size = 38, color = light }: { name: string; x: number; y?: number; size?: number; color?: string }) => (
  <path d={icons.find(icon => icon.name === name)?.path} transform={`translate(${x} ${y}) scale(${size / 48})`} fill="none" stroke={color} strokeWidth={thick * 48 / size} strokeLinejoin="round" strokeLinecap="round" />
)
/** Buttons are fully round, and so is what holds a row of them. Fields, tags and cards have a small corner. */
const Box = ({ x = 0, width = 272, height = 64, fill = 'none', line, button }: { x?: number; width?: number; height?: number; fill?: string; line?: string; button?: boolean }) => {
  const edge = line ? thick / 2 : 0
  return <rect x={x + edge} y={(64 - height) / 2 + edge} width={width - edge * 2} height={height - edge * 2} rx={(button ? height / 2 : 8) - edge} fill={fill} stroke={line} strokeWidth={thick} />
}
/** A round button, by its middle. */
const Round = ({ x, fill, line }: { x: number; fill?: string; line?: string }) => <Box x={x - 24} width={48} height={48} fill={fill} line={line} button />
/** How much a share went up or down today. */
const Change = ({ x, down, children }: { x: number; down?: boolean; children: string }) => (
  <g transform={`translate(${x})`}>
    <rect y="12" width="88" height="40" rx="8" fill={down ? red : rise} />
    <path transform="translate(16 32)" d={down ? 'M0 -6V6M-5 1L0 6L5 1' : 'M0 6V-6M-5 -1L0 -6L5 -1'} fill="none" stroke="currentColor" strokeWidth={thick} strokeLinecap="round" strokeLinejoin="round" />
    <Words x={53} y={38} anchor="middle">{children}</Words>
  </g>
)
const Tools = ({ names, on }: { names: string[]; on: number }) => (
  <>
    <Box fill={deep} button />
    <Round x={32 + on * 52} fill={green} />
    {names.map((name, index) => <Icon key={name} name={name} x={17 + index * 52} y={17} size={30} color={index === on ? black : grey} />)}
  </>
)

const sound = [6, 26, 22, 8, 14, 10, 17, 8, 28, 25, 10, 24, 14, 11, 7, 19, 19, 14, 30, 20, 13, 19, 6, 13, 11, 25]

/** They all are as wide and as high, after the site and the app. */
const pieces: Omit<Piece, 'box'>[] = [
  { name: 'a link to copy', art: () => <>
    <Box line={grey} />
    <Words x={20} y={38}>eco.pt/R9JR6</Words>
    <Box x={170} width={94} height={48} fill={green} button />
    <Words x={217} y={38} fill={black} anchor="middle">Copiar</Words>
  </> },
  { name: 'a company on the list', art: () => <>
    <Box width={64} fill={deep} />
    <Words x={32} y={38} fill={green} anchor="middle">G</Words>
    <Words x={78} y={28}>Galp Energia</Words>
    <Words x={78} y={49} size="small" fill={grey}>16,98€</Words>
    <Change x={184}>1,68%</Change>
  </> },
  { name: 'a link to read more', art: () => <>
    <Box line={green} button />
    <Words x={26} y={38} fill={green}>Ler mais</Words>
    <path d="M226 32H246M238 24L246 32L238 40" fill="none" stroke={green} strokeWidth={thick} strokeLinecap="round" strokeLinejoin="round" />
  </> },
  { name: 'the best and the worst of the day', art: () => <>
    <Box fill={deep} button />
    <Box width={136} fill={green} button />
    <Words x={68} y={38} fill={black} anchor="middle">Melhores</Words>
    <Words x={204} y={38} fill={grey} anchor="middle">Piores</Words>
  </> },
  { name: 'the bar of the app', art: () => <Tools names={['open', 'markets', 'favourites', 'explore', 'profile']} on={3} /> },
  { name: 'a live story', art: () => <>
    <rect y="12" width="88" height="40" rx="8" fill={red} />
    <circle cx="16" cy="32" r="4" fill="currentColor" />
    <Words x={53} y={38} anchor="middle">Direto</Words>
    <Words x={104} y={38}>Bolsa abre em alta</Words>
  </> },
  { name: 'an interview to listen to', art: () => <>
    <Box width={64} fill={green} button />
    <path d="M25 20L44 32L25 44Z" fill={black} />
    {sound.slice(0, 24).map((height, index) => <rect key={index} x={84 + index * 8} y={32 - height * .75} width="4" height={height * 1.5} rx="2" fill={index < 14 ? green : grey} />)}
  </> },
  { name: 'shares and comments', art: () => <>
    <Icon name="share" x={0} y={8} size={48} color={green} />
    <Words x={56} y={46} size="large">272</Words>
    <Icon name="comment" x={150} y={8} size={48} color={green} />
    <Words x={206} y={46} size="large">18</Words>
  </> },
  { name: 'the most read', art: () => [1, 2, 3, 4, 5].map((place, index) => <g key={place}>
    {index ? <Round x={24 + index * 56} line={grey} /> : <Round x={24} fill={green} />}
    <Words x={24 + index * 56} y={38} fill={index ? grey : black} anchor="middle">{place}</Words>
  </g>) },
  { name: 'the period of a chart', art: () => <>
    <Box fill={deep} button />
    <Round x={32 + 4 * 41.6} fill={green} />
    {['1D', '1M', '3M', '6M', '1A', '5A'].map((period, index) => <Words key={period} x={32 + index * 41.6} y={38} fill={index === 4 ? black : grey} anchor="middle">{period}</Words>)}
  </> },
  { name: 'an index that goes down', art: () => <>
    <Words x={0} y={46} size="large">FTSE</Words>
    <Change x={184} down>4,77%</Change>
  </> },
  { name: 'the line of the market', art: () => <>
    <Box fill={deep} />
    <path d="M114 52L134 44L150 48L168 30L184 36L204 18L224 26L254 14V64H114Z" fill={green} opacity=".18" />
    <path d="M114 52L134 44L150 48L168 30L184 36L204 18L224 26L254 14" fill="none" stroke={green} strokeWidth={thick} strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="254" cy="14" r="5" fill={green} />
    <Change x={12}>1,17%</Change>
  </> },
]

export const ecoPieces: PieceSet = { font: 'Fira Sans', ink: light, weights: [500, 500], pieces: pieces.map(piece => ({ ...piece, box: [0, 0, 272, 64] })) }
