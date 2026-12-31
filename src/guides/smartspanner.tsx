import { BarChart } from '../BusinessKit'
import type { Mosaic } from '../TypeMosaic'
import type { Kit } from '../ComponentKit'
import { Token, type Guide } from '../StyleGuide'

/** The colours in Mode Dark, as on the rest of the site. Only the colours at the top show Mode Light too. */
const yellow = '#ffb92e'
const raised = '#171512'
const black = '#0e0d0b'
const light = '#fef9eb'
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
  arrangement: 'c',
  name: 'MONTSERRAT',
  outline: {
    path: 'M295.9 545Q239.1 545 187 529.8Q134.9 514.5 103.1 490.2L140.3 407.6Q170.7 429.3 212.4 443.1Q254 457 296.6 457Q329.1 457 349.1 450.6Q369 444.2 378.5 432.7Q388 421.1 388 406.3Q388 387.3 373.1 376.1Q358.2 365 333.8 357.9Q309.5 350.8 280 344.3Q250.6 337.9 221.2 328.4Q191.7 319 167.3 304.1Q143 289.2 127.8 264.8Q112.5 240.4 112.5 202.5Q112.5 161.9 134.5 128.4Q156.5 94.9 200.8 75Q245.2 55 312.2 55Q356.9 55 400.2 65.5Q443.5 76 476.6 97L442.8 180.2Q409.6 161.3 376.5 152.1Q343.3 143 311.5 143Q279.7 143 259.4 150.4Q239.1 157.9 230.3 169.7Q221.5 181.6 221.5 197.1Q221.5 215.4 236.4 226.6Q251.3 237.7 275.6 244.5Q300 251.3 329.4 258Q358.9 264.8 388.3 273.6Q417.8 282.4 442.1 297.3Q466.5 312.2 481.7 336.5Q496.9 360.9 496.9 398.1Q496.9 438.1 474.6 471.2Q452.3 504.4 407.9 524.7Q363.6 545 295.9 545Z',
    points: [[296, 545], [103, 490], [388, 406], [113, 203], [312, 55], [477, 97], [221, 197], [497, 398]],
  },
  large: [{ text: 'M', weight: 700, size: 330 }, { text: 'A', weight: 700, x: 236, y: 420, size: 540 }, { text: 'R', weight: 700, color: 'signal' }, { text: 'T', weight: 700, x: 200, y: 262, size: 360 }],
  weights: [['Bold', 700], ['Regular', 400]],
  sample: 'e',
  brand: 'SMART',
  letters: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  accents: 'ÁÃÇÉÑØŒßæü',
  signs: '&@§©®«»¿¡%#±µ¼½¾¶£€$*!?{}/=+÷×¥ª()[]<>',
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
    menu: [{ name: 'Dashboard', icon: 'dashboard' }, { name: 'Statistics', icon: 'statistics' }, { name: 'Tasks', icon: 'tasks' }, { name: 'Procedures', icon: 'procedures' }],
    reading: { name: 'Active tasks', value: '13', color: yellow, scale: ['#b9bf76', '#8c4600', bright, '#31c22f', '#fa0201'], at: 2, action: 'Export' },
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
        <g fontFamily={font} fontWeight="400" fontSize="13" fill={black} textAnchor="middle">{['27/05', '28/05', '29/05', '30/05', '31/05', '01/06', '02/06'].map((day, index) => <text key={day} x={days[index]} y="200">{day}</text>)}</g>
      </svg>
      <Token>--smartspanner-primary</Token>
    </div>
    <div className="smart-card-rows">
      {[['Fix Gearbox', 'Normal', '#31c22f', '↓'], ['Repair Drive Belt', 'Urgent', '#fa0201', '↑'], ['Oil Change', 'Normal', '#31c22f', '↓']].map(([task, priority, color, arrow]) => <p key={task}>{task}<span><i style={{ color }}>{arrow}</i> {priority}</span></p>)}
      <Token>surface-raised</Token>
    </div>
  </div>
)

export const smartspannerGuide: Guide = {
  project: 'Smartspanner',
  look: { radius: 0 },
  // CMYK is worked out from the screen colour. There is no Pantone yet.
  colors: [
    { token: '--smartspanner-primary', light: '#f5af00', dark: yellow, cmyk: '0 29 100 4' },
    { token: '--smartspanner-secondary', light: '#16140d', dark: raised, cmyk: '0 9 41 91' },
    { token: '--smartspanner-tertiary', light, dark: black },
  ],
  others: ['#31c22f', '#b9bf76', bright, '#f8bd00', '#f4a500', '#8c4600', '#fa0201', grey],
  type: {
    background: raised,
    title: { name: 'Montserrat', family: font, credit: 'Julieta Ulanovsky, ZkySky' },
    mosaic,
    sizes: { xxl: 64, xl: 48, l: 32, m: 24, s: 16, xs: 12 },
    weights: { regular: 400, bold: 700 },
    styles: [
      { size: 'xxl', weight: 'bold', text: '6172 tasks', short: 'Control' },
      { size: 'xl', weight: 'bold', text: 'Take control', short: 'Take control' },
      { size: 'l', weight: 'bold', text: 'Preventative maintenance', short: 'Maintenance' },
      { size: 'm', weight: 'bold', text: 'Gear up your maintenance team', short: 'Gear up your team' },
      { size: 's', weight: 'regular', text: 'Repair Drive Belt, 11.5 hours', short: 'Repair Drive Belt, 11.5 hours' },
      { size: 'xs', weight: 'regular', text: 'Tasks, spare parts and assets', short: 'Tasks, spare parts and assets' },
    ],
  },
  icon: 'tasks',
  iconBackground: yellow,
  traits: { stroke: 'regular', outline: 'closed', ends: 'square', corners: 'square' },
  icons,
  components: {
    feature,
    corners: [{ name: 'corner-none', radius: '0' }, { name: 'corner-cut', path: 'M0 12L24 0H72L96 12V52L72 64H24L0 52Z' }, { name: 'corner-round', radius: '99px' }],
    shadows: [{ name: 'shadow-none', shadow: 'none' }, { name: 'shadow-tip', shadow: '0 2px 8px #00000080' }, { name: 'shadow-action', shadow: '0 14px 28px #000000b3' }],
    kit,
  },
}
