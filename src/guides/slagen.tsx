import { icons } from './slagen-icons'
import { slagenPieces } from './slagen-pieces'
import { Fabrics } from '../BusinessKit'
import { posters, specimen } from './slagen-specimen'
import { slagenLetter } from './letters'
import type { Mosaic } from '../TypeMosaic'
import type { Kit } from '../ComponentKit'
import type { Guide } from '../StyleGuide'

/** The colours in Mode Dark, as on the rest of the site. Only the colours at the top show Mode Light too. */
const blue = '#5597fc'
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
  letter: slagenLetter,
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
