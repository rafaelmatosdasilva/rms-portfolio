import { Pattern } from '../BusinessKit'
import type { Mosaic } from '../TypeMosaic'
import type { Kit } from '../ComponentKit'
import { Token, type Guide } from '../StyleGuide'

/** The colours in Mode Dark, as on the rest of the site. Only the colours at the top show Mode Light too. */
const magenta = '#f02da1'
const raised = '#131320'
const black = '#0a0b10'
const light = '#ffffff'
const night = '#000023'

const font = 'Space Mono'

/** The first is the symbol of the brand. There is no digital product, so the others are proposals with its thick lines, cut ends and round bends. */
const icons = [
  { name: 'symbol', path: 'M37.7 35.1L34.9 35.1Q33.3 35.1 33.3 33.5L33.3 28.1Q33.3 25.1 29.9 24.0M37.7 12.9L34.9 12.9Q33.3 12.9 33.3 14.5L33.3 19.9Q33.3 22.9 29.9 24.0M7.5 30.3L9.0 27.9Q9.7 26.5 11.1 27.3L15.8 30.0Q18.4 31.5 21.1 29.1M26.8 41.4L28.2 39.0Q29.0 37.6 27.6 36.8L22.9 34.1Q20.3 32.6 21.1 29.1M26.8 6.6L28.2 9.0Q29.0 10.4 27.6 11.2L22.9 13.9Q20.3 15.4 21.1 18.9M7.5 17.7L9.0 20.1Q9.7 21.5 11.1 20.7L15.8 18.0Q18.4 16.5 21.1 18.9M24 19.6a4.4 4.4 0 1 0 0 8.8a4.4 4.4 0 1 0 0 -8.8' },
  { name: 'terminal', path: 'M7 12L18 23Q19 24 18 25L7 36M23 37H41' },
  { name: 'code', path: 'M16 11L6 22.5Q5 24 6 25.5L16 37M32 11L42 22.5Q43 24 42 25.5L32 37' },
  { name: 'branch', path: 'M13 7a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0 -9M35 7a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0 -9M13 32a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0 -9M13 16V32M35 16V19Q35 24 30 24H18Q13 24 13 29' },
  { name: 'cloud', path: 'M14 38Q6 38 6 30.5Q6 24 13 23.5Q14 11 24.5 11Q33 11 35 20Q42 21 42 29Q42 38 34 38Z' },
  { name: 'data', path: 'M24 7C15 7 9 9.5 9 13C9 16.5 15 19 24 19C33 19 39 16.5 39 13C39 9.5 33 7 24 7M9 13V35C9 38.5 15 41 24 41C33 41 39 38.5 39 35V13M9 24C9 27.5 15 30 24 30C33 30 39 27.5 39 24' },
  { name: 'network', path: 'M24 19a5 5 0 1 0 0 10a5 5 0 1 0 0 -10M24 19V12Q24 7 29 7H37M29 24H36Q41 24 41 29V37M24 29V36Q24 41 19 41H11M19 24H12Q7 24 7 19V11' },
  { name: 'deploy', path: 'M24 33V9M13 19L22.5 9.5Q24 8 25.5 9.5L35 19M7 31V36Q7 41 12 41H36Q41 41 41 36V31' },
  { name: 'layers', path: 'M24 7L42 17L24 27L6 17ZM6 25L22.5 34Q24 35 25.5 34L42 25M6 33L22.5 41.5Q24 42 25.5 41.5L42 33' },
  { name: 'security', path: 'M12 21H36Q39 21 39 24V38Q39 41 36 41H12Q9 41 9 38V24Q9 21 12 21M15 21V16Q15 7 24 7Q33 7 33 16V21M24 28V34' },
  { name: 'cycle', path: 'M40 21Q38 8 24 8Q14 8 9 17M8 27Q10 40 24 40Q34 40 39 31M9 7V18H20M39 41V30H28' },
  { name: 'mail', path: 'M10 10H38Q42 10 42 14V34Q42 38 38 38H10Q6 38 6 34V14Q6 10 10 10M7 13L22 26Q24 27.5 26 26L41 13' },
  { name: 'web', path: 'M24 7a17 17 0 1 0 0 34a17 17 0 1 0 0 -34M7 24H41M24 7C13 17 13 31 24 41M24 7C35 17 35 31 24 41' },
  { name: 'search', path: 'M21 7a13 13 0 1 0 0 26a13 13 0 1 0 0 -26M30 30L41 41' },
  { name: 'team', path: 'M24 7a8 8 0 1 0 0 16a8 8 0 1 0 0 -16M8 41V38Q8 29 17 29H31Q40 29 40 38V41' },
  { name: 'close', path: 'M10 10L38 38M38 10L10 38' },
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
const Symbol = ({ at, color }: { at: string; color: string }) => <path d={icons[0].path} transform={at} fill="none" stroke={color} strokeWidth="3.6" strokeLinejoin="round" />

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
    select: { label: 'service', value: 'software' }, search: { label: 'search', value: 'nebulae' }, stepper: { label: 'team', value: '4' },
    tabs: ['code', 'cloud', 'data'], tag: 'software', count: '6', tip: { title: 'nebulae', note: 'software' },
    menu: [{ name: 'terminal', icon: 'terminal' }, { name: 'branch', icon: 'branch' }, { name: 'network', icon: 'network' }, { name: 'security', icon: 'security' }],
    reading: { name: 'magenta', value: '100%', color: magenta, scale: ['#520047', '#7e005b', '#b10071', '#f24eae', '#fabfe2'], at: 3, action: 'copy' },
    rows: [{ name: 'stationery', note: 'letterhead', color: magenta }, { name: 'cards', note: 'two sides', color: '#f68ecc' }, { name: 't-shirts', note: 'three colours', color: light }],
  },
  business: <Pattern height={300}><rect width="960" height="300" fill={night} stroke="none" /><Contours x={290} y={150} sizes={[50, 85, 125, 170, 220, 275, 335]} color={magenta} /><Contours x={760} y={170} sizes={[30, 55, 85, 120, 160]} color="#b10071" /><Symbol at="translate(230 90) scale(2.5)" color={magenta} /></Pattern>,
}

