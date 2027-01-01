import { icons } from './slagen-icons'
import { slagenPieces } from './slagen-pieces'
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
  // The colours of the areas of the shop, the brown of the stationery and the grey of the product pages.
  others: [green, yellow, orange, '#aa9271', '#969da3'],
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
  matrix: slagenPieces,
  components: {
    corners: [{ name: 'corner-none', radius: '0' }, { name: 'corner-arrow', path: 'M20 0H96V64H20L0 32Z' }, { name: 'corner-diagonal', path: 'M0 0H96L56 64H0Z' }],
    shadows: [{ name: 'shadow-none', shadow: 'none' }, { name: 'shadow-tip', shadow: '0 2px 8px #00000080' }, { name: 'shadow-paper', shadow: '0 14px 28px #000000b3' }],
    kit,
  },
}
