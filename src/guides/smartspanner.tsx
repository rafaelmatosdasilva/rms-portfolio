import { BarChart } from '../BusinessKit'
import { diagonals, specimen } from './smartspanner-specimen'
import type { Mosaic } from '../TypeMosaic'
import type { Kit } from '../ComponentKit'
import type { Guide } from '../StyleGuide'
import { icons } from './smartspanner-icons'
import { smartspannerPieces } from './smartspanner-pieces'

/** The colours in Mode Dark, as on the rest of the site. Only the colours at the top show Mode Light too. */
const yellow = '#ffb92e'
const raised = '#28251e'
const black = '#0e0d0b'
const light = '#fef9eb'
const bright = '#ffd900'
const grey = '#808080'

const font = 'Montserrat'

/** Hours stopped in a year, as in the statistics of the product. */
const downtime = [11, 8.7, 18, 11, 9, 7.8, 6.2, 6.2, 5, 3.4, 8.3, 9].map((value, index) => ({ label: ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'][index], value }))

/** The words of the product, on the same tiles as every project. */
const mosaic: Mosaic = {
  arrangement: 'right',
  outline: {
    path: 'M295.9 545Q239.1 545 187 529.8Q134.9 514.5 103.1 490.2L140.3 407.6Q170.7 429.3 212.4 443.1Q254 457 296.6 457Q329.1 457 349.1 450.6Q369 444.2 378.5 432.7Q388 421.1 388 406.3Q388 387.3 373.1 376.1Q358.2 365 333.8 357.9Q309.5 350.8 280 344.3Q250.6 337.9 221.2 328.4Q191.7 319 167.3 304.1Q143 289.2 127.8 264.8Q112.5 240.4 112.5 202.5Q112.5 161.9 134.5 128.4Q156.5 94.9 200.8 75Q245.2 55 312.2 55Q356.9 55 400.2 65.5Q443.5 76 476.6 97L442.8 180.2Q409.6 161.3 376.5 152.1Q343.3 143 311.5 143Q279.7 143 259.4 150.4Q239.1 157.9 230.3 169.7Q221.5 181.6 221.5 197.1Q221.5 215.4 236.4 226.6Q251.3 237.7 275.6 244.5Q300 251.3 329.4 258Q358.9 264.8 388.3 273.6Q417.8 282.4 442.1 297.3Q466.5 312.2 481.7 336.5Q496.9 360.9 496.9 398.1Q496.9 438.1 474.6 471.2Q452.3 504.4 407.9 524.7Q363.6 545 295.9 545Z',
    points: [[296, 545], [103, 490], [388, 406], [113, 203], [312, 55], [477, 97], [221, 197], [497, 398]],
  },
  weights: [700, 500],
  brand: 'SMART',
  seed: 17,
}

/** Straight corners, a yellow line around every field and the dark menu, as in the product. */
const kit: Kit = {
  style: {
    title: font, text: font, strong: 700, uppercase: true, background: raised, surface: black, ink: light, muted: `${light}b8`, line: `${light}4d`,
    main: yellow, onMain: black, mainText: yellow,
    corners: { button: '0px', field: '0px', card: '0px' }, shadow: '0 2px 8px #00000080',
    field: 'box', arrows: 'filled', tabs: 'filled',
    menu: { background: black, ink: `${light}b8`, on: yellow, onInk: black },
    icon: { weight: 3, cap: 'butt' },
  },
  words: {
    primary: 'Start trial', secondary: 'Add new', link: { name: 'Support', icon: 'support' },
    select: { label: 'Task type', value: 'All' }, search: { label: 'Search', value: 'Type Keywords' }, stepper: { label: 'Users', value: '5' },
    tabs: ['Profile', 'Schedule', 'Labour logs'], tag: 'Urgent', count: '13', tip: { title: 'Tasks: 5', note: 'March 24, 2018' },
    menu: [{ name: 'Dashboard', icon: 'dashboard' }, { name: 'Reporting', icon: 'reporting' }, { name: 'Tasks', icon: 'tasks' }, { name: 'Procedures', icon: 'procedures' }],
    reading: { name: 'Active tasks', value: '13', color: yellow, scale: ['#b9bf76', '#8c4600', bright, '#31c22f', '#fa0201'], at: 2, action: 'Export' },
    rows: [{ name: 'Change Oil', note: 'Active', color: bright }, { name: 'Forklift Error', note: 'Planned', color: '#8c4600' }, { name: 'Extruder Servicing', note: 'Completed', color: '#31c22f' }],
  },
  business: <BarChart name="Downtime" unit="h" bars={downtime} steps={[5, 10, 15, 20]} picked={11} tip={{ title: 'Hours: 9', note: 'November 2017' }} />,
}

export const smartspannerGuide: Guide = {
  project: 'Smartspanner',
  look: { radius: 0 },
  // CMYK is worked out from the screen colour. There is no Pantone yet.
  colors: [
    { token: '--smartspanner-primary', light: '#f5af00', dark: yellow, pantone: '130 C', cmyk: '0 29 100 4' },
    { token: '--smartspanner-secondary', light: '#16140d', dark: raised, cmyk: '0 9 41 91' },
    { token: '--smartspanner-tertiary', light, dark: black },
  ],
  others: ['#31c22f', '#b9bf76', bright, '#f8bd00', '#f4a500', '#8c4600', '#fa0201', grey],
  type: {
    background: raised,
    title: { name: 'Montserrat', family: font, credit: 'Julieta Ulanovsky' },
    mosaic,
    sizes: { xxl: 64, xl: 48, l: 32, m: 24, s: 16 },
    weights: { medium: 500, bold: 700 },
    word: { text: 'Control', width: 3.73 },
    styles: [
      { size: 'xxl', weight: 'bold' },
      { size: 'xl', weight: 'bold' },
      { size: 'l', weight: 'bold' },
      { size: 'm', weight: 'bold' },
      { size: 's', weight: 'medium' },
    ],
  },
  icon: 'tasks',
  iconSize: 33.6,
  iconLines: { squares: 2, x: [0], y: [-13], circles: [[0, 2, 11]] },
  iconBackground: black,
  traits: { stroke: 'regular', ends: 'square', corners: 'square' },
  callouts: { stroke: { is: 'closed', at: [[16.5, 15.54]] }, ends: { at: [35.88, 14.52], to: [39.5, 11.5] } },
  icons,
  specimen,
  textures: {
    label: 'Wide diagonals in the colours of the brand, next to a hand with a ratchet and a gauge in yellow',
    textures: [
      { fill: raised, ink: grey, pattern: diagonals(4, raised, '#80808029', grey, '#80808029') },
      '/assets/textures/smartspanner-ratchet.webp',
      { fill: bright, ink: yellow, pattern: diagonals(4, bright, yellow, '#f4a500', black) },
      '/assets/textures/smartspanner-gauge.webp',
    ],
  },
  matrix: smartspannerPieces,
  components: {
    corners: [{ name: 'corner-none', radius: '0' }, { name: 'corner-cut', path: 'M0 12L24 0H72L96 12V52L72 64H24L0 52Z' }, { name: 'corner-round', radius: '99px' }],
    shadows: [{ name: 'shadow-none', shadow: 'none' }, { name: 'shadow-tip', shadow: '0 2px 8px #00000080' }, { name: 'shadow-action', shadow: '0 14px 28px #000000b3' }],
    kit,
  },
}
