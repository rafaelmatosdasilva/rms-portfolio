import { Words, type Piece, type PieceSet } from '../Pieces'
import { icons } from './slagen-icons'

/** The colours of the areas of the shop, shared out over the components, with the two blues of the brand. */
const [green, yellow, red, deep, blue] = ['#04a653', '#f1b219', '#d33c21', '#193f97', '#5295ff']
const [grey, light, raised, black] = ['#969da3', '#cccfd1', '#131820', '#090c10']

/** Every line is as thick, of icons of any size and of outlines. */
const thick = 1.8
/** An icon of the brand. */
const Icon = ({ name, x, y, size, color = light }: { name: string; x: number; y: number; size: number; color?: string }) => (
  <path d={icons.find(icon => icon.name === name)?.path} transform={`translate(${x} ${y}) scale(${size / 48})`} fill="none" stroke={color} strokeWidth={thick * 48 / size} />
)
const Frame = ({ x = 0, width = 272, color = grey }: { x?: number; width?: number; color?: string }) => (
  <rect x={x + thick / 2} y={thick / 2} width={width - thick} height={64 - thick} fill="none" stroke={color} strokeWidth={thick} />
)
/** A field of the shop has only a line below it. */
const Field = () => <path d={`M0 ${64 - thick / 2}H272`} stroke={grey} strokeWidth={thick} />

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
    <path d="M64 0V64" stroke={red} strokeWidth={thick} strokeDasharray="6 5" />
    <Icon name="voucher" x={15} y={15} size={34} color={red} />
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
    <Icon name="fabric" x={223} y={15} size={34} color={black} />
    <Words x={20} y={28}>CUSTOMIZE</Words>
    <Words x={20} y={49}>A SHIRT</Words>
  </> },
  { name: 'a price with its button', art: () => <>
    <Words x={0} y={46} size="large">€120</Words>
    <path d="M110 32L134 0H272V64H134Z" fill={red} />
    <Words x={200} y={38} fill={black} anchor="middle">ADD TO CART</Words>
  </> },
  { name: 'a filter', art: () => <>
    <Field />
    <Words x={0} y={11} size="small" fill={grey}>STYLE</Words>
    <Words x={0} y={49} size="large" fill={red}>CLASSIC</Words>
    <path d="M254 32L263 41L272 32" fill="none" stroke={red} strokeWidth={thick} />
  </> },
  { name: 'a choice', art: () => [{ label: 'FOR MYSELF', x: 0 }, { label: 'AS A GIFT', x: 156 }].map(({ label, x }, index) => <g key={label} transform={`translate(${x} 0)`}>
    <rect x={thick / 2} y={20 + thick / 2} width={24 - thick} height={24 - thick} fill="none" stroke={index ? grey : yellow} strokeWidth={thick} />
    {!index && <rect x="7" y="27" width="10" height="10" fill={yellow} />}
    <Words x={36} y={38} fill={index ? grey : light}>{label}</Words>
  </g>) },
  { name: 'the number of shirts', art: () => <>
    <Frame width={64} color={blue} />
    <path d="M22 32H42" stroke={blue} strokeWidth={thick} />
    <Words x={136} y={46} size="large" anchor="middle">2</Words>
    <Frame x={208} width={64} color={blue} />
    <path d="M230 32H250M240 22V42" stroke={blue} strokeWidth={thick} />
  </> },
  { name: 'the steps of a shirt', art: () => <>
    <rect width="272" height="64" fill={raised} />
    <rect width="136" height="64" fill={blue} />
    <Icon name="fabric" x={15} y={15} size={34} color={black} />
    <Words x={58} y={38} fill={black}>FABRIC</Words>
    <Icon name="collar" x={151} y={15} size={34} color={grey} />
    <Words x={192} y={38} fill={grey}>COLLAR</Words>
  </> },
  { name: 'a chosen fabric', art: id => <>
    <rect width="272" height="64" fill={raised} />
    <Fabric id={`${id}chosen`} x={0} color={deep} line={8} />
    <Words x={80} y={28}>CLASSIC BLUE</Words>
    <Words x={80} y={49} size="small" fill={grey}>RAMSES</Words>
    <path d="M230 31L238 40L250 24" fill="none" stroke={blue} strokeWidth={thick} />
  </> },
  { name: 'the parts of a shirt', art: () => <>
    <rect width="272" height="64" fill={raised} />
    <rect width="54.4" height="64" fill={blue} />
    {['fabric', 'collar', 'pocket', 'placket', 'cuff'].map((part, index) => <Icon key={part} name={part} x={10.2 + index * 54.4} y={15} size={34} color={index ? grey : black} />)}
  </> },
  { name: 'the button of a fitting', art: () => <>
    <rect width="272" height="64" fill={yellow} />
    <Icon name="mannequin" x={15} y={15} size={34} color={black} />
    <Words x={162} y={38} fill={black} anchor="middle">SCHEDULE A FITTING</Words>
  </> },
  { name: 'a monogram', art: () => <>
    <Field />
    <Words x={0} y={11} size="small" fill={grey}>TEXT</Words>
    <Words x={0} y={49} size="large" fill={green}>S&amp;Z</Words>
    <path d="M80 20V52" stroke={green} strokeWidth={thick} />
    <Words x={272} y={49} size="small" fill={grey} anchor="end">MAX 8</Words>
  </> },
]

export const slagenPieces: PieceSet = { font: 'Zilla Slab', ink: light, weights: [500, 300], pieces: pieces.map(piece => ({ ...piece, box: [0, 0, 272, 64] })) }
