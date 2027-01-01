import { badge, banner, checks, choices, fabrics, field, nav, number, select, tabs, tag, tape } from '../matrix-parts'
import { Fabrics } from '../BusinessKit'
import { posters, specimen } from './slagen-specimen'
import type { Mosaic } from '../TypeMosaic'
import type { Kit } from '../ComponentKit'
import type { Guide } from '../StyleGuide'

/** The colours in Mode Dark, as on the rest of the site. Only the colours at the top show Mode Light too. */
const blue = '#5295ff'
const raised = '#131820'
const black = '#090c10'
const light = '#cccfd1'
const navy = '#000e19'
/** Every area of the shop has its colour, with a dark one for its photo. */
const [green, yellow, orange] = ['#04a653', '#f1b219', '#d33c21']

/** The typeface on the screens is not confirmed. Zilla Slab is the closest free one. */
const font = 'Zilla Slab'

/** Scissors and search are drawn after the screens. The others are proposals in the same lines, after the drawings of the shirt. */
const icons = [
  { name: 'shirt', path: 'M18 7L8 12.5L5.5 38H11L13.5 21V41.5H34.5V21L37 38H42.5L40 12.5L30 7L24 12ZM24 12V41.5M2.4 38H5.5M42.5 38H45.6' },
  { name: 'cuff', path: 'M9 14H39V34H9ZM29 14V34M34 19V21.4M34 26.6V29M5.4 14H9M5.4 34H9M39 14H42.6M39 34H42.6' },
  { name: 'pocket', path: 'M11 8H37V33L24 41L11 33ZM11 16H37M7.4 8H11M37 8H40.6' },
  { name: 'placket', path: 'M17 7V41H31V7M24 12V14.4M24 19.5V21.9M24 27V29.4M24 34.5V36.9M13 7H21M27 7H35M13.4 41H17M31 41H34.6' },
  { name: 'fabric', path: 'M8 8H40V40H8ZM8 24L24 8M8 40L40 8M24 40L40 24M8 4.8V8M40 4.8V8M8 40V43.2M40 40V43.2' },
  { name: 'hanger', path: 'M19 13A5 5 0 1 1 24 18V21.5L43 36H5L24 21.5M14.8 13H20.2' },
  { name: 'measure', path: 'M5 17H43V33H5ZM11 17V24M18 17V27M25 17V24M32 17V27M39 17V24M1.8 33H5M43 33H46.2' },
  { name: 'bow-tie', path: 'M20 20L6 12V36L20 28ZM28 20L42 12V36L28 28ZM20 18H28V30H20ZM6 8.8V12M42 8.8V12M6 36V39.2M42 36V39.2' },
  { name: 'jacket', path: 'M17 7L8 12V41H40V12L31 7L24 25ZM24 25V41M30 31H36M14 9L12 19L18 20L24 27M34 9L36 19L30 20L24 27M4.4 41H8M40 41H43.6' },
  { name: 'close', path: 'M10 10L38 38M38 10L10 38M7.74 12.26L12.26 7.74M35.74 7.74L40.26 12.26M7.74 35.74L12.26 40.26M35.74 40.26L40.26 35.74' },
  { name: 'mannequin', path: 'M20 7H28V12L36 17L32 26L35 35H13L16 26L12 17L20 12ZM24 35V42M16 42H32M16.6 7H20M28 7H31.4' },
  { name: 'fitting', path: 'M14.4 7.2a4.8 4.8 0 1 0 0 9.6a4.8 4.8 0 1 0 0 -9.6M33.6 7.2a4.8 4.8 0 1 0 0 9.6a4.8 4.8 0 1 0 0 -9.6M17 16L33.6 40.8M31 16L14.4 40.8M10.4 40.8H18.4M29.6 40.8H37.6' },
  { name: 'button', path: 'M7.61 24a16.39 16.39 0 1 0 32.79 0a16.39 16.39 0 1 0 -32.79 0M17.85 19.9H30.15M17.85 28.1H30.15M17.85 17.03V22.77M30.15 17.03V22.77M17.85 25.23V30.97M30.15 25.23V30.97' },
  { name: 'iron', path: 'M6 37.11H42.31L36.26 10.89H20.12M6 37.11L16.09 22.99H39.08M20.12 7.46V14.32M2.37 37.11H6M42.31 37.11H45.94' },
  { name: 'tape', path: 'M32 24a13 13 0 1 0 -26 0a13 13 0 1 0 26 0M23.5 24a4.5 4.5 0 1 0 -9 0a4.5 4.5 0 1 0 9 0M19 37H42V29.5H30.8M36 29.5V33.5M42 26V29.5M42 37V40.5' },
  { name: 'folded-shirt', path: 'M9.95 9.01H38.05V38.99H9.95ZM16.5 9.01L24 18.38L31.5 9.01M24 18.38V38.99M29.15 25.87H34.31M6.57 38.99H9.95M38.05 38.99H41.43' },
  { name: 'sewing-machine', path: 'M7.2 40.8V33.6H40.8V40.8M33.6 33.6V19.2H19.2V24H9.6V9.6H40.8V33.6M14.4 24V28.8M10.8 28.8H18M3.6 40.8H44.4' },
  { name: 'needle', path: 'M7 41L33 15M33 15L36 7L41 12L33 15M29 19C36 26 20 28 27 38M4.740 38.740L9.260 43.260' },
  { name: 'collar', path: 'M16 9L24 18L32 9L41 20L31 35L24 18L17 35L7 20Z' },
  { name: 'voucher', path: 'M6 13H42V35H6ZM16 13V17M16 21V27M16 31V35M23 20H35M23 28H31M2.800 13H6M2.800 35H6M42 13H45.200M42 35H45.200' },
  { name: 'booking', path: 'M8 12H40V40H8ZM8 21H40M16 7V15M32 7V15M18 31L22.5 35L31 26M4.400 40H8M40 40H43.600' },
  { name: 'video', path: 'M8 8H40V40H8ZM20 17L32 24L20 31Z' },
]

