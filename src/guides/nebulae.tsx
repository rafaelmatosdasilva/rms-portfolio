import { address, badge, cards, command, envelope, nav, nodes, notebook, pencils, row, sheet, tones } from '../matrix-parts'
import { Pattern } from '../BusinessKit'
import { pattern, specimen } from './nebulae-specimen'
import type { Mosaic } from '../TypeMosaic'
import type { Kit } from '../ComponentKit'
import type { Guide } from '../StyleGuide'

/** The colours in Mode Dark, as on the rest of the site. Only the colours at the top show Mode Light too. */
const magenta = '#f02da1'
const raised = '#131320'
const black = '#0a0b10'
const light = '#ffffff'
const night = '#000023'

const font = 'Space Mono'

const symbol = 'M37.7 35.1L34.9 35.1Q33.3 35.1 33.3 33.5L33.3 28.1Q33.3 25.1 29.9 24.0M37.7 12.9L34.9 12.9Q33.3 12.9 33.3 14.5L33.3 19.9Q33.3 22.9 29.9 24.0M7.5 30.3L9.0 27.9Q9.7 26.5 11.1 27.3L15.8 30.0Q18.4 31.5 21.1 29.1M26.8 41.4L28.2 39.0Q29.0 37.6 27.6 36.8L22.9 34.1Q20.3 32.6 21.1 29.1M26.8 6.6L28.2 9.0Q29.0 10.4 27.6 11.2L22.9 13.9Q20.3 15.4 21.1 18.9M7.5 17.7L9.0 20.1Q9.7 21.5 11.1 20.7L15.8 18.0Q18.4 16.5 21.1 18.9M24 19.6a4.4 4.4 0 1 0 0 8.8a4.4 4.4 0 1 0 0 -8.8'

/** There is no digital product, so these are proposals with the thick lines, cut ends and round bends. */
const icons = [
  { name: 'server', path: 'M8 8H40V21H8ZM8 27H40V40H8ZM14 14.5H18M14 33.5H18' },
  { name: 'terminal', path: 'M7 12L19 24L7 36M23 37H41' },
  { name: 'branch', path: 'M13 7a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0 -9M35 7a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0 -9M13 32a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0 -9M13 16V32M35 16V24H13' },
  { name: 'layers', path: 'M24 7L42 17L24 27L6 17ZM6 25L24 35L42 25M6 33L24 43L42 33' },
  { name: 'container', path: 'M24 6L40 15V33L24 42L8 33V15ZM8 15L24 24L40 15M24 24V42' },
  { name: 'cluster', path: 'M24 17L31 21V29L24 33L17 29V21ZM24 17V12M31 29L35.5 31.6M17 29L12.5 31.6M24 5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0 -7M38.5 30a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0 -7M9.5 30a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0 -7' },
  { name: 'api', path: 'M17 8H11V20L7 24L11 28V40H17M31 8H37V20L41 24L37 28V40H31M18.4 24H22M26 24H29.6' },
  { name: 'balancer', path: 'M24 6a5 5 0 1 0 0 10a5 5 0 1 0 0 -10M24 16V32M10 32V24H38V32M6 32H14V40H6ZM20 32H28V40H20ZM34 32H42V40H34Z' },
  { name: 'hybrid', path: 'M15 24Q8 24 8 18.5Q8 12.5 15 12Q16 5 24.5 5Q32 5 33.5 11.5Q40 12 40 18Q40 24 33 24ZM24 24V32M8 32H40V42H8ZM14 37H18' },
  { name: 'architecture', path: 'M7 7H21V21H7ZM27 27H41V41H27ZM21 14H34V27M14 21V34H27' },
  { name: 'mesh', path: 'M11 6.5a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0 -9M37 6.5a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0 -9M11 32.5a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0 -9M37 32.5a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0 -9M15.5 11H32.5M11 15.5V32.5M37 15.5V32.5M15.5 37H32.5M14.2 14.2L33.8 33.8' },
  { name: 'commit', path: 'M24 17a7 7 0 1 0 0 14a7 7 0 1 0 0 -14M4 24H17M31 24H44M24 4V11M24 37V44' },
  { name: 'shell', path: 'M5 8H43V40H5ZM13 17L20 24L13 31M25 31H35' },
  { name: 'debug', path: 'M15 18H33V32L24 42L15 32ZM24 18V42M18 18L13 7M30 18L35 7M15 26H5M33 26H43M17 34L9 41M31 34L39 41' },
  { name: 'firewall', path: 'M6 7H42V41H6ZM6 18.3H42M6 29.7H42M24 7V18.3M15 18.3V29.7M33 18.3V29.7M24 29.7V41' },
  { name: 'token', path: 'M5 15H23V33H5ZM23 24H43V33M33 24V32' },
  { name: 'compute', path: 'M13.2 13.2H34.8V34.8H13.2ZM20.4 20.4H27.6V27.6H20.4ZM20.4 13.2V6M27.6 13.2V6M20.4 42V34.8M27.6 42V34.8M13.2 20.4H6M13.2 27.6H6M42 20.4H34.8M42 27.6H34.8' },
  { name: 'code', path: 'M16 11L5 24L16 37M32 11L43 24L32 37' },
  { name: 'cloud', path: 'M14 38Q6 38 6 30.5Q6 24 13 23.5Q14 11 24.5 11Q33 11 35 20Q42 21 42 29Q42 38 34 38Z' },
  { name: 'data', path: 'M24 7C15 7 9 9.5 9 13C9 16.5 15 19 24 19C33 19 39 16.5 39 13C39 9.5 33 7 24 7M9 13V35C9 38.5 15 41 24 41C33 41 39 38.5 39 35V13M9 24C9 27.5 15 30 24 30C33 30 39 27.5 39 24' },
  { name: 'deploy', path: 'M24 31.2V9.6M13.2 20.4L24 9.6L34.8 20.4M9.6 29.4V38.4H38.4V29.4' },
]