/** The two sides of the business card. */
const feature = (
  <div className="guide-card nebulae-cards" style={{ fontFamily: font }}>
    <div>
      <svg viewBox="0 0 360 200" role="img" aria-label="Front of the business card, with the symbol inside its contour lines">
        <rect width="360" height="200" fill={night} />
        <Contours x={180} y={100} sizes={[52, 70, 90, 112, 136, 162]} color={magenta} />
        <Symbol at="translate(132 52) scale(2)" color={magenta} />
      </svg>
      <Token>--nebulae-primary</Token>
    </div>
    <div>
      <svg viewBox="0 0 360 200" role="img" aria-label="Back of the business card, with the name and the website">
        <rect width="360" height="200" fill="#b10071" />
        <Contours x={250} y={100} sizes={[60, 82, 106, 132, 160, 190]} color="#f68ecc" />
        <g fill={light}><text x="32" y="56" fontSize="13">software</text><text x="32" y="112" fontSize="34" fontWeight="700">nebulae</text><text x="32" y="164" fontSize="14">www.nebulae.software</text></g>
      </svg>
      <Token>type-mono</Token>
    </div>
  </div>
)

export const nebulaeGuide: Guide = {
  project: 'Nebulae',
  look: { radius: 0 },
  // The light colours are measured on the images, and CMYK is worked out from them.
  colors: [
    { token: '--nebulae-primary', light: '#ec008c', dark: magenta, cmyk: '0 100 41 7' },
    { token: '--nebulae-secondary', light: night, dark: raised, cmyk: '100 100 0 86' },
    { token: '--nebulae-tertiary', light, dark: black },
  ],
  // The contour lines, from the night blue to white.
  others: ['#2f0038', '#520047', '#7e005b', '#b10071', '#f24eae', '#f68ecc', '#fabfe2', '#fde3f2'],
  type: {
    background: raised,
    title: { name: 'Space Mono', family: font, credit: 'Colophon Foundry' },
    mosaic,
    sizes: { xxl: 68, xl: 48, l: 30, m: 22, s: 16, xs: 12 },
    weights: { bold: 700 },
    styles: [
      { size: 'xxl', weight: 'bold', text: 'nebulae', width: 4.14 },
      { size: 'xl', weight: 'bold', text: 'software', width: 4.73 },
      { size: 'l', weight: 'bold', text: 'founder', width: 4.14 },
      { size: 'm', weight: 'bold', text: 'business development', width: 11.83 },
      { size: 's', weight: 'bold', text: 'www.nebulae.software' },
      { size: 'xs', weight: 'bold', text: 'director of business development' },
    ],
  },
  icon: 'symbol',
  iconLines: { squares: 1, x: [], y: [], circles: [[0, 0, 1.22], [0, 0, 4.6]] },
  iconBackground: black,
  iconColor: magenta,
  traits: { stroke: 'bold', ends: 'square', corners: 'round' },
  callouts: { stroke: { is: 'open', at: [[28.2, 9]] }, ends: { at: [27.4, 40], to: [32.4, 45] }, corners: { at: [32.7, 13], to: [36.6, 9.5] } },
  icons,
  components: {
    feature,
    corners: [{ name: 'corner-none', radius: '0' }, { name: 'corner-mark', radius: '30%' }, { name: 'corner-round', radius: '99px' }],
    shadows: [{ name: 'shadow-none', shadow: 'none' }, { name: 'shadow-tip', shadow: '0 2px 8px #00000080' }, { name: 'shadow-card', shadow: '0 14px 28px #000000b3' }],
    kit,
  },
}
