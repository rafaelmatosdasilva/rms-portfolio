import { Words, type Piece, type PieceSet } from '../Pieces'
import { icons } from './slagen-icons'

/** The colours of the areas of the shop, shared out over the components, with the two blues of the brand. */
const [green, yellow, red, deep, blue] = ['#04a653', '#f1b219', '#d33c21', '#193f97', '#5295ff']
const [grey, light, raised, black] = ['#969da3', '#cccfd1', '#131820', '#090c10']

/** An icon of the brand, in the same lines as above. */
const Icon = ({ name, x, y, size, color = light }: { name: string; x: number; y: number; size: number; color?: string }) => (
  <path d={icons.find(icon => icon.name === name)?.path} transform={`translate(${x} ${y}) scale(${size / 48})`} fill="none" stroke={color} strokeWidth="2.4" />
)
const Frame = ({ x = 0, width = 272, color = grey }: { x?: number; width?: number; color?: string }) => (
  <rect x={x + .75} y=".75" width={width - 1.5} height="62.5" fill="none" stroke={color} strokeWidth="1.5" />
)

/** A square of fabric, with the width of its stripes. */
const Fabric = ({ id, x, color, line }: { id: string; x: number; color: string; line: number }) => (
  <g transform={`translate(${x})`}>
    <clipPath id={id}><rect width="64" height="64" /></clipPath>
    <rect width="64" height="64" fill={color} />
    <path clipPath={`url(#${id})`} d="M-10 34L34 -10M-10 58L58 -10M-8 80L80 -8M16 80L80 16M40 80L80 40" stroke={light} strokeWidth={line} />
  </g>
)
const fabrics: [string, number][] = [[deep, 8], [green, 2.5], [red, 8], [yellow, 2.5]]

/** They all are as wide and as high. */
const pieces: Omit<Piece, 'box'>[] = [
  { name: 'a voucher', art: () => <>
    <rect width="272" height="64" fill={raised} />
    <path d="M64 0V64" stroke={red} strokeWidth="1.5" strokeDasharray="6 5" />
    <Icon name="voucher" x={11} y={11} size={42} color={red} />
    <Words x={80} y={28}>VOUCHER</Words>
    <Words x={80} y={49} size="small" fill={grey}>FOR THIS CHRISTMAS</Words>
  </> },
  { name: 'the colours of the fabrics', art: id => <>
    {fabrics.map(([color, line], index) => <Fabric key={color} id={`${id}fabric${index}`} x={index * 69.33} color={color} line={line} />)}
    {/* The chosen one. */}
    <rect x="2" y="2" width="60" height="60" fill="none" stroke={light} strokeWidth="4" />
  </> },
  { name: 'a card with a diagonal', art: () => <>
    <rect width="272" height="64" fill={raised} />
    <path d="M272 0H226L181 64H272Z" fill={green} />
    <Icon name="fabric" x={228} y={15} size={34} color={black} />
    <Words x={16} y={28}>CUSTOMIZE</Words>
    <Words x={16} y={49}>A SHIRT</Words>
  </> },
  { name: 'a price with its button', art: () => <>
    <Words x={0} y={46} size="large">€120</Words>
    <path d="M110 32L134 0H272V64H134Z" fill={red} />
    <Words x={200} y={38} fill={black} anchor="middle">ADD TO CART</Words>
  </> },
  { name: 'a choice', art: () => <>
    <rect width="272" height="64" fill={raised} />
    <rect width="136" height="64" fill={yellow} />
    <Words x={68} y={38} fill={black} anchor="middle">FOR MYSELF</Words>
    <Words x={204} y={38} fill={grey} anchor="middle">AS A GIFT</Words>
  </> },
  { name: 'a filter', art: () => <>
    <Frame />
    <Words x={16} y={26} size="small" fill={grey}>STYLE</Words>
    <Words x={16} y={48}>CLASSIC</Words>
    <path d="M238 28L247 37L256 28" fill="none" stroke={red} strokeWidth="2.5" />
  </> },
  { name: 'a monogram', art: () => <>
    <Frame />
    <Words x={16} y={46} size="large" fill={green}>S&amp;Z</Words>
    <path d="M94 15V49" stroke={green} strokeWidth="2" />
    <Words x={256} y={37} size="small" fill={grey} anchor="end">MAX 8</Words>
  </> },
  { name: 'the steps of a shirt', art: () => <>
    <rect width="272" height="64" fill={raised} />
    <rect width="136" height="64" fill={blue} />
    <Icon name="fabric" x={20} y={18} size={28} color={black} />
    <Words x={58} y={38} fill={black}>FABRIC</Words>
    <Icon name="collar" x={154} y={18} size={28} color={grey} />
    <Words x={192} y={38} fill={grey}>COLLAR</Words>
  </> },
  { name: 'a chosen fabric', art: id => <>
    <rect width="272" height="64" fill={raised} />
    <Fabric id={`${id}chosen`} x={0} color={deep} line={8} />
    <Words x={80} y={28}>CLASSIC BLUE</Words>
    <Words x={80} y={49} size="small" fill={grey}>RAMSES</Words>
    <path d="M240 30L248 39L260 23" fill="none" stroke={blue} strokeWidth="2.5" />
  </> },
  { name: 'the parts of a shirt', art: () => <>
    <rect width="272" height="64" fill={raised} />
    <rect width="54.4" height="64" fill={blue} />
    {['fabric', 'collar', 'pocket', 'placket', 'cuff'].map((part, index) => <Icon key={part} name={part} x={10.2 + index * 54.4} y={15} size={34} color={index ? grey : black} />)}
  </> },
  { name: 'the button of a fitting', art: () => <>
    <rect width="272" height="64" fill={yellow} />
    <Icon name="mannequin" x={14} y={12} size={40} color={black} />
    <Words x={162} y={38} fill={black} anchor="middle">SCHEDULE A FITTING</Words>
  </> },
  { name: 'the number of shirts', art: () => <>
    <Frame width={64} color={blue} />
    <path d="M22 32H42" stroke={blue} strokeWidth="2.5" />
    <Words x={136} y={46} size="large" anchor="middle">2</Words>
    <Frame x={208} width={64} color={blue} />
    <path d="M230 32H250M240 22V42" stroke={blue} strokeWidth="2.5" />
  </> },
]

export const slagenPieces: PieceSet = { font: 'Zilla Slab', ink: light, weights: [500, 300], pieces: pieces.map(piece => ({ ...piece, box: [0, 0, 272, 64] })) }