/** One of the contour lines around the symbol, on the stationery and the cards. */
function contour(x: number, y: number, size: number) {
  const points = Array.from({ length: 36 }, (_, index) => {
    const angle = index / 18 * Math.PI
    const reach = size * (1 + .26 * Math.cos(2 * angle) + .07 * Math.cos(3 * angle + 1))
    return [x + reach * Math.cos(angle), y + reach * Math.sin(angle) * .92]
  })
  const between = (index: number) => { const [a, b] = [points[index % 36], points[(index + 1) % 36]]; return `${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)}` }
  return `M${between(35)}${points.map(([px, py], index) => `Q${px.toFixed(1)} ${py.toFixed(1)} ${between(index)}`).join('')}Z`
}
const Contours = ({ x, y, sizes, color }: { x: number; y: number; sizes: number[]; color: string }) => <g fill="none" stroke={color} strokeWidth="1.5">{sizes.map((size, index) => <path key={size} d={contour(x, y, size)} opacity={(index + 1) / sizes.length} />)}</g>
const Symbol = ({ at, color }: { at: string; color: string }) => <path d={symbol} transform={at} fill="none" stroke={color} strokeWidth="3.6" strokeLinejoin="round" />

const mosaic: Mosaic = {
  arrangement: 'right',
  outline: {
    path: 'M78.1 545L78.1 68.5L199.1 68.5L199.1 139.5L216.4 139.5Q232.7 99.2 269.3 77.1Q305.8 55 354.8 55Q400.9 55 438.8 74.7Q476.8 94.4 499.4 136.2Q521.9 178 521.9 243.3L521.9 545L400.9 545L400.9 274.1Q400.9 223.1 376.4 193.8Q351.9 164.5 305.8 164.5Q252.9 164.5 226 200.6Q199.1 236.6 199.1 297.1L199.1 545Z',
    points: [[78, 545], [78, 68], [199, 68], [199, 140], [355, 55], [522, 243], [522, 545], [401, 545], [401, 274], [306, 164], [199, 297], [199, 545]],
  },
  weights: [700, 700],
  brand: 'nebula',
  seed: 23,
}

