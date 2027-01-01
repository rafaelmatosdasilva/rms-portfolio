import { Words, type Piece, type PieceSet } from '../Pieces'
import { icons } from './eco-icons'

const [green, rise, deep, black, light, red, wine, grey] = ['#18d818', '#03a303', '#012702', '#090c09', '#f5f5f5', '#df0303', '#2a0701', '#8c918c']

const Icon = ({ name, x, y = 13, size = 38, color = light }: { name: string; x: number; y?: number; size?: number; color?: string }) => (
  <path d={icons.find(icon => icon.name === name)?.path} transform={`translate(${x} ${y}) scale(${size / 48})`} fill="none" stroke={color} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" />
)
const Box = ({ x = 0, width = 272, fill = 'none', line }: { x?: number; width?: number; fill?: string; line?: string }) => {
  const edge = line ? .75 : 0
  return <rect x={x + edge} y={edge} width={width - edge * 2} height={64 - edge * 2} rx="8" fill={fill} stroke={line} strokeWidth="1.5" />
}
/** An index of the stock market, with how much it went up or down today. */
const Index = ({ name, change, down }: { name: string; change: string; down?: boolean }) => (
  <>
    <Words x={0} y={46} size={34}>{name}</Words>
    <Box x={150} width={122} fill={down ? red : rise} />
    <path d={down ? 'M174.400 25V39M169.400 34L174.400 39L179.400 34' : 'M174.400 39V25M169.400 30L174.400 25L179.400 30'} fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <Words x={223} y={39} size={20} anchor="middle">{change}</Words>
  </>
)
const Tools = ({ names, on, filled }: { names: string[]; on: number; filled?: boolean }) => (
  <>
    <Box fill={deep} />
    {filled && <Box x={on * 54.4} width={54.4} fill={green} />}
    {names.map((name, index) => <Icon key={name} name={name} x={8 + index * 54.4} color={index === on ? filled ? black : green : filled ? light : grey} />)}
  </>
)

const sound = [6, 26, 22, 8, 14, 10, 17, 8, 28, 25, 10, 24, 14, 11, 7, 19, 19, 14, 30, 20, 13, 19, 6, 13, 11, 25]
const market = [40, 36, 38, 28, 30, 20, 24, 16, 19, 10, 13, 6].map((value, index) => `${(index * 24.18).toFixed(1)} ${8 + value}`).join('L')

/** They all are as wide and as high, after the site and the app. */
const pieces: Omit<Piece, 'box'>[] = [
  { name: 'the period of a chart', art: () => <>
    <Box fill={deep} />
    <Box x={181.3} width={45.3} fill={green} />
    {['1D', '1M', '3M', '6M', '1A', '5A'].map((period, index) => <Words key={period} x={22.7 + index * 45.3} y={38} size={16} fill={index === 4 ? black : light} anchor="middle">{period}</Words>)}
  </> },
  { name: 'the bar of the app', art: () => <Tools names={['open', 'markets', 'favourites', 'explore', 'profile']} on={3} /> },
  { name: 'an interview to listen to', art: () => <>
    <circle cx="32" cy="32" r="32" fill={green} />
    <path d="M25 19L45 32L25 45Z" fill={black} />
    {sound.map((height, index) => <rect key={index} x={78 + index * 7.5} y={32 - height} width="4" height={height * 2} rx="2" fill={index < 16 ? green : grey} opacity={index < 16 ? 1 : .5} />)}
  </> },
  { name: 'the best and the worst of the day', art: () => <>
    <Box width={132} fill={deep} line={green} />
    <Words x={66} y={39} size={19} fill={green} anchor="middle">Melhores</Words>
    <Box x={140} width={132} fill={wine} line={red} />
    <Words x={206} y={39} size={19} fill={light} anchor="middle">Piores</Words>
  </> },
  { name: 'a link to read more', art: () => <>
    <circle cx="32" cy="32" r="30" fill="none" stroke={green} strokeWidth="2" />
    <path d="M18.5 32H45.5M33.5 20L45.5 32L33.5 44" fill="none" stroke={green} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <Words x={80} y={40} size={26} fill={green}>Ler mais</Words>
  </> },
  { name: 'an index that goes down', art: () => <Index name="FTSE" change="4,77%" down /> },
  { name: 'shares and comments', art: () => <>
    <Icon name="share" x={0} y={8} size={48} color={green} />
    <Words x={56} y={41} size={26}>272</Words>
    <Icon name="comment" x={150} y={8} size={48} color={green} />
    <Words x={206} y={41} size={26}>18</Words>
  </> },
  { name: 'an index that goes up', art: () => <Index name="PSI 20" change="0,91%" /> },
  { name: 'a link to copy', art: () => <>
    <Box fill={deep} />
    <Words x={18} y={39} size={19} weight={400} fill={light}>eco.pt/R9JR6</Words>
    <Box x={178} width={94} fill={green} />
    <Words x={225} y={39} size={19} fill={black} anchor="middle">Copiar</Words>
  </> },
  { name: 'the line of the market', art: () => <>
    <path d={`M${market}V64H0Z`} fill={green} opacity=".18" />
    <path d={`M${market}`} fill="none" stroke={green} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="266" cy="14" r="5" fill={green} />
  </> },
  { name: 'the topics', art: () => <Tools names={['banknote', 'taxes', 'central-bank', 'gold', 'crypto']} on={0} filled /> },
  { name: 'the most read', art: () => [1, 2, 3, 4, 5].map((place, index) => <g key={place}>
    <circle cx={23 + index * 56.5} cy="32" r="22" fill={index ? 'none' : green} stroke={green} strokeWidth="2" />
    <Words x={23 + index * 56.5} y={40} size={23} fill={index ? green : black} anchor="middle">{place}</Words>
  </g>) },
]

export const ecoPieces: PieceSet = { font: 'Fira Sans', pieces: pieces.map(piece => ({ ...piece, box: [0, 0, 272, 64] })) }
