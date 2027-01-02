import DrawnIcon from '../DrawnIcon'
import { Words, type Piece, type PieceSet } from '../Pieces'
import { cropsIcons, monitoringIcons, weatherIcons } from './wisecrop-icons'

const color = (token: string) => `var(--wisecrop-${token})`
const [green, black, light, grey, faint] = [color('primary'), color('tertiary'), '#f5f5f5', '#f5f5f599', '#f5f5f533']

const icons = [...weatherIcons, ...monitoringIcons, ...cropsIcons]
const Icon = ({ name, x, y = 8, size = 48 }: { name: string; x: number; y?: number; size?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${size / 48})`}><DrawnIcon shapes={icons.find(icon => icon.name === name)!.shapes} /></g>
)
/** The sun without clouds, in the line of the other icons. */
const Sun = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`} fill={color('sun-fill')} stroke={color('sun')} strokeWidth="1.2" strokeLinecap="round">
    <circle r="6.5" />
    {Array.from({ length: 8 }, (_, index) => <path key={index} d="M0 -10V-13" transform={`rotate(${index * 45})`} />)}
  </g>
)
const thick = 2
/** Buttons and cards have a small corner, and chips and switches are fully round. */
const Box = ({ x = 0, width = 272, height = 64, fill = 'none', line, round }: { x?: number; width?: number; height?: number; fill?: string; line?: string; round?: boolean }) => {
  const edge = line ? thick / 2 : 0
  return <rect x={x + edge} y={(64 - height) / 2 + edge} width={width - edge * 2} height={height - edge * 2} rx={(round ? height / 2 : 4) - edge} fill={fill} stroke={line} strokeWidth={thick} />
}
const Line = ({ d, stroke = light, width = thick }: { d: string; stroke?: string; width?: number }) => <path d={d} fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
/** A field is a line with its label above it. */
const Field = ({ label, value }: { label: string; value: string }) => <>
  <Words x={0} y={18} size="small" fill={grey}>{label}</Words>
  <Words x={0} y={46}>{value}</Words>
  <Line d="M1 63H271" stroke={grey} />
</>
const Switch = ({ x, on }: { x: number; on?: boolean }) => <>
  <Box x={x} width={56} height={32} fill={on ? green : 'none'} line={on ? green : grey} round />
  <circle cx={on ? x + 40 : x + 16} cy="32" r="9" fill={on ? black : grey} />
</>
const Cross = ({ x }: { x: number }) => <Line d={`M${x - 4} 28L${x + 4} 36M${x + 4} 28L${x - 4} 36`} stroke={grey} />

/** From too little to too much of a nutrient in the soil. */
const scale = ['red', 'red', 'orange', 'orange', 'sun', 'primary', 'primary', 'primary', 'primary', 'primary', 'sun', 'orange', 'orange', 'red', 'red']
const plan = [[24, 14], [0, 42], [56, 0], [0, 26], [44, 0], [30, 30], [18, 28]]

