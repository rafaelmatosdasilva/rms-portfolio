import { Words, type Piece, type PieceSet } from '../Pieces'
import { icons } from './slagen-icons'

/** The colours of the areas of the shop, shared out over the components, with the two blues of the brand. */
const [white, green, yellow, red, deep, blue] = ['#ffffff', '#04a653', '#f1b219', '#d33c21', '#193f97', '#5295ff']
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
  { name: 'a price with its button', art: () => <>
    <Words x={0} y={51} size={58} weight={300}>€120</Words>
    <path d="M142 32L166 0H272V64H166Z" fill={red} />
    <Words x={214} y={37} size={14} fill={black} anchor="middle">ADD TO CART</Words>
  </> },
  { name: 'the number of shirts', art: () => <>
    <Frame width={64} />
    <path d="M22 32H42" stroke={white} strokeWidth="2.5" />
    <Words x={136} y={48} size={46} weight={300} anchor="middle">2</Words>
    <rect x="208" width="64" height="64" fill={blue} />
    <path d="M230 32H250M240 22V42" stroke={black} strokeWidth="2.5" />
  </> },
  { name: 'the button of a fitting', art: () => <>
    <Frame color={yellow} />
    <rect width="64" height="64" fill={yellow} />
    <Icon name="mannequin" x={12} y={12} size={40} color={black} />
    <Words x={168} y={38} size={17} fill={yellow} anchor="middle">SCHEDULE A FITTING</Words>
  </> },
  { name: 'a monogram', art: () => <>
    <Frame />
    <Words x={16} y={47} size={42} fill={green}>S&amp;Z</Words>
    <path d="M94 15V49" stroke={green} strokeWidth="2" />
    <Words x={256} y={37} size={13} fill={grey} anchor="end">MAX 8</Words>
  </> },
  { name: 'a chosen fabric', art: id => <>
    <rect width="272" height="64" fill={raised} />
    <Fabric id={`${id}chosen`} x={0} color={deep} line={8} />
    <Words x={80} y={28} size={16}>CLASSIC BLUE</Words>
    <Words x={80} y={49} size={16} fill={grey}>RAMSES</Words>
    <path d="M240 30L248 39L260 23" fill="none" stroke={blue} strokeWidth="2.5" />
  </> },
  { name: 'a card with a diagonal', art: () => <>
    <rect width="272" height="64" fill={raised} />
    <path d="M272 0H226L181 64H272Z" fill={green} />
    <Icon name="fabric" x={228} y={15} size={34} color={black} />
    <Words x={16} y={28} size={16}>CUSTOMIZE</Words>
    <Words x={16} y={49} size={16}>A SHIRT</Words>
  </> },
  { name: 'the parts of a shirt', art: () => <>
    <rect width="272" height="64" fill={raised} />
    <rect width="54.4" height="64" fill={blue} />
    {['fabric', 'collar', 'pocket', 'placket', 'cuff'].map((part, index) => <Icon key={part} name={part} x={10.2 + index * 54.4} y={15} size={34} color={index ? light : black} />)}
  </> },
  { name: 'a filter', art: () => <>
    <Words x={0} y={13} size={13} fill={grey}>STYLE</Words>
    <Words x={0} y={49} size={32} weight={300} fill={red}>CLASSIC</Words>
    <path d="M254 32l8 8l8 -8" fill="none" stroke={red} strokeWidth="2.5" />
    <path d="M0 63H272" stroke={red} strokeWidth="2" />
  </> },
  { name: 'a choice', art: () => <>
    <Frame width={142} color={yellow} />
    <rect x="12.75" y="23.75" width="16.5" height="16.5" fill="none" stroke={yellow} strokeWidth="1.5" />
    <rect x="17" y="28" width="8" height="8" fill={yellow} />
    <Words x={39} y={37} fill={yellow}>FOR MYSELF</Words>
    <Frame x={150} width={122} />
    <rect x="162.75" y="23.75" width="16.5" height="16.5" fill="none" stroke={grey} strokeWidth="1.5" />
    <Words x={189} y={37} fill={light}>AS A GIFT</Words>
  </> },
  { name: 'a voucher', art: () => <>
    <Frame color={red} />
    <path d="M64 0V64" stroke={red} strokeWidth="1.5" strokeDasharray="6 5" />
    <Icon name="voucher" x={11} y={11} size={42} color={red} />
    <Words x={80} y={28} size={17}>VOUCHER</Words>
    <Words x={80} y={50} size={16} weight={300} fill={light}>For this Christmas</Words>
  </> },
  { name: 'the steps of a shirt', art: () => <>
    <path d="M.75 64V.75H130V63.25H272" fill="none" stroke={grey} strokeWidth="1.5" />
    <Icon name="fabric" x={12} y={18} size={28} color={blue} />
    <Words x={50} y={38} size={17} fill={blue}>FABRIC</Words>
    <Words x={152} y={38} size={17} fill={grey}>COLLAR</Words>
  </> },
  { name: 'the colours of the fabrics', art: id => <>
    {fabrics.map(([color, line], index) => <Fabric key={color} id={`${id}fabric${index}`} x={index * 69.33} color={color} line={line} />)}
    {/* The chosen one. */}
    <rect x="2" y="2" width="60" height="60" fill="none" stroke={light} strokeWidth="4" />
  </> },
]

export const slagenPieces: PieceSet = { font: 'Zilla Slab', pieces: pieces.map(piece => ({ ...piece, box: [0, 0, 272, 64] })) }
