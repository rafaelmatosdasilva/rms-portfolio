import type { Drawn, Dress } from '../SpecimenCard'
import { blend, between, pixel, presence } from '../drawing'

/** The saved designs of a customer, with their own collars, cuffs and pockets. */
const white = '#ffffff'
const designs = [
  { name: 'FROGMISH', price: 90, color: '#04a653', collar: '#04a653', pocket: 0 },
  { name: 'DIVINE SKY', price: 100, color: '#5295ff', collar: white, pocket: 0 },
  { name: 'LIQUID CARAMEL', price: 110, color: '#f1b219', collar: white, pocket: 1 },
  { name: 'THIS IS WAR!', price: 120, color: '#d33c21', collar: '#d33c21', pocket: 1 },
]
const mirror = 'translate(300) scale(-1 1)'

function Design({ at, main, ground, ink, display, heading, body }: { at: number } & Dress) {
  const fabric = blend(designs.map(({ color }) => color), at)
  const collar = blend(designs.map(design => design.collar), at)
  const sleeve = <><path d="M70 50Q50 64 45 118L22 258L54 268L82 150Z" fill={fabric} /><path d="M22 258L54 268L49 304L14 294Z" fill={collar} /><circle cx="43" cy="285" r="2.500" fill={ground} /></>
  return (
    <>
      {designs.map(({ name }, index) => <text key={name} x="44" y="80" fill={ink} fontSize={heading.size * pixel} fontWeight={heading.weight} opacity={presence(index, at)}>{name}</text>)}
      <path d="M487 50H513V76H487ZM494 57L506 69M506 57L494 69" fill="none" stroke={ink} strokeOpacity=".6" strokeWidth="2" />
      <g transform="translate(128 112)" stroke={ground} strokeWidth="2" strokeLinejoin="round">
        {sleeve}<g transform={mirror}>{sleeve}</g>
        <path d="M110 26L190 26L230 50Q226 104 218 150Q206 210 220 300Q196 322 168 322Q160 316 150 316Q140 316 132 322Q104 322 80 300Q94 210 82 150Q74 104 70 50Z" fill={fabric} />
        <path d="M144 50V316M157 50V317" fill="none" />
        {[78, 122, 166, 210, 254, 296].map(y => <circle key={y} cx="150.500" cy={y} r="2.500" fill={ground} />)}
        <path d="M174 92H206V122L190 133L174 122Z" fill="none" opacity={between(designs.map(({ pocket }) => pocket), at)} />
        <path d="M110 26Q118 8 126 2H174Q182 8 190 26L170 52L150 30L130 52Z" fill={collar} />
        <path d="M126 2Q150 16 174 2M126 2L150 30L174 2" fill="none" />
      </g>
      <text x="42" y="512" fill={ink} fontSize={display.size * pixel} fontWeight={display.weight}>€{Math.round(between(designs.map(({ price }) => price), at))}</text>
      <path d="M262 482L286 456H513V508H286Z" fill={main} />
      <text x="398" y="490" textAnchor="middle" fill={ground} fontSize={body.size * pixel} fontWeight="500">ADD TO CART</text>
    </>
  )
}

export const specimen: Drawn = {
  names: ['Frogmish', 'Divine Sky', 'Liquid Caramel', 'This is war!'],
  Drawing: Design,
  callouts: [
    { token: 'heading', side: 'left', y: 68, into: 32 },
    { token: 'display', side: 'left', y: 486, into: 30, narrow: 'bottom' },
    { token: 'surface', side: 'right', y: 260 },
    { token: 'main', side: 'right', y: 482, into: 44, narrow: 'top' },
    { token: 'ground', side: 'left', y: 540 },
  ],
}

/** Threads across a fabric, each with its place, its width and its colour. */
const stripes = (every: number, threads: [number, number, string, number?][], angle = 0) => (
  <g transform={`rotate(${angle} 240 280)`}>{threads.map(([x, width, color, opacity = 1]) => <path key={`${x} ${color}`} d={Array.from({ length: Math.ceil(900 / every) }, (_, index) => `M${index * every + x - 200} -300V900`).join('')} stroke={color} strokeWidth={width} strokeOpacity={opacity} />)}</g>
)
/** Four shirts of the shop: the wide blue stripes, the thin summer ones, a check and a twill. */
export const fabrics = {
  candy: stripes(64, [[16, 32, '#193f97']]),
  summer: stripes(72, [[12, 14, '#193f97', .85], [34, 4, '#5295ff'], [46, 4, '#f1b219'], [58, 6, '#193f97', .5]], 35),
  check: <>{[0, 90].map(angle => <g key={angle}>{stripes(96, [[20, 40, '#d33c21', .55], [58, 4, '#193f97', .8]], angle)}</g>)}</>,
  twill: stripes(14, [[4, 5, '#cccfd1', .5]], 45),
}
