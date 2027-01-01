import { Words, type Piece, type PieceSet } from '../Pieces'
import { icons } from './cpr-icons'

const [red, blue, raised, black, light, grey] = ['#ff4747', '#00a0ff', '#1d1616', '#120d0d', '#f7f7f7', '#9a9292']

/** The icons have a red and a blue part, or one colour on a button. */
const Icon = ({ name, x, y = 10, size = 44, color }: { name: string; x: number; y?: number; size?: number; color?: string }) => {
  const icon = icons.find(icon => icon.name === name)
  return (
    <g transform={`translate(${x} ${y}) scale(${size / 48})`} fill="none" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={icon?.path} stroke={color ?? red} />
      {icon && 'accent' in icon && <path d={icon.accent} stroke={color ?? blue} />}
    </g>
  )
}
const Pill = ({ fill }: { fill: string }) => <rect width="272" height="64" rx="32" fill={fill} />
/** What a visitor can do here, with the icon of the action at the end. */
const Action = ({ fill, icon, action, size, x, children }: { fill: string; icon: string; action: string; size: number; x: number; children: string }) => (
  <>
    <Pill fill={fill} />
    <Icon name={icon} x={12} color={black} />
    <Words x={x} y={38} size={size} fill={black}>{children}</Words>
    <circle cx="240" cy="32" r="24" fill={black} />
    <Icon name={action} x={224} y={16} size={32} color={fill} />
  </>
)

/** They all are as wide and as high, after the site and its shop. */
const pieces: Omit<Piece, 'box'>[] = [
  { name: 'the basket', art: () => <>
    <Pill fill={raised} />
    <Icon name="cart" x={16} />
    <Words x={74} y={39} size={20}>Cesto</Words>
    <circle cx="238" cy="32" r="18" fill={red} />
    <Words x={238} y={39} size={20} fill={black} anchor="middle">3</Words>
  </> },
  { name: 'the chosen filters', art: () => [{ label: 'Porto', fill: red }, { label: 'Básico', fill: blue }].map(({ label, fill }, index) => <g key={label} transform={`translate(${index * 142} 0)`}>
    <rect width="130" height="64" rx="32" fill={fill} />
    <Words x={22} y={39} size={18} fill={black}>{label}</Words>
    <path d="M99 27L109 37M109 27L99 37" stroke={black} strokeWidth="2.4" strokeLinecap="round" />
  </g>) },
  { name: 'a list or a grid', art: () => <>
    <Pill fill={raised} />
    <rect width="136" height="64" rx="32" fill={red} />
    <path d="M46 22H90M46 32H90M46 42H90" stroke={black} strokeWidth="4" strokeLinecap="round" />
    {[0, 1, 2, 3, 4, 5].map(index => <rect key={index} x={186 + (index % 3) * 13} y={20 + Math.floor(index / 3) * 13} width="9" height="9" rx="2.5" fill={light} />)}
  </> },
  { name: 'the month', art: () => <>
    {[0, 216].map(x => <rect key={x} x={x + .75} y=".75" width="54.5" height="62.5" rx="10" fill="none" stroke={grey} strokeWidth="1.5" />)}
    <path d="M38 32H18M26 24L18 32L26 40M234 32H254M246 24L254 32L246 40" fill="none" stroke={red} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    <Words x={136} y={40} size={23} anchor="middle">Abril, 2018</Words>
  </> },
  { name: 'a way to find a course', art: () => <Action fill={blue} icon="course" action="search" size={16} x={61}>Encontre um curso</Action> },
  { name: 'the duration of a course', art: () => <>
    <Icon name="duration" x={0} y={0} size={64} />
    <Words x={82} y={34} size={30} weight={300}>8h + 8h</Words>
    <Words x={82} y={58} size={16} weight={400} fill={grey}>Duração</Words>
  </> },
  { name: 'a course on the calendar', art: () => <>
    <Words x={0} y={50} size={50} weight={300} fill={red}>21</Words>
    <Words x={72} y={28} size={19}>CB SBV</Words>
    <Words x={72} y={51} size={16} weight={400} fill={grey}>Matosinhos</Words>
    <Words x={272} y={40} size={21} fill={blue} anchor="end">€200</Words>
  </> },
  { name: 'the title of a page', art: () => <>
    <rect x="40" width="192" height="38" rx="10" fill={red} />
    <Words x={136} y={26} size={20} fill={black} anchor="middle">CALENDÁRIO</Words>
    <rect x="24" y="38" width="224" height="26" rx="8" fill={blue} />
    <Words x={136} y={56} size={13} fill={black} anchor="middle">Escolas e cursos</Words>
  </> },
  { name: 'the search', art: () => <>
    <Pill fill={raised} />
    <Icon name="search" x={14} y={12} size={40} />
    <Words x={66} y={39} size={17} weight={400} fill={grey}>Procurar curso, região</Words>
  </> },
  { name: 'the colours of a T-shirt', art: () => <>
    {[light, red, blue, black].map((color, index) => <circle key={color} cx={32 + index * 69.3} cy="32" r="23" fill={color} stroke={color === black ? grey : undefined} strokeWidth="1.5" />)}
    <circle cx="32" cy="32" r="30" fill="none" stroke={light} strokeWidth="2" />
  </> },
  { name: 'a way to become a member', art: () => <Action fill={red} icon="member" action="edit" size={19} x={70}>Torne-se sócio</Action> },
  { name: 'the newsletter', art: () => <>
    <rect width="208" height="64" rx="10" fill={raised} />
    <Words x={18} y={39} size={18} weight={400} fill={grey}>O seu email</Words>
    <path d="M118 21V43" stroke={blue} strokeWidth="2" />
    <rect x="208" width="64" height="64" rx="10" fill={blue} />
    <Icon name="mail" x={220} y={12} size={40} color={black} />
  </> },
]

export const cprPieces: PieceSet = { font: "Chevin, 'M PLUS Rounded 1c'", pieces: pieces.map(piece => ({ ...piece, box: [0, 0, 272, 64] })) }
