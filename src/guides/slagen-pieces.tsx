import { Touch, Words, type PieceSet } from '../Pieces'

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

/** The shirt of the editor, on 300 by 326. */
function Shirt({ fabric, collar = fabric }: { fabric: string; collar?: string }) {
  const sleeve = <><path d="M70 50Q50 64 45 118L22 258L54 268L82 150Z" fill={fabric} /><path d="M22 258L54 268L49 304L14 294Z" fill={collar} /></>
  return (
    <g stroke={black} strokeWidth="2" strokeLinejoin="round">
      {sleeve}<g transform="translate(300) scale(-1 1)">{sleeve}</g>
      <path d="M110 26L190 26L230 50Q226 104 218 150Q206 210 220 300Q196 322 168 322Q160 316 150 316Q140 316 132 322Q104 322 80 300Q94 210 82 150Q74 104 70 50Z" fill={fabric} />
      <path d="M144 50V316M157 50V317" fill="none" />
      {[78, 122, 166, 210, 254, 296].map(y => <circle key={y} cx="150.5" cy={y} r="2.5" fill={black} stroke="none" />)}
      <path d="M110 26Q118 8 126 2H174Q182 8 190 26L170 52L150 30L130 52Z" fill={collar} />
      <path d="M126 2Q150 16 174 2M126 2L150 30L174 2" fill="none" />
    </g>
  )
}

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

