import { Words, type PieceSet } from '../Pieces'
import { icons } from './slagen-icons'

/** The colours of the areas of the shop: green to design a shirt, yellow to book the tailor and red for the catalogue. */
const [white, green, yellow, red, blue] = ['#ffffff', '#04a653', '#f1b219', '#d33c21', '#193f97']
const [grey, light, raised, black] = ['#969da3', '#cccfd1', '#131820', '#090c10']

const Line = ({ d, color = grey, width = 1.5 }: { d: string; color?: string; width?: number }) => <path d={d} fill="none" stroke={color} strokeWidth={width} />

/** A square box with its label. */
const Check = ({ x, y, label, on, color }: { x: number; y: number; label: string; on?: boolean; color: string }) => (
  <>
    <rect x={x} y={y} width="18" height="18" fill="none" stroke={on ? color : grey} strokeWidth="1.5" />
    {on && <rect x={x + 5} y={y + 5} width="8" height="8" fill={color} />}
    <Words x={x + 28} y={y + 15} size={18} fill={on ? color : light}>{label}</Words>
  </>
)

const collars = {
  point: 'M50 10Q34 0 24 6L8 52L36 38L50 18L64 38L92 52L76 6Q66 0 50 10Z',
  club: 'M50 10Q34 0 24 6L12 30Q8 48 24 46Q36 44 50 18Q64 44 76 46Q92 48 88 30L76 6Q66 0 50 10Z',
  spread: 'M50 10Q34 0 24 6L0 38L32 38L50 18L68 38L100 38L76 6Q66 0 50 10Z',
}
const Collar = ({ kind }: { kind: keyof typeof collars }) => (
  <g stroke={black} strokeWidth="2" strokeLinejoin="round" fill={white}>
    <path d="M-14 62Q0 34 22 28L50 34L78 28Q100 34 114 62Z" />
    <path d="M50 34V62" />
    <path d={collars[kind]} />
    <circle cx="50" cy="26" r="2.4" fill={black} stroke="none" />
  </g>
)

/** An icon of the brand, in the same lines as above. */
const Icon = ({ name, x, y, size, color = light }: { name: string; x: number; y: number; size: number; color?: string }) => (
  <path d={icons.find(icon => icon.name === name)?.path} transform={`translate(${x} ${y}) scale(${size / 48})`} fill="none" stroke={color} strokeWidth="2.4" />
)

const Stripes = ({ id, size, line, color, turn }: { id: string; size: number; line: number; color: string; turn?: boolean }) => (
  <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse" patternTransform={turn ? 'rotate(55)' : undefined}>
    <rect width={size} height={size} fill={white} /><rect width={line} height={size} fill={color} />
  </pattern>
)

/** The colours to choose from, with the width of their stripes. */
const swatches: [string, number][] = [[blue, 8], [green, 2.5], [red, 8], [yellow, 2.5]]

