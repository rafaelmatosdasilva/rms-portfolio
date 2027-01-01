import { Words, type Piece, type PieceSet } from '../Pieces'
import { icons } from './nebulae-icons'

const [white, pink, raised, black, plum, grey] = ['#ffffff', '#f02da1', '#131320', '#0a0b10', '#520047', '#ffffff99']

/** Every line is as thick: of icons of any size, of boxes and between steps. */
const thick = 2.2
const Icon = ({ name, x, y, size, color = white }: { name: string; x: number; y: number; size: number; color?: string }) => (
  <path d={icons.find(icon => icon.name === name)?.path} transform={`translate(${x} ${y}) scale(${size / 48})`} fill="none" stroke={color} strokeWidth={thick * 48 / size} strokeLinejoin="round" />
)
const Frame = ({ x = 0, width = 272, height = 64, color = grey }: { x?: number; width?: number; height?: number; color?: string }) => (
  <rect x={x + thick / 2} y={thick / 2} width={width - thick} height={height - thick} fill="none" stroke={color} strokeWidth={thick} />
)
/** A square with an icon, reached or still to come. */
const Step = ({ name, x, reached, size = 64 }: { name: string; x: number; reached: boolean; size?: number }) => (
  <>
    {reached ? <rect x={x} width={size} height={size} fill={pink} /> : <Frame x={x} width={size} height={size} />}
    <Icon name={name} x={x + size * .2} y={size * .2} size={size * .6} color={reached ? black : grey} />
  </>
)

/** They all are as wide and as high. There is no digital product, so these are proposals made with the identity. */
const pieces: Omit<Piece, 'box'>[] = [
  { name: 'the uptime', art: () => <>
    <Words x={0} y={13}>uptime</Words>
    <Words x={272} y={13} fill={pink} anchor="end">99.9%</Words>
    {Array.from({ length: 30 }, (_, index) => <rect key={index} x={index * 9.19} y="26" width="5.5" height="38" fill={index === 19 ? grey : pink} />)}
  </> },
  { name: 'the tools', art: () => <>
    <rect width="272" height="64" fill={raised} />
    <rect width="54.4" height="64" fill={pink} />
    {['terminal', 'branch', 'container', 'api', 'cloud'].map((tool, index) => <Icon key={tool} name={tool} x={10.2 + index * 54.4} y={15} size={34} color={index ? grey : black} />)}
  </> },
  { name: 'an access token', art: () => <>
    <Frame />
    {Array.from({ length: 10 }, (_, index) => <rect key={index} x={20 + index * 17} y="28" width="8" height="8" fill={white} />)}
    <rect x="208" width="64" height="64" fill={pink} />
    <path d="M232 26H252V46H232ZM227 40H224V18H246V21" fill="none" stroke={black} strokeWidth={thick} strokeLinejoin="round" />
  </> },
  { name: 'the number of nodes', art: () => <>
    <Frame width={64} color={pink} />
    <Frame x={208} width={64} color={pink} />
    <path d="M22 32H42M230 32H250M240 22V42" stroke={pink} strokeWidth={thick} />
    <Words x={136} y={46} size="large" anchor="middle">4</Words>
  </> },
  { name: 'a suggestion', art: () => <>
    <Frame height={33} />
    <Words x={20} y={21}>clu</Words>
    <path d="M51 8V24" stroke={pink} strokeWidth={thick} />
    <rect y="32" width="272" height="32" fill={plum} />
    <Icon name="cluster" x={20} y={37} size={22} color={pink} />
    <Words x={52} y={53}>cluster</Words>
  </> },
  { name: 'a switch', art: () => <>
    <rect width="272" height="64" fill={raised} />
    <Words x={20} y={38}>auto scale</Words>
    <rect x="184" y="15" width="68" height="34" fill="none" stroke={pink} strokeWidth={thick} />
    <rect x="218" y="20" width="29" height="24" fill={pink} />
  </> },
  { name: 'lines of code', art: () => (['cloud {', 'scale: auto', '}']).map((line, index) => <g key={line}>
    <Words x={0} y={14 + index * 24} fill={grey}>{index + 1}</Words>
    <Words x={index === 1 ? 56 : 36} y={14 + index * 24} fill={index === 1 ? pink : white}>{line}</Words>
  </g>) },
  { name: 'connected services', art: () => <>
    <path d="M64 32H104" stroke={pink} strokeWidth={thick} />
    <path d="M168 32H208" stroke={grey} strokeWidth={thick} />
    <Step name="api" x={0} reached />
    <Step name="balancer" x={104} reached />
    <Step name="data" x={208} reached={false} />
  </> },
  { name: 'the progress', art: () => <>
    <Words x={0} y={13}>deploying</Words>
    <Words x={272} y={13} fill={pink} anchor="end">70%</Words>
    {Array.from({ length: 10 }, (_, index) => <rect key={index} x={index * 27.55} y="26" width="24" height="38" fill={index < 7 ? pink : raised} />)}
  </> },
  { name: 'the steps of a delivery', art: () => <>
    <path d="M50 20H116" stroke={pink} strokeWidth={thick} />
    <path d="M156 20H222" stroke={grey} strokeWidth={thick} />
    {(['build', 'test', 'deploy'] as const).map((step, index) => <g key={step} transform={`translate(${10 + index * 106})`}>
      <Step name={['code', 'debug', 'deploy'][index]} x={0} size={40} reached={index < 2} />
      <Words x={20} y={61} size="small" fill={index < 2 ? white : grey} anchor="middle">{step}</Words>
    </g>)}
  </> },
  { name: 'a deploy button', art: () => <>
    <rect width="272" height="64" fill={pink} />
    <Words x={20} y={38} fill={black}>deploy</Words>
    <Icon name="deploy" x={223} y={15} size={34} color={black} />
  </> },
  { name: 'a command', art: () => <>
    <Frame />
    <Words x={20} y={38} fill={pink}>{'>'}</Words>
    <Words x={42} y={38}>deploy</Words>
    <rect x="106" y="22" width="9" height="20" fill={pink} />
  </> },
]

export const nebulaePieces: PieceSet = { font: 'Space Mono', ink: white, weights: [700, 700], pieces: pieces.map(piece => ({ ...piece, box: [0, 0, 272, 64] })) }