/** Light for titles and medium for labels, with the ampersand of the name. */
const mosaic: Mosaic = {
  arrangement: 'left',
  outline: {
    path: 'M327.4 280L512.1 280L512.1 311.6L437.4 311.6Q424.5 343.1 401.7 381Q378.8 419.1 346.6 450.6Q370.5 464.7 394.2 472.8Q418.1 480.8 442.6 480.8Q472.8 480.8 497.3 466.1L506.3 496.9Q475.4 515.6 437.4 515.6Q407.8 515.6 377.3 504.7Q346.6 493.7 318.3 475Q294.5 493.7 266.6 504.7Q238.6 515.6 207.7 515.6Q160.7 515.6 124.3 488Q87.9 460.2 87.9 409.4Q87.9 367.6 112.7 342.8Q137.5 318 171 298.7Q147.1 244 147.1 200.2Q147.1 148.7 178.4 116.6Q209.5 84.4 260.4 84.4Q303.5 84.4 331.5 107.9Q359.5 131.4 359.5 168.7Q359.5 202.8 337.3 226.3Q315.1 249.8 281.3 268.1Q247.6 286.4 213.4 303.3Q254.6 382.4 324.1 435.2Q350.5 408.8 369.5 375.9Q388.5 343.1 398.8 311.6L327.4 311.6ZM322.9 170.6Q322.9 148.7 306.8 131.7Q290.7 114.7 259.2 114.7Q225 114.7 204.4 136.8Q183.8 159 183.8 197Q183.8 236.3 203.8 282Q246.2 260.8 284.5 234.7Q322.9 208.6 322.9 170.6ZM181.3 320.6Q156.8 335.4 140.7 355.4Q124.6 375.3 124.6 404.9Q124.6 445.5 152.3 464.5Q180 483.4 216 483.4Q259.2 483.4 295.2 458.3Q260.4 431.3 231.1 395.2Q201.9 359.2 181.3 320.6Z',
    points: [[327, 280], [512, 280], [512, 311], [347, 450], [497, 466], [437, 516], [208, 516], [88, 409], [171, 298], [260, 84], [360, 169], [327, 311]],
  },
  weights: [500, 300],
  brand: 'SLÄGENZO',
  seed: 4,
}

