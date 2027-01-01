import { Words, type Piece, type PieceSet } from '../Pieces'
import { icons } from './cpr-icons'

const [red, blue, raised, black, light, grey] = ['#ff4747', '#00a0ff', '#1d1616', '#120d0d', '#f7f7f7', '#f7f7f799']

/** Every line is as thick, of icons of any size and of outlines. */
const thick = 2.2
/** The icons have a red and a blue part, or one colour on a button. */
const Icon = ({ name, x, y = 10, size = 44, color }: { name: string; x: number; y?: number; size?: number; color?: string }) => {
  const icon = icons.find(icon => icon.name === name)
  return (
    <g transform={`translate(${x} ${y}) scale(${size / 48})`} fill="none" strokeWidth={thick * 48 / size} strokeLinecap="round" strokeLinejoin="round">
      <path d={icon?.path} stroke={color ?? red} />
      {icon && 'accent' in icon && <path d={icon.accent} stroke={color ?? blue} />}
    </g>
  )
}
const Pill = ({ fill }: { fill: string }) => <rect width="272" height="64" rx="32" fill={fill} />
const Field = () => <rect x={thick / 2} y={thick / 2} width={272 - thick} height={64 - thick} rx={32 - thick / 2} fill="none" stroke={grey} strokeWidth={thick} />
/** What a visitor can do here, with the icon of the action at the end. */
const Action = ({ fill, icon, action, children }: { fill: string; icon: string; action: string; children: string }) => (
  <>
    <Pill fill={fill} />
    <Icon name={icon} x={12} color={black} />
    <Words x={62} y={38} fill={black}>{children}</Words>
    <circle cx="240" cy="32" r="24" fill={black} />
    <Icon name={action} x={224} y={16} size={32} color={fill} />
  </>
)

/** They all are as wide and as high, after the site and its shop. */
const pieces: Omit<Piece, 'box'>[] = [
  { name: 'slide to call for help', art: () => <>
    <Pill fill={raised} />
    <circle cx="32" cy="32" r="32" fill={red} />
    <Icon name="helpline" x={9} y={9} size={46} color={black} />
    <Words x={80} y={38}>Ligar 112</Words>
    {[.35, .65, 1].map((opacity, index) => <path key={index} d={`M${206 + index * 16} 24L${214 + index * 16} 32L${206 + index * 16} 40`} fill="none" stroke={red} strokeWidth={thick} strokeLinecap="round" strokeLinejoin="round" opacity={opacity} />)}
  </> },
  { name: 'a way to find a course', art: () => <Action fill={blue} icon="course" action="search">Encontre um curso</Action> },
  { name: 'the duration of a course', art: () => <>
    <Icon name="duration" x={0} y={0} size={64} />
    <Words x={82} y={35} size="large">8h + 8h</Words>
    <Words x={82} y={58} size="small" fill={grey}>Duração</Words>
  </> },
  { name: 'a video', art: () => <>
    <Pill fill={raised} />
    <circle cx="32" cy="32" r="32" fill={red} />
    <path d="M25 20L44 32L25 44Z" fill="none" stroke={black} strokeWidth={thick} strokeLinejoin="round" />
    <path d="M82 25H246" stroke={grey} strokeWidth="4" strokeLinecap="round" />
    <path d="M82 25H160" stroke={red} strokeWidth="4" strokeLinecap="round" />
    <circle cx="160" cy="25" r="8" fill={light} />
    <Words x={80} y={50} size="small">1:20</Words>
    <Words x={248} y={50} size="small" fill={grey} anchor="end">2:45</Words>
  </> },
  { name: 'a list or a grid', art: () => <>
    <Pill fill={raised} />
    <rect width="136" height="64" rx="32" fill={red} />
    <path d="M42 21H94M42 32H94M42 43H94" stroke={black} strokeWidth={thick} strokeLinecap="round" />
    {[0, 1, 2, 3, 4, 5].map(index => <rect key={index} x={184.5 + (index % 3) * 15} y={20 + Math.floor(index / 3) * 15} width="9" height="9" rx="2.5" fill="none" stroke={grey} strokeWidth={thick} />)}
  </> },
  { name: 'the search', art: () => <>
    <Field />
    <Icon name="search" x={12} y={12} size={40} />
    <Words x={66} y={38} fill={grey}>Procurar curso, região</Words>
  </> },
  { name: 'the chosen filters', art: () => [{ label: 'Porto', fill: red }, { label: 'Básico', fill: blue }].map(({ label, fill }, index) => <g key={label} transform={`translate(${index * 142} 0)`}>
    <rect width="130" height="64" rx="32" fill={fill} />
    <Words x={22} y={38} fill={black}>{label}</Words>
    <circle cx="100" cy="32" r="13" fill="none" stroke={black} strokeWidth={thick} />
    <path d="M95.5 27.5L104.5 36.5M104.5 27.5L95.5 36.5" stroke={black} strokeWidth={thick} strokeLinecap="round" />
  </g>) },
  { name: 'the month', art: () => <>
    {[32, 240].map(x => <circle key={x} cx={x} cy="32" r={32 - thick / 2} fill="none" stroke={red} strokeWidth={thick} />)}
    <path d="M42 32H22M30 24L22 32L30 40M230 32H250M242 24L250 32L242 40" fill="none" stroke={red} strokeWidth={thick} strokeLinecap="round" strokeLinejoin="round" />
    <Words x={136} y={38} anchor="middle">Abril, 2018</Words>
  </> },
  { name: 'the colours of a T-shirt', art: () => <>
    {[light, red, blue, black].map((color, index) => <circle key={color} cx={32 + index * 69.3} cy="32" r="23" fill={color} stroke={color === black ? grey : undefined} strokeWidth={thick} />)}
    <circle cx="32" cy="32" r="30" fill="none" stroke={light} strokeWidth={thick} />
  </> },
  { name: 'the basket', art: () => <>
    <Pill fill={raised} />
    <Icon name="cart" x={16} />
    <Words x={74} y={38}>Cesto</Words>
    <circle cx="240" cy="32" r="18" fill={red} />
    <Words x={240} y={38} fill={black} anchor="middle">3</Words>
  </> },
  { name: 'the newsletter', art: () => <>
    <Field />
    <Words x={24} y={38} fill={grey}>O seu email</Words>
    <circle cx="240" cy="32" r="24" fill={blue} />
    <Icon name="mail" x={223} y={15} size={34} color={black} />
  </> },
  { name: 'a way to become a member', art: () => <Action fill={red} icon="member" action="edit">Torne-se sócio</Action> },
]

export const cprPieces: PieceSet = { font: "Chevin, 'M PLUS Rounded 1c'", ink: light, weights: [500, 300], pieces: pieces.map(piece => ({ ...piece, box: [0, 0, 272, 64] })) }
