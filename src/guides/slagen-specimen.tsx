import { name } from '../logos/Slagen'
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

/** A letter of the logo, so large that only its diagonals and stems are left, as on the posters. `at` is the point of the logo in the middle of the square. */
const letter = (starts: string[], [x, y]: [number, number], scale: number) => (
  <path d={name.split(/(?=M)/).filter(contour => starts.some(start => contour.startsWith(start))).join('')} fill="currentColor" fillRule="evenodd" transform={`translate(240 240) scale(${scale}) translate(${-x} ${-y})`} />
)
/** The letter Z next to itself and in rows, from far away. Its bars go on from one to the next. */
const zed = 'M613.7 517.8H757V544.5H613.7ZM613.7 664.2H757V690.6H613.7ZM740.4 517.8H774.7L630 690.6H596ZM613.7 517.8H640V570.4H613.7ZM730.6 637.9H757V690.6H730.6Z'
const rows = (
  <g fill="currentColor" transform="translate(-118 -150) scale(1.72)">{Array.from({ length: 20 }, (_, index) => <path key={index} d={zed} transform={`translate(${index % 5 * 143 - 613.7} ${Math.floor(index / 5) * 199.2 - 517.8})`} />)}</g>
)
export const posters = {
  n: letter(['M1460.5 690'], [1420, 612], 9.5),
  a: letter(['M905.8 483.8', 'M895.5 405'], [908, 394], 3.6),
  z: rows,
  corner: letter(['M1459.9 483.1'], [1372, 360], 5),
}
