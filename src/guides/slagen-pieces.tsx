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

/** An icon of the brand, in the same lines as above. */
const Icon = ({ name, x, y, size, color = light }: { name: string; x: number; y: number; size: number; color?: string }) => (
  <path d={icons.find(icon => icon.name === name)?.path} transform={`translate(${x} ${y}) scale(${size / 48})`} fill="none" stroke={color} strokeWidth="2.4" />
)

/** The colours to choose from, with the width of their stripes. */
const swatches: [string, number][] = [[blue, 8], [green, 2.5], [red, 8], [yellow, 2.5]]

export const pieces: PieceSet = {
  font: 'Zilla Slab',
  pieces: [
    { name: 'a price with its button', box: [44, 99, 282, 46], art: () => <>
      <Words x={44} y={142} size={62} weight={300}>€120</Words>
      <path d="M190 122L206.8 101H326V143H206.8Z" fill={red} />
      <Words x={264} y={127} size={15} fill={black} anchor="middle">ADD TO CART</Words>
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
    { name: 'a field of a booking', box: [44, 76, 272, 69], art: () => <>
      <Words x={44} y={86} size={13}>CITY *</Words>
      <Words x={44} y={126} size={30} weight={300} fill={yellow}>LISBON</Words>
      <Line d="M296 110l8 8l8 -8" color={yellow} width={2.5} />
      <Line d="M44 144H316" color={yellow} width={2} />
    </> },
    { name: 'the parts of a shirt', box: [0, 0, 272, 56], art: () => <>
      <rect width="272" height="56" fill={raised} />
      <rect width="54.4" height="56" fill={green} />
      {['fabric', 'collar', 'pocket', 'placket', 'cuff'].map((part, index) => <Icon key={part} name={part} x={10.2 + index * 54.4} y={11} size={34} color={index ? light : black} />)}
    </> },
    { name: 'the days of a booking', box: [0, 0, 272, 72], art: () => <>
      {[['MON', '12'], ['TUE', '13'], ['WED', '14'], ['THU', '15'], ['FRI', '16']].map(([day, date], index) => <g key={day} transform={`translate(${index * 55.5})`}>
        <rect width="50" height="72" fill={index === 2 ? yellow : 'none'} stroke={index === 2 ? 'none' : grey} strokeWidth="1.5" />
        <Words x={25} y={24} size={12} fill={index === 2 ? black : grey} anchor="middle">{day}</Words>
        <Words x={25} y={56} size={26} weight={index === 2 ? 500 : 300} fill={index === 2 ? black : white} anchor="middle">{date}</Words>
      </g>)}
    </> },
    { name: 'a voucher', box: [44, 80, 272, 80], art: () => <>
      <rect x="44" y="80" width="272" height="80" fill="none" stroke={yellow} strokeWidth="1.5" />
      <path d="M116 80V160" stroke={yellow} strokeWidth="1.5" strokeDasharray="6 5" />
      <Icon name="voucher" x={58} y={98} size={44} color={yellow} />
      <Words x={134} y={116} size={18}>VOUCHER</Words>
      <Words x={134} y={142} size={16} weight={300} fill={light}>For this Christmas</Words>
    </> },
    { name: 'a card with an icon', box: [44, 76, 272, 88], art: () => <>
      <path d="M44 76H316V164H44Z" fill={raised} />
      <path d="M316 76H258L200 164H316Z" fill={green} />
      <Icon name="fabric" x={260} y={102} size={38} color={black} />
      <Words x={60} y={114} size={17}>CUSTOMIZE</Words>
      <Words x={60} y={136} size={17}>A SHIRT</Words>
    </> },
    { name: 'the button of a fitting', box: [44, 92, 272, 56], art: () => <>
      <rect x="44" y="92" width="56" height="56" fill={yellow} />
      <rect x="100" y="92" width="216" height="56" fill="none" stroke={yellow} strokeWidth="1.5" />
      <Icon name="booking" x={54} y={102} size={36} color={black} />
      <Words x={208} y={126} size={17} fill={yellow} anchor="middle">SCHEDULE A FITTING</Words>
    </> },
    { name: 'the steps of a shirt', box: [44, 92, 272, 56], art: () => <>
      <Line d="M44 148V92H168V148H316" />
      <Icon name="fabric" x={58} y={106} size={26} color={green} />
      <Words x={92} y={126} size={17} fill={green}>FABRIC</Words>
      <Words x={188} y={126} size={17} fill={grey}>COLLAR</Words>
    </> },
  ],
}
