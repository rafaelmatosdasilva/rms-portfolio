import { BarChart } from '../BusinessKit'
import type { Mosaic } from '../TypeMosaic'
import type { Kit } from '../ComponentKit'
import { Token, type Guide } from '../StyleGuide'

const yellow = '#f5af00'
const cream = '#fef9eb'
const black = '#16140d'
const bright = '#ffd900'
const grey = '#808080'

const font = 'Montserrat'

const icons = [
  { name: 'tasks', path: 'M24 15A12 12 0 1 0 24 39A12 12 0 1 0 24 15M24 20V27H29.5M19 9H29M24 9V15M33.5 14.5L37 18' },
  { name: 'spare-parts', path: 'M31 9A7.5 7.5 0 0 0 25.5 19L19 25.5A7.5 7.5 0 1 0 22.5 29L29 22.5A7.5 7.5 0 0 0 39 17L34 19L29 14ZM10 10L19.5 19.5M28.5 28.5L31.5 31.5M29 34L34 29L40 35L35 40Z' },
  { name: 'assets', path: 'M9 39V20L17 25V20L25 25V20L30.5 23.5L31.5 10H36.5L39 39ZM16 32H20M25 32H29' },
  { name: 'stock', path: 'M8 10H14V34H40M19 22H34V34H19ZM22 12H31V22H22ZM19 35A3 3 0 1 0 19 41A3 3 0 1 0 19 35M33 35A3 3 0 1 0 33 41A3 3 0 1 0 33 35' },
  { name: 'procedures', path: 'M18 13H12V40H36V13H30M18 10H30V17H18ZM18 23H30M18 28.5H30M18 34H30' },
  { name: 'reporting', path: 'M18 13H12V40H36V13H30M18 10H30V17H18ZM18 27L22.5 31.5L31 23' },
  { name: 'work-orders', path: 'M13 8V41M13 11H25V14.5H37L32 21L37 27.5H25V24H13' },
  { name: 'history', path: 'M13 18A13 13 0 1 1 11.2 27M13 9V18H22M24 17V25.5L30 28.5' },
  { name: 'dashboard', path: 'M24 9A15 15 0 1 0 24 39A15 15 0 1 0 24 9M24 25L32 17M14 24H17M24 14V17M17 17L19 19M31 24H34M19 32H29' },
  { name: 'statistics', path: 'M9 39H39M14 34V25M21 34V12M28 34V18M35 34V22' },
  { name: 'inspection', path: 'M7 24C12 16.5 18 13 24 13S36 16.5 41 24C36 31.5 30 35 24 35S12 31.5 7 24ZM24 18A6 6 0 1 0 24 30A6 6 0 1 0 24 18' },
  { name: 'support', path: 'M24 9A15 15 0 1 0 24 39A15 15 0 1 0 24 9M24 18A6 6 0 1 0 24 30A6 6 0 1 0 24 18M13.4 13.4L19.8 19.8M28.2 28.2L34.6 34.6M34.6 13.4L28.2 19.8M19.8 28.2L13.4 34.6' },
  { name: 'contractors', path: 'M9 17H39V39H9ZM18 17V11H30V17M9 26H21M27 26H39M21 23.5H27V29.5H21Z' },
  { name: 'billing', path: 'M18 17A9.5 9.5 0 1 0 18 36A9.5 9.5 0 1 0 18 17M18 21.5V31.5M18 11H40M26 16.5H40M30 22H40M30.5 27.5H40M29 33H40' },
  { name: 'settings', path: 'M14 9V20M14 30V40M24 9V14M24 24V40M34 9V24M34 34V40M10.5 20H17.5V30H10.5ZM20.5 14H27.5V24H20.5ZM30.5 24H37.5V34H30.5Z' },
  { name: 'breakdown', path: 'M24 9L40.5 38.5H7.5ZM24 19V28M24 31.5V34.5' },
]