/** A proposal, as there is no digital product. The straight corners come from the cards and the contrast from the logo. */
const kit: Kit = {
  style: {
    title: font, text: font, strong: 700, background: raised, surface: black, ink: light, muted: `${light}b8`, line: `${light}4d`,
    main: magenta, onMain: black, mainText: magenta,
    corners: { button: '0px', field: '0px', card: '0px' }, shadow: '0 14px 28px #000000b3',
    field: 'box', arrows: 'outline', tabs: 'filled',
    menu: { background: night, ink: `${light}b8`, on: magenta, onInk: black },
    icon: { weight: 3.6, cap: 'butt' },
  },
  words: {
    primary: 'deploy', secondary: 'contact', link: { name: 'website', icon: 'web' },
    select: { label: 'service', value: 'software' }, search: { label: 'search', value: 'terminal' }, stepper: { label: 'team', value: '4' },
    tabs: ['code', 'cloud', 'data'], tag: 'software', count: '6', tip: { title: 'cloud', note: 'network' },
    menu: [{ name: 'terminal', icon: 'terminal' }, { name: 'branch', icon: 'branch' }, { name: 'cluster', icon: 'cluster' }, { name: 'mesh', icon: 'mesh' }],
    reading: { name: 'magenta', value: '100%', color: magenta, scale: ['#520047', '#7e005b', '#b10071', '#f24eae', '#fabfe2'], at: 3, action: 'copy' },
    rows: [{ name: 'stationery', note: 'letterhead', color: magenta }, { name: 'cards', note: 'two sides', color: '#f68ecc' }, { name: 't-shirts', note: 'three colours', color: light }],
  },
  business: <Pattern height={300}><rect width="960" height="300" fill={night} stroke="none" /><Contours x={290} y={150} sizes={[50, 85, 125, 170, 220, 275, 335]} color={magenta} /><Contours x={760} y={170} sizes={[30, 55, 85, 120, 160]} color="#b10071" /><Symbol at="translate(230 90) scale(2.5)" color={magenta} /></Pattern>,
}

export const nebulaeGuide: Guide = {
  project: 'Nebulae',
  look: { radius: 0 },
  // The light colours are measured on the images. The names and CMYK are those of the brand.
  colors: [
    { token: '--nebulae-electric-pink', light: '#ec008c', dark: magenta, pantone: 'Rhodamine Red C', cmyk: '0 100 0 0' },
    { token: '--nebulae-deep-black', light: black, dark: raised, cmyk: '80 80 0 90' },
    { token: '--nebulae-tertiary', light, dark: black },
  ],
  // The contour lines, from the night blue to white.
  others: ['#2f0038', '#520047', '#7e005b', '#b10071', '#f24eae', '#f68ecc', '#fabfe2', '#fde3f2'],
  type: {
    background: raised,
    title: { name: 'Space Mono', family: font, credit: 'Colophon Foundry' },
    mosaic,
    sizes: { xxl: 68, xl: 48, l: 30, m: 22, s: 16 },
    weights: { bold: 700 },
    word: { text: 'cloud', width: 2.96 },
    styles: [
      { size: 'xxl', weight: 'bold' },
      { size: 'xl', weight: 'bold' },
      { size: 'l', weight: 'bold' },
      { size: 'm', weight: 'bold' },
      { size: 's', weight: 'bold' },
    ],
  },
  icon: 'compute',
  iconSize: 36,
  iconLines: { squares: 1, x: [-3, -1, 1, 3], y: [-3, -1, 1, 3], circles: [] },
  iconBackground: black,
  traits: { stroke: 'bold', ends: 'square', corners: 'round' },
  callouts: { stroke: { is: 'closed', at: [[24, 13.2]] }, ends: { at: [27.6, 42], to: [33, 47.4] }, corners: { at: [13.2, 34.8], to: [7.6, 40.4] } },
  icons,
  specimen,
  textures: {
    label: 'The contour lines of the stationery, next to the same lines on shirts in pink',
    pattern,
    textures: [
      { fill: night, ink: magenta },
      '/assets/textures/nebulae-shirt.webp',
      { fill: light, ink: magenta },
      '/assets/textures/nebulae-back.webp',
      '/assets/textures/nebulae-shirts.webp',
      { fill: magenta, ink: '#fde3f2' },
      '/assets/textures/nebulae-folder.webp',
      { fill: black, ink: '#b10071' },
    ],
  },
  matrix: {
    icon: 'terminal',
    rows: [
      { from: 'corner', parts: [sheet(), envelope(), notebook()] },
      { from: 'type', parts: [address('www.software'), command('deploy'), row('branch', '100%')] },
      { from: 'icon', parts: [badge('terminal', 'terminal'), nodes('terminal', 'cloud', 'compute'), nav('terminal', 'code', 'branch', 'data')] },
      { from: 'colour', parts: [cards(night), tones(['#2f0038', '#520047', '#7e005b', '#b10071', '#f24eae', '#f68ecc', '#fabfe2', '#fde3f2']), pencils()] },
    ],
  },
  components: {
    corners: [{ name: 'corner-none', radius: '0' }, { name: 'corner-mark', radius: '30%' }, { name: 'corner-round', radius: '99px' }],
    shadows: [{ name: 'shadow-none', shadow: 'none' }, { name: 'shadow-tip', shadow: '0 2px 8px #00000080' }, { name: 'shadow-card', shadow: '0 14px 28px #000000b3' }],
    kit,
  },
}
