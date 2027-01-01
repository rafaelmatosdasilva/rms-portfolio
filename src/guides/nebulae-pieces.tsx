import type { ComponentProps } from 'react'
import { Words as Text, type Piece, type PieceSet } from '../Pieces'
import { icons } from './nebulae-icons'

const [white, pink, raised, black, plum, grey, light] = ['#ffffff', '#f02da1', '#131320', '#0a0b10', '#520047', '#8f8f9a', '#c9c9d1']

const Words = (props: ComponentProps<typeof Text>) => <Text weight={700} {...props} />
const Icon = ({ name, x, y, size, color = light }: { name: string; x: number; y: number; size: number; color?: string }) => (
  <path d={icons.find(icon => icon.name === name)?.path} transform={`translate(${x} ${y}) scale(${size / 48})`} fill="none" stroke={color} strokeWidth="3.6" strokeLinejoin="round" />
)
/** A square with an icon: done, next or still to come. */
const Step = ({ name, x, state, size = 64 }: { name: string; x: number; state: 'on' | 'next' | 'off'; size?: number }) => (
  <>
    <rect x={x} width={size} height={size} fill={state === 'on' ? pink : black} stroke={state === 'on' ? 'none' : state === 'next' ? pink : grey} strokeWidth="1.5" />
    <Icon name={name} x={x + size * .2} y={size * .2} size={size * .6} color={state === 'on' ? black : state === 'next' ? pink : light} />
  </>
)

/** They all are as wide and as high. There is no digital product, so these are proposals made with the identity. */
const pieces: Omit<Piece, 'box'>[] = [
  { name: 'a command', art: () => <>
    <rect width="272" height="64" fill={raised} />
    <Words x={20} y={39} size={21} fill={pink}>{'>'}</Words>
    <Words x={46} y={39} size={21}>deploy</Words>
    <rect x="130" y="21" width="11" height="22" fill={pink} />
  </> },
  { name: 'connected services', art: () => <>
    <path d="M64 32H104" stroke={pink} strokeWidth="3" />
    <path d="M168 32H208" stroke={grey} strokeWidth="3" />
    <Step name="api" x={0} state="on" />
    <Step name="balancer" x={104} state="next" />
    <Step name="data" x={208} state="off" />
  </> },
  { name: 'a deploy button', art: () => <>
    <rect width="272" height="64" fill={pink} />
    <Words x={20} y={39} size={22} fill={black}>deploy</Words>
    <Icon name="deploy" x={216} y={13} size={38} color={black} />
  </> },
  { name: 'lines of code', art: () => (['cloud {', 'scale: auto', '}']).map((line, index) => <g key={line}>
    <Words x={0} y={14 + index * 24} size={17} fill={grey}>{index + 1}</Words>
    <Words x={index === 1 ? 56 : 36} y={14 + index * 24} size={17} fill={index === 1 ? pink : white}>{line}</Words>
  </g>) },
  { name: 'the uptime', art: () => <>
    <Words x={0} y={13} size={17}>uptime</Words>
    <Words x={272} y={13} size={17} fill={pink} anchor="end">99.9%</Words>
    {Array.from({ length: 30 }, (_, index) => <rect key={index} x={index * 9.19} y="26" width="5.5" height="38" fill={index === 19 ? grey : pink} />)}
  </> },
  { name: 'the tools', art: () => <>
    <rect width="272" height="64" fill={raised} />
    <rect width="54.4" height="64" fill={pink} />
    {['terminal', 'branch', 'container', 'api', 'cloud'].map((tool, index) => <Icon key={tool} name={tool} x={10.2 + index * 54.4} y={15} size={34} color={index ? light : black} />)}
  </> },
  { name: 'the progress', art: () => <>
    <Words x={0} y={13} size={17}>deploying</Words>
    <Words x={272} y={13} size={17} fill={pink} anchor="end">70%</Words>
    {Array.from({ length: 10 }, (_, index) => <rect key={index} x={index * 27.55} y="26" width="24" height="38" fill={index < 7 ? pink : raised} />)}
  </> },
  { name: 'the number of nodes', art: () => <>
    <rect x=".75" y=".75" width="62.5" height="62.5" fill="none" stroke={grey} strokeWidth="1.5" />
    <path d="M22 32H42" stroke={white} strokeWidth="3" />
    <Words x={136} y={46} size={42} anchor="middle">4</Words>
    <rect x="208" width="64" height="64" fill={pink} />
    <path d="M230 32H250M240 22V42" stroke={black} strokeWidth="3" />
  </> },
  { name: 'a suggestion', art: () => <>
    <rect x=".75" y=".75" width="270.5" height="31" fill="none" stroke={pink} strokeWidth="1.5" />
    <Words x={14} y={21} size={15}>clu</Words>
    <path d="M45 8V24" stroke={pink} strokeWidth="2" />
    <rect y="32" width="272" height="32" fill={plum} />
    <Icon name="cluster" x={11} y={37} size={22} color={pink} />
    <Words x={44} y={53} size={15}>cluster</Words>
  </> },
  { name: 'the steps of a delivery', art: () => <>
    <path d="M40 20H232" stroke={grey} strokeWidth="3" />
    {(['build', 'test', 'deploy'] as const).map((step, index) => <g key={step} transform={`translate(${10 + index * 106})`}>
      <Step name={['code', 'debug', 'deploy'][index]} x={0} size={40} state={index < 2 ? 'on' : 'off'} />
      <Words x={20} y={61} size={15} fill={index < 2 ? white : grey} anchor="middle">{step}</Words>
    </g>)}
  </> },
  { name: 'an access token', art: () => <>
    <rect x=".75" y=".75" width="270.5" height="62.5" fill="none" stroke={grey} strokeWidth="1.5" />
    {Array.from({ length: 10 }, (_, index) => <rect key={index} x={20 + index * 17} y="28" width="8" height="8" fill={white} />)}
    <rect x="208" width="64" height="64" fill={pink} />
    <path d="M232 26H252V46H232ZM227 40H224V18H246V21" fill="none" stroke={black} strokeWidth="3" strokeLinejoin="round" />
  </> },
  { name: 'a switch', art: () => <>
    <rect width="272" height="64" fill={raised} />
    <Words x={20} y={38} size={18}>auto scale</Words>
    <rect x="184" y="15" width="68" height="34" fill="none" stroke={pink} strokeWidth="2" />
    <rect x="218" y="20" width="29" height="24" fill={pink} />
  </> },
]

export const nebulaePieces: PieceSet = { font: 'Space Mono', pieces: pieces.map(piece => ({ ...piece, box: [0, 0, 272, 64] })) }