const days = [58, 130, 202, 274, 346, 418, 490]
const line = (values: number[]) => values.map((y, index) => `${index ? 'L' : 'M'}${days[index]} ${y}`).join('')
const [completed, created] = [[150, 114, 54, 64, 94, 114, 73], [158, 132, 140, 132, 154, 146, 106]]

/** Hours stopped in a year, as in the statistics of the product. */
const downtime = [11, 8.7, 18, 11, 9, 7.8, 6.2, 6.2, 5, 3.4, 8.3, 9].map((value, index) => ({ label: ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'][index], value }))

/** The words of the product, on the same tiles as every project. */
const mosaic: Mosaic = {
  name: 'MONTSERRAT',
  outline: {
    path: 'M436.8 535.5V461.6Q418.5 491.9 386.1 512.2Q341.7 540 274.4 540Q221.5 540 182.5 522.5Q143.4 505 122.8 474.1Q102.2 443.1 102.2 402.7Q102.2 365.9 119.7 335.9Q137.2 305.8 177.1 287.4Q217 269 284.3 269H434.1V240.3Q434.1 180.2 400.5 147.9Q366.8 115.6 300.4 115.6Q254.7 115.6 213.4 130.9Q172.1 146.1 143.4 171.3L114.7 123.7Q150.6 93.2 200.9 76.6Q251.1 60 306.7 60Q398.2 60 448 105.3Q497.8 150.6 497.8 243V535.5ZM434.1 393.8V316.6H286.1Q217.9 316.6 191.4 340.8Q165 365 165 400.9Q165 441.3 196.4 465.5Q227.8 489.8 284.3 489.8Q338.1 489.8 377.2 465.1Q416.2 440.4 434.1 393.8Z',
    points: [[437, 536], [437, 462], [274, 540], [102, 403], [284, 269], [434, 269], [300, 116], [143, 171], [498, 243], [434, 394], [165, 401]],
  },
  large: [{ text: 'R', weight: 400 }, { text: 'S', weight: 400 }, { text: 'M', weight: 400, color: 'signal' }, { text: '6', weight: 700 }],
  weights: [['Regular', 400], ['Medium', 500], ['Bold', 700]],
  table: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',
  words: { long: 'MAINTENANCE 6172', short: ['SPARE ', 'PARTS ', 'ASSETS'] },
}

/** Straight corners, a yellow line around every field and the dark menu, as in the product. */
const kit: Kit = {
  style: {
    title: font, text: font, strong: 700, uppercase: true, background: cream, surface: '#ffffff', ink: '#2f2c26', muted: '#6b665c', line: '#d9d2bf',
    main: yellow, onMain: black, mainText: '#8f6400',
    corners: { button: '0px', field: '0px', card: '0px' }, shadow: '0 1px 6px #0000002e',
    field: 'box', arrows: 'filled', tabs: 'filled',
    menu: { background: black, ink: '#a3a09a', on: '#000000', onInk: '#ffffff' },
    icon: { weight: 3, cap: 'butt' },
  },
  words: {
    primary: 'Start trial', secondary: 'Add new', link: { name: 'Support', icon: 'support' },
    select: { label: 'Task type', value: 'All' }, search: { label: 'Search', value: 'Type Keywords' }, stepper: { label: 'Users', value: '5' },
    tabs: ['Profile', 'Schedule', 'Labour logs'], tag: 'Urgent', count: '13', tip: { title: 'Tasks: 5', note: 'March 24, 2018' },
    menu: [{ name: 'Dashboard', icon: 'dashboard' }, { name: 'Statistics', icon: 'statistics' }, { name: 'Tasks', icon: 'tasks' }, { name: 'Procedures', icon: 'procedures' }],
    reading: { name: 'Active tasks', value: '13', color: '#b37f00', scale: ['#b9bf76', '#8c4600', bright, '#31c22f', '#d80000'], at: 2, action: 'Export' },
    rows: [{ name: 'Change Oil', note: 'Active', color: bright }, { name: 'Forklift Error', note: 'Planned', color: '#8c4600' }, { name: 'Extruder Servicing', note: 'Completed', color: '#31c22f' }],
  },
  business: <BarChart name="Downtime" unit="h" bars={downtime} steps={[5, 10, 15, 20]} picked={11} tip={{ title: 'Hours: 9', note: 'November 2017' }} />,
}

/** How the product reports the work of a team. */
const feature = (
  <div className="guide-card smart-card" style={{ fontFamily: font }}>
    <div className="smart-card-top">
      <span>USER ACTIVITY<svg viewBox="0 0 14 10" aria-hidden><path d="M2 2L7 7L12 2" /></svg></span>
      <span>Tasks<svg viewBox="0 0 14 10" aria-hidden><path d="M2 2L7 7L12 2" /></svg></span>
      <Token>corner-none</Token>
    </div>
    <div className="smart-card-figures"><p><b>1690</b><br />Tasks completed</p><p><b>563</b><br />Tasks created</p><Token>type-value</Token></div>
    <div className="smart-card-chart">
      <svg viewBox="30 24 486 190" role="img" aria-label="Tasks completed and created on seven days in a row">
        <path d="M30 40H516M30 82H516M30 124H516M30 166H516" stroke="#fff" strokeOpacity=".5" strokeWidth="1.5" />
        <path d={`${line(completed)}V166H58Z`} fill={bright} fillOpacity=".4" />
        <path d={`${line(created)}V166H58Z`} fill={grey} fillOpacity=".34" />
        {[{ values: completed, color: bright }, { values: created, color: grey }].map(({ values, color }) => (
          <g key={color} stroke={color} strokeWidth="3.5" fill={color}>
            <path d={line(values)} fill="none" />
            {values.map((y, index) => <circle key={index} cx={days[index]} cy={y} r="5" stroke="#fff" />)}
          </g>
        ))}
        <g fontFamily={font} fontWeight="500" fontSize="13" fill={black} textAnchor="middle">{['27/05', '28/05', '29/05', '30/05', '31/05', '01/06', '02/06'].map((day, index) => <text key={day} x={days[index]} y="200">{day}</text>)}</g>
      </svg>
      <Token>--smartspanner-primary</Token>
    </div>
    <div className="smart-card-rows">
      {[['Fix Gearbox', 'Normal', '#1b7f1b', '↓'], ['Repair Drive Belt', 'Urgent', '#d80000', '↑'], ['Oil Change', 'Normal', '#1b7f1b', '↓']].map(([task, priority, color, arrow]) => <p key={task}>{task}<span><i style={{ color }}>{arrow}</i> {priority}</span></p>)}
      <Token>surface-raised</Token>
    </div>
  </div>
)

export const smartspannerGuide: Guide = {
  project: 'Smartspanner',
  look: { radius: 0 },
  // CMYK is worked out from the screen colour. There is no Pantone yet.
  colors: [
    { token: '--smartspanner-primary', light: yellow, dark: '#ffb92e', cmyk: '0 29 100 4' },
    { token: '--smartspanner-secondary', light: black, dark: '#171512', cmyk: '0 9 41 91' },
    { token: '--smartspanner-tertiary', light: cream, dark: '#0e0d0b' },
  ],
  others: ['#31c22f', '#b9bf76', bright, '#f8bd00', '#f4a500', '#8c4600', '#fa0201', grey],
  type: {
    background: black,
    title: { name: 'Montserrat', family: font, credit: 'Julieta Ulanovsky' },
    mosaic,
  },
  icon: 'tasks',
  iconBackground: yellow,
  traits: { stroke: 'regular', outline: 'closed', ends: 'square', corners: 'square' },
  icons,
  components: {
    feature,
    corners: [{ name: 'corner-none', radius: '0' }, { name: 'corner-cut', path: 'M0 12L24 0H72L96 12V52L72 64H24L0 52Z' }, { name: 'corner-round', radius: '99px' }],
    shadows: [{ name: 'shadow-none', shadow: 'none' }, { name: 'shadow-tip', shadow: '0 1px 6px #0000002e' }, { name: 'shadow-action', shadow: '0 6px 16px #00000047' }],
    kit,
  },
}
