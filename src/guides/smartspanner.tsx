import { BarChart } from '../BusinessKit'
import { diagonals, specimen } from './smartspanner-specimen'
import { smartspannerLetter } from './letters'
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
  letter: smartspannerLetter,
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
    label: 'Wide diagonals in the colors of the brand, next to a hand with a ratchet and a gauge in yellow',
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