export const pieces: PieceSet = {
  font: 'Zilla Slab',
  fills: id => (
    <>
      <Stripes id={`${id}blue`} size={14} line={6} color={blue} turn />
      <Stripes id={`${id}red`} size={10} line={5} color={red} turn />
      <Stripes id={`${id}green`} size={10} line={5} color={green} turn />
    </>
  ),
  pieces: [
    { name: 'a price with its button', box: [44, 99, 282, 46], art: () => <>
      <Words x={44} y={142} size={62} weight={300}>€120</Words>
      <path d="M190 122L206.8 101H326V143H206.8Z" fill={red} />
      <Words x={264} y={127} size={15} fill={black} anchor="middle">ADD TO CART</Words>
    </> },
    { name: 'the steps of a shirt', box: [0, 92, 290, 50], art: () => <>
      <Line d="M0 142H20V92H112V142H290" />
      <Words x={66} y={123} fill={green} anchor="middle">FABRIC</Words>
      {['COLLAR', 'POCKET'].map((step, index) => <Words key={step} x={158 + index * 88} y={123} fill={grey} anchor="middle">{step}</Words>)}
    </> },
    { name: 'the fabrics', box: [0, 0, 304, 72], art: id => <>
      {['green', 'blue', 'red'].map((fabric, index) => <rect key={fabric} x={index * 104} width="96" height="72" fill={`url(#${id}${fabric})`} />)}
      <rect x="104" width="96" height="72" fill={black} opacity=".62" />
      <path d="M140 33a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M156 40L165 49" fill="none" stroke={white} strokeWidth="3" />
    </> },
    { name: 'the collars', box: [0, 0, 320, 72], art: () => (['point', 'club', 'spread'] as const).map((kind, index) => <g key={kind} transform={`translate(${index * 110})`}>
      <rect width="100" height="72" fill={raised} stroke={index === 1 ? green : 'none'} strokeWidth="2.5" />
      <g transform="translate(18 14) scale(.64)"><Collar kind={kind} /></g>
    </g>) },
    { name: 'the parts of a shirt', box: [0, 0, 272, 56], art: () => <>
      <rect width="272" height="56" fill={raised} />
      <rect width="54.4" height="56" fill={green} />
      {['fabric', 'collar', 'pocket', 'placket', 'cuff'].map((part, index) => <Icon key={part} name={part} x={10.2 + index * 54.4} y={11} size={34} color={index ? light : black} />)}
    </> },
    { name: 'a monogram', box: [44, 70, 272, 112], art: () => <>
      <Words x={44} y={80} size={13}>TEXT</Words>
      <Words x={44} y={142} size={60} fill={green}>S&amp;Z</Words>
      <path d="M155 98V144" stroke={green} strokeWidth="2" />
      <Line d="M44 158H316" />
      <Words x={316} y={180} size={13} fill={grey} anchor="end">* MAX 8 CHARACTERS</Words>
    </> },
    { name: 'a choice', box: [0, 0, 272, 79], art: () => <>
      <Check x={0} y={2} label="FOR MYSELF" on color={yellow} />
      <Line d="M0 34H272" />
      <Check x={0} y={46} label="AS A GIFT" color={yellow} />
      <Line d="M0 78H272" />
    </> },
    { name: 'a measurement on the tape', box: [44, 82, 272, 78], art: () => <>
      <Words x={44} y={106} size={16}>CHEST</Words>
      <Words x={316} y={106} size={34} weight={300} fill={yellow} anchor="end">103</Words>
      <rect x="44" y="122" width="272" height="38" fill={yellow} />
      <path d={Array.from({ length: 17 }, (_, index) => `M${52 + index * 16} 122v${index % 4 ? 11 : 20}`).join('')} stroke={black} strokeWidth="1.6" />
      <path d="M180 122l-8 -10h16Z" fill={white} />
    </> },
    { name: 'a card with a diagonal', box: [24, 74, 312, 92], art: () => <>
      <path d="M24 74H336V166H24Z" fill={raised} />
      <path d="M336 74H270L206 166H336Z" fill={green} />
      <Words x={42} y={106} size={15}>CUSTOMIZE A SHIRT</Words>
      <Words x={42} y={128} size={13} weight={300} fill={light}>Shirts fitting your</Words>
      <Words x={42} y={145} size={13} weight={300} fill={light}>needs and personality.</Words>
    </> },
    { name: 'the colours of the fabrics', box: [41, 85, 278, 70], art: id => swatches.map(([color, line], index) => <g key={color} transform={`translate(${41 + index * 72} 85)`}>
      <clipPath id={`${id}swatch${index}`}><rect width="62" height="70" /></clipPath>
      <rect width="62" height="70" fill={color} />
      <path clipPath={`url(#${id}swatch${index})`} d="M-10 40L40 -10M-10 64L64 -10M-4 82L88 -10M20 82L88 14M44 82L88 38" stroke={light} strokeWidth={line} />
      {/* The chosen one. */}
      {index === 0 && <rect x="2" y="2" width="58" height="66" fill="none" stroke={light} strokeWidth="4" />}
    </g>) },
    { name: 'an appointment', box: [44, 86, 272, 68], art: () => <>
      <rect x="44" y="86" width="68" height="68" fill="none" stroke={grey} strokeWidth="1.5" />
      <Icon name="fitting" x={56} y={98} size={44} />
      <Words x={130} y={114} size={19}>PERFECT FIT SHIRT</Words>
      <Words x={130} y={140} size={16} weight={300} fill={light}>Book your appointment.</Words>
    </> },
    { name: 'a field of a booking', box: [44, 76, 272, 69], art: () => <>
      <Words x={44} y={86} size={13}>CITY *</Words>
      <Words x={44} y={126} size={30} weight={300} fill={yellow}>LISBON</Words>
      <Line d="M296 110l8 8l8 -8" color={yellow} width={2.5} />
      <Line d="M44 144H316" color={yellow} width={2} />
    </> },
  ],
}