/** Straight corners, fields with a line below and square boxes, as in the shop. */
const kit: Kit = {
  style: {
    title: font, text: font, strong: 500, uppercase: true, background: raised, surface: black, ink: light, muted: `${light}b8`, line: `${light}4d`,
    main: blue, onMain: black, mainText: blue,
    corners: { button: '0px', field: '0px', card: '0px' }, shadow: '0 2px 8px #00000080',
    field: 'line', arrows: 'outline', tabs: 'outline',
    menu: { background: navy, ink: `${light}b8`, on: blue, onInk: black },
    icon: { weight: 2.4, cap: 'butt' },
  },
  words: {
    primary: 'Add to cart', secondary: 'Customize', link: { name: 'Booking', icon: 'booking' },
    select: { label: 'Style', value: 'Classic' }, search: { label: 'City', value: 'Lisbon' }, stepper: { label: 'Shirts', value: '2' },
    tabs: ['Fabric', 'Collar', 'Pocket'], tag: 'For sale', count: '3', tip: { title: 'Step 2', note: 'Get measured' },
    menu: [{ name: 'Catalog', icon: 'shirt' }, { name: 'Customize', icon: 'fabric' }, { name: 'Booking', icon: 'fitting' }, { name: 'About', icon: 'needle' }],
    reading: { name: 'Divine Sky', value: '€100', color: light, scale: [green, blue, yellow, orange], at: 1, action: 'Share' },
    rows: [{ name: 'Frogmish', note: '€90', color: green }, { name: 'Liquid Caramel', note: '€110', color: yellow }, { name: 'This is war!', note: '€120', color: orange }],
  },
  business: <Fabrics name="Fabrics" picked={1} fabrics={[
    `repeating-linear-gradient(125deg, ${light} 0 5px, ${green} 0 8px)`,
    `repeating-linear-gradient(125deg, ${light} 0 12px, #193f97 0 18px)`,
    `repeating-linear-gradient(125deg, ${light} 0 6px, ${orange} 0 8px)`,
    `repeating-linear-gradient(35deg, #193f9780 0 3px, #0000 0 12px), repeating-linear-gradient(125deg, ${orange}99 0 3px, ${light} 0 12px)`,
    `repeating-linear-gradient(125deg, #969da3 0 3px, ${raised} 0 14px)`,
    `repeating-linear-gradient(125deg, ${light} 0 5px, ${blue} 0 10px)`,
    `repeating-linear-gradient(35deg, ${blue}99 0 4px, #0000 0 8px), repeating-linear-gradient(125deg, ${blue}66 0 4px, ${light} 0 8px)`,
    `repeating-linear-gradient(125deg, ${yellow} 0 3px, ${light} 0 10px)`,
  ]} />,
}

export const slagenGuide: Guide = {
  project: 'Slägen & Zonen',
  look: { radius: 0 },
  // The light colours are measured on the images, and CMYK is worked out from them.
  colors: [
    { token: '--slagen-zonen-primary', light: '#084d9b', dark: blue, cmyk: '95 50 0 39' },
    { token: '--slagen-zonen-secondary', light: black, dark: raised, cmyk: '44 25 0 94' },
    { token: '--slagen-zonen-tertiary', light, dark: black },
  ],
  others: [green, '#04601a', yellow, '#623c08', orange, '#620708', '#193f97', '#969da3'],
  type: {
    background: raised,
    title: { name: 'Zilla Slab', family: font },
    mosaic,
    sizes: { xxl: 88, xl: 60, l: 40, m: 24, s: 18 },
    weights: { light: 300, medium: 500 },
    word: { text: 'TAILOR', width: 3.27 },
    styles: [
      { size: 'xxl', weight: 'light' },
      { size: 'xl', weight: 'light' },
      { size: 'l', weight: 'light' },
      { size: 'm', weight: 'medium' },
      { size: 's', weight: 'light' },
    ],
  },
  icon: 'sewing-machine',
  iconSize: 43.2,
  iconLines: { squares: 1, x: [-7, -4, 4, 7], y: [-6, -2, 4, 7], circles: [] },
  iconBackground: black,
  traits: { stroke: 'regular', ends: 'serif', corners: 'square' },
  callouts: { stroke: { is: 'closed', at: [[24, 9.6]] }, ends: { at: [43.2, 40.8], to: [38.4, 46] } },
  icons,
  specimen,
  textures: {
    label: 'Letters of the logo, so large that only their diagonals are left, next to a measuring tape in yellow and a pincushion in blue',
    textures: [
      { fill: blue, ink: '#193f97', pattern: posters.a },
      '/assets/textures/slagen-tape.webp',
      { fill: '#04601a', ink: green, pattern: posters.z },
      '/assets/textures/slagen-pins.webp',
      '/assets/textures/slagen-thimble.webp',
      { fill: '#620708', ink: orange, pattern: posters.n },
      '/assets/textures/slagen-collar.webp',
      { fill: '#623c08', ink: yellow, pattern: posters.corner },
    ],
  },
  matrix: {
    icon: 'shirt',
    rows: [
      { from: 'colour', parts: [tag('ADD TO CART'), fabrics(['#193f97', green, orange, yellow], 0), banner('CUSTOMIZE')] },
      { from: 'type', parts: [number('€120'), tape(101), field('Monogram')] },
      { from: 'icon', parts: [badge('shirt', 'CATALOG'), nav('shirt', 'collar', 'cuff', 'pocket'), choices(['1', '2', '3'], 1)] },
      { from: 'corner', parts: [checks('For myself', 'As a gift'), select('Classic'), tabs('Collar', 'Fabric')] },
    ],
  },
  components: {
    corners: [{ name: 'corner-none', radius: '0' }, { name: 'corner-arrow', path: 'M20 0H96V64H20L0 32Z' }, { name: 'corner-diagonal', path: 'M0 0H96L56 64H0Z' }],
    shadows: [{ name: 'shadow-none', shadow: 'none' }, { name: 'shadow-tip', shadow: '0 2px 8px #00000080' }, { name: 'shadow-paper', shadow: '0 14px 28px #000000b3' }],
    kit,
  },
}