/** They all are as wide and as high, after the site and the app. */
const pieces: Omit<Piece, 'box'>[] = [
  { name: 'the weather today', art: () => <>
    <Icon name="sun overcast" x={0} y={2} size={60} />
    <Words x={78} y={28}>Hoje</Words>
    <Words x={78} y={49} size="small" fill={grey}>Pouco nublado</Words>
    <Words x={272} y={46} size="large" fill={color('orange')} anchor="end">23º</Words>
  </> },
  { name: 'a switch for the irrigation', art: () => <>
    <Icon name="sprinkler" x={0} y={4} size={56} />
    <Words x={78} y={28}>Rega</Words>
    <Words x={78} y={49} size="small" fill={grey}>Automático</Words>
    <Switch x={216} on />
  </> },
  { name: 'a list of stations to choose from', art: () => <>
    <Field label="Estações" value="Kiwi" />
    <Line d="M252 38L259 45L266 38" />
  </> },
  { name: 'the boron in the soil on a scale', art: () => <>
    <Words x={0} y={18}>Boro</Words>
    <Words x={272} y={18} fill={grey} anchor="end">2.27%</Words>
    {scale.map((token, index) => <rect key={index} x={index * 18.2 + 1} y="35" width="15.2" height="28" rx="2" fill={color(`${token}-fill`)} stroke={color(token)} strokeWidth={thick} />)}
    <circle cx={11.5 * 18.2 - 1} cy="49" r="6" fill={light} />
  </> },
  { name: 'the sensors of a chart', art: () => <>
    <Box width={124} height={48} line={grey} round />
    <Words x={22} y={38}>Temp.</Words>
    <Cross x={100} />
    <Box x={132} width={140} height={48} line={grey} round />
    <Words x={152} y={38}>Humidade</Words>
    <Cross x={250} />
  </> },
  { name: 'the analyses of soil, leaves and water', art: () => <>
    <Words x={45} y={38} fill={green} anchor="middle">Solo</Words>
    <Words x={136} y={38} fill={grey} anchor="middle">Foliar</Words>
    <Words x={227} y={38} fill={grey} anchor="middle">Água</Words>
    <Line d="M1 63H271" stroke={faint} />
    <Line d="M1 63H90" stroke={green} />
  </> },
  { name: 'the nutrition plan for seven days', art: () => plan.map(([done, todo], index) => <g key={index}>
    {done > 0 && <rect x={index * 40 + 1} y={63 - done} width="30" height={done} rx="2" fill={color('primary-fill')} stroke={green} strokeWidth={thick} />}
    {todo > 0 && <rect x={index * 40 + 1} y={63 - done - todo} width="30" height={todo} rx="2" fill={color('red-fill')} stroke={color('red')} strokeWidth={thick} />}
  </g>) },
  { name: 'a button to enter', art: () => <>
    <Box fill={green} />
    <Words x={136} y={38} fill={black} anchor="middle">Entrar</Words>
  </> },
  { name: 'the water in a tank', art: () => <>
    <Icon name="pumping" x={0} y={4} size={56} />
    <Words x={78} y={28}>Tanque 1</Words>
    <Words x={78} y={49} size="small" fill={grey}>Sector 3</Words>
    <Words x={272} y={46} size="large" fill={color('water')} anchor="end">124</Words>
  </> },
  { name: 'the range of a scale', art: () => <>
    <Words x={0} y={18}>Escala</Words>
    <Words x={272} y={18} fill={grey} anchor="end">-100 &gt; 50</Words>
    <Line d="M1 48H271" stroke={faint} width={4} />
    <Line d="M40 48H196" stroke={green} width={4} />
    <circle cx="40" cy="48" r="12" fill={light} />
    <circle cx="196" cy="48" r="12" fill={light} />
  </> },
  { name: 'the forecast for the week', art: () => <>
    <Box width={62} fill={color('steel-fill')} />
    {['sun overcast', 'sun', 'clouds', 'sun rain'].map((name, index) => <g key={name}>
      {name === 'sun' ? <Sun x={index * 70 + 31} y={22} /> : <Icon name={name} x={index * 70 + 13} y={4} size={36} />}
      <Words x={index * 70 + 31} y={56} size="small" fill={index ? grey : light} anchor="middle">{['Hoje', 'Ter', 'Qua', 'Qui'][index]}</Words>
    </g>)}
  </> },
  { name: 'the next harvest', art: () => <>
    <Icon name="pepper" x={0} y={2} size={60} />
    <Words x={78} y={28}>Colheita</Words>
    <Words x={78} y={49} size="small" fill={grey}>Faltam 4320 GD</Words>
    <Line d="M250 22L260 32L250 42" stroke={green} />
  </> },
]

export const wisecropPieces: PieceSet = { font: 'Roboto', ink: light, weights: [500, 300], pieces: pieces.map(piece => ({ ...piece, box: [0, 0, 272, 64] })) }
