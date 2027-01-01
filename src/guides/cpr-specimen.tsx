import type { ReactNode } from 'react'
import type { Drawn, Dress } from '../SpecimenCard'
import { DrawnText } from '../Lettering'
import { between, blend, pixel, presence } from '../drawing'

const heart = 'M960 442.3L908.9 390.5A153.2 153.2 0 1 0 692.4 607L931.1 845.8A40.8 40.8 0 0 0 988.9 845.8L1227.6 607A153.2 153.2 0 1 0 1011.1 390.5Z'
const lungs = 'M960 220.7V442.3M960 442.3L800.7 602.4M960 442.3L1119.3 602.4M781.2 509.6H893.2V622M1138.8 509.6H1026.8V622'

/** The t-shirts of the shop. The symbol has other colours on each, as on the photos of them. */
const red = '#ff4747', blue = '#00a0ff', light = '#f7f7f7'
const shirts = [
  { name: 'BRANCA', color: light, heart: red, lungs: blue },
  { name: 'VERMELHA', color: red, heart: light, lungs: '#ffb5b5' },
  { name: 'AZUL', color: blue, heart: '#99d9ff', lungs: light },
  { name: 'PRETA', color: '#0a0000', heart: red, lungs: blue },
]

function Shirt({ at, main, ground, ink, display, heading, body, icons, font }: { at: number } & Dress) {
  const color = (part: 'color' | 'heart' | 'lungs') => blend(shirts.map(shirt => shirt[part]), at)
  const small = { family: font, size: body.size * pixel, weight: body.weight }
  return (
    <>
      {shirts.map(({ name }, index) => <DrawnText key={name} x={44} y={80} fill={main} family={font} size={heading.size * pixel} weight={heading.weight} opacity={presence(index, at)}>{`T-SHIRT ${name}`}</DrawnText>)}
      <g transform="translate(42 124) scale(.84)">
        <path d="M105 16Q150 42 195 16L246 36Q262 44 268 60L296 116L244 142L230 116L232 306Q150 322 68 306L70 116L56 142L4 116L32 60Q38 44 54 36Z" fill={color('color')} stroke={ink} strokeOpacity=".28" strokeWidth="2" strokeLinejoin="round" />
        <path d="M105 16Q150 42 195 16M98 20Q150 56 202 20" fill="none" stroke={ground} strokeOpacity=".3" strokeWidth="2.500" />
        <g transform="translate(150 150) scale(.17) translate(-960 -540)" fill="none" strokeWidth="40" strokeLinecap="round" strokeLinejoin="round">
          <path d={heart} stroke={color('heart')} /><path d={lungs} stroke={color('lungs')} />
        </g>
      </g>
      <DrawnText x={345} y={160} fill={main} {...small}>COR</DrawnText>
      {shirts.map(({ name, color: fill }, index) => <circle key={name} cx={360 + index * 46} cy="194" r="15" fill={fill} stroke={ink} strokeOpacity={index === 3 ? .4 : 0} strokeWidth="1.500" />)}
      <circle cx={360 + at * 46} cy="194" r="21" fill="none" stroke={ink} strokeWidth="2.500" />
      <DrawnText x={345} y={268} fill={main} {...small}>TAMANHO</DrawnText>
      {['S', 'M', 'L', 'XL'].map((size, index) => (
        <g key={size}>
          <circle cx={360 + index * 46} cy="304" r="19" fill={ground} stroke={ink} strokeWidth="2.500" strokeOpacity={index === 1 ? 1 : 0} />
          <DrawnText x={360 + index * 46} y={311} anchor="middle" fill={ink} {...small} size={body.size * pixel * .85}>{size}</DrawnText>
        </g>
      ))}
      <DrawnText x={42} y={514} fill={main} family={font} size={display.size * pixel} weight={display.weight}>€12</DrawnText>
      <path d="M345 485L371 455H505Q513 455 513 463V507Q513 515 505 515H371Z" fill={main} />
      <path d={icons.cart} transform="translate(426 467) scale(.78)" fill="none" stroke={ground} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <g stroke={ink} strokeWidth="2.500" strokeLinecap="round"><path d="M499 62L515 78M515 62L499 78" opacity=".7" /></g>
      <g fill={ink}>{shirts.map(({ name }, index) => <circle key={name} cx={135 + index * 22} cy="416" r="3.500" opacity={between(shirts.map((_, other) => other === index ? 0 : .4), at)} />)}</g>
      <circle cx={135 + at * 22} cy="416" r="6" fill="none" stroke={main} strokeWidth="2.500" />
    </>
  )
}

export const specimen: Drawn = {
  names: ['Branca', 'Vermelha', 'Azul', 'Preta'],
  Drawing: Shirt,
  card: '#1d1616',
  callouts: [
    { token: 'heading', side: 'left', y: 68, into: 32 },
    { token: 'surface', side: 'left', y: 236, into: 156, only: [0, 3] },
    { token: 'display', side: 'left', y: 485, into: 30, narrow: 'bottom' },
    { token: 'body', side: 'right', y: 260, into: 92 },
    { token: 'ground', side: 'right', y: 306, into: 36 },
    { token: 'main', side: 'right', y: 485, into: 44, narrow: 'top' },
  ],
}

/** The symbol over and over, as on the cards. Two hearts share the line between their lungs, and the sides of all of them are on the same diagonals. */
const reach = 653.9
const top = 'M1227.6 607A153.2 153.2 0 1 0 1011.1 390.5L960 442.3L908.9 390.5A153.2 153.2 0 1 0 692.4 607'
const around = Array.from({ length: 81 }, (_, index) => [index % 9 - 4, Math.floor(index / 9) - 4]).filter(([x, y]) => (x + y) % 2 === 0)
const both = (draw: (turn: number) => ReactNode) => around.flatMap(([x, y]) => [0, 180].map(turn => <g key={`${x} ${y} ${turn}`} transform={`translate(${x * reach} ${y * reach}) rotate(${turn}) translate(-960 -220.7)`}>{draw(turn)}</g>))
/** `at` is the point of the pattern in the middle of the square, from between two hearts. The lungs can have a colour of their own. */
export const hearts = ({ scale, turn = 0, at: [x, y] = [0, 0], opacity, accent }: { scale: number; turn?: number; at?: [number, number]; opacity?: number; accent?: string }) => (
  <g fill="none" stroke="currentColor" strokeWidth="34" strokeLinecap="round" strokeLinejoin="round" opacity={opacity} transform={`translate(240 240) rotate(${turn}) scale(${scale}) translate(${-x} ${-y})`}>
    {both(() => <path d={`${top}M${960 - reach} 220.7L960 ${220.7 + reach}L${960 + reach} 220.7`} />)}
    <g stroke={accent}>{both(() => <path d={lungs} />)}</g>
  </g>
)