const signs = {
  scissors: 'M5 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0M29 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0M15 16L36 46M33 16L12 46',
  refund: 'M34 13Q30 7 23 7Q13 7 13 15Q13 23 24 24Q36 26 36 34Q36 42 24 42Q14 42 12 35M24 1V47',
  plane: 'M24 2L28 8V18L46 30V35L28 30V39L33 44V47L24 44L15 47V44L20 39V30L2 35V30L20 18V8Z',
}
const Sign = ({ x, y, size, kind }: { x: number; y: number; size: number; kind: keyof typeof signs }) => (
  <>
    <rect x={x} y={y} width={size} height={size} fill="none" stroke={grey} strokeWidth="1.5" />
    <path d={signs[kind]} transform={`translate(${x + size * .2} ${y + size * .2}) scale(${size / 80})`} fill="none" stroke={light} strokeWidth="4" />
  </>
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
      <Stripes id={`${id}shirt`} size={11} line={3.5} color={blue} />
      <Stripes id={`${id}blue`} size={14} line={6} color={blue} turn />
      <Stripes id={`${id}red`} size={10} line={5} color={red} turn />
      <Stripes id={`${id}green`} size={10} line={5} color={green} turn />
      <pattern id={`${id}plaid`} width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
        <rect width="20" height="20" fill={white} />
        <path d="M0 0H6V20H0ZM0 0H20V6H0Z" fill={red} fillOpacity=".75" />
        <path d="M11.600 0H14.400V20H11.600ZM0 11.600H20V14.400H0Z" fill={blue} fillOpacity=".8" />
      </pattern>
    </>
  ),
  pieces: [
    { name: 'a price with its button', focus: [185, 121, 312], art: () => <>
      <Words x={44} y={142} size={62} weight={300}>€120</Words>
      <path d="M190 122L206.800 101H326V143H206.800Z" fill={red} />
      <Words x={264} y={127} size={15} fill={black} anchor="middle">ADD TO CART</Words>
    </> },
    { name: 'the steps of a shirt', focus: [124, 117, 224], art: () => <>
      <Line d="M0 142H30V92H122V142H360" />
      <Words x={76} y={123} fill={green} anchor="middle">FABRIC</Words>
      {(['COLLAR', 'POCKET', 'CUFF'] as const).map((step, index) => <Words key={step} x={164 + index * 82} y={123} fill={grey} anchor="middle">{step}</Words>)}
    </> },
    { name: 'the fabrics', focus: [158, 120, 220], art: id => <>
      {['green', 'blue', 'red', 'plaid'].map((fabric, index) => <rect key={fabric} x={index * 104 - 22} y="84" width="96" height="72" fill={`url(#${id}${fabric})`} />)}
      <rect x="82" y="84" width="96" height="72" fill={black} opacity=".62" />
      <path d="M118 117a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M134 124L143 133" fill="none" stroke={white} strokeWidth="3" />
    </> },
    { name: 'the collars', focus: [180, 124, 220], art: () => <>
      {(['point', 'club', 'spread'] as const).map((kind, index) => <g key={kind} transform={`translate(${20 + index * 110} 84)`}>
        <rect width="100" height="72" fill={raised} stroke={index === 1 ? green : 'none'} strokeWidth="2.5" />
        <g transform="translate(18 14) scale(.64)"><Collar kind={kind} /></g>
      </g>)}
      <Touch x={206} y={160} />
    </> },
    { name: 'a shirt with its fabric', focus: [180, 120, 345], art: id => <g transform="translate(83 14) scale(.65)"><Shirt fabric={`url(#${id}shirt)`} /></g> },
    { name: 'a monogram', focus: [180, 124, 300], art: () => <>
      <Words x={44} y={80} size={13}>TEXT</Words>
      <Words x={44} y={142} size={60} fill={green}>S&amp;Z</Words>
      <path d="M155 98V144" stroke={green} strokeWidth="2" />
      <Line d="M44 158H316" />
      <Words x={316} y={180} size={13} fill={grey} anchor="end">* MAX 8 CHARACTERS</Words>
    </> },
    { name: 'a choice', focus: [134, 119, 220], art: () => <>
      <Check x={44} y={80} label="FOR MYSELF" on color={yellow} />
      <Check x={44} y={138} label="AS A GIFT" color={yellow} />
    </> },
    { name: 'the promises of the shop', focus: [166, 120, 284], art: () => <>
      {([['scissors', 'PERFECT FIT SHIRT'], ['refund', 'RETURN FOR NO REASON'], ['plane', 'FREE SHIPPING']] as const).map(([kind, promise], index) => <g key={kind}>
        <Sign x={40} y={34 + index * 65} size={42} kind={kind} />
        <Words x={100} y={61 + index * 65} size={16}>{promise}</Words>
      </g>)}
    </> },
    { name: 'a card with a diagonal', focus: [144, 120, 256], art: () => <>
      <path d="M24 74H336V166H24Z" fill={raised} />
      <path d="M336 74H270L206 166H336Z" fill={green} />
      <Words x={42} y={106} size={15}>CUSTOMIZE A SHIRT</Words>
      <Words x={42} y={128} size={13} weight={300} fill={light}>Shirts fitting your</Words>
      <Words x={42} y={145} size={13} weight={300} fill={light}>needs and personality.</Words>
    </> },
    { name: 'the colours of the fabrics', focus: [180, 120, 306], art: id => swatches.map(([color, line], index) => <g key={color} transform={`translate(${41 + index * 72} 85)`}>
      <clipPath id={`${id}swatch${index}`}><rect width="62" height="70" /></clipPath>
      <rect width="62" height="70" fill={color} />
      <path clipPath={`url(#${id}swatch${index})`} d="M-10 40L40 -10M-10 64L64 -10M-4 82L88 -10M20 82L88 14M44 82L88 38" stroke={light} strokeWidth={line} />
      {/* The chosen one. */}
      {index === 0 && <rect x="2" y="2" width="58" height="66" fill="none" stroke={light} strokeWidth="4" />}
    </g>) },
    { name: 'an appointment', focus: [150, 105, 256], art: () => <>
      <Sign x={36} y={76} size={58} kind="scissors" />
      <Words x={114} y={94} size={17}>PERFECT FIT SHIRT</Words>
      <Words x={114} y={117} size={15} weight={300} fill={light}>Book your personal</Words>
      <Words x={114} y={137} size={15} weight={300} fill={light}>appointment.</Words>
    </> },
    { name: 'the fields of a booking', focus: [144, 123, 228], art: () => <>
      <Words x={44} y={68} size={13}>FIRST NAME *</Words>
      <Words x={44} y={96} size={19} weight={300} fill={grey}>Your name</Words>
      <Line d="M44 110H316" />
      <Words x={44} y={148} size={13}>CITY *</Words>
      <Line d="M44 166l5 5l5 -5" color={yellow} width={2} />
      <Words x={62} y={177} size={19} fill={yellow}>LISBON</Words>
      <Line d="M44 191H316" color={yellow} width={2} />
    </> },
  ],
}
