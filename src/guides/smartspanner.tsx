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
  name: 'MONTSERRAT',
  outline: {
    path: 'M299.6 550Q244.9 550 194.7 532.1Q144.5 514.2 117.1 486.1L137.4 446.1Q163.4 471.3 207.3 488.6Q251.2 505.8 299.6 505.8Q346 505.8 375.1 494.2Q404.3 482.6 418 462.9Q431.7 443.3 431.7 419.4Q431.7 390.6 415.2 373Q398.7 355.5 372 345.3Q345.3 335.1 313 327.4Q280.7 319.7 248.4 310.9Q216.1 302.1 189 287.4Q162 272.6 145.5 248.4Q129 224.2 129 184.8Q129 148.3 148.3 117.8Q167.6 87.2 207.7 68.6Q247.7 50 310.2 50Q351.6 50 392.3 61.6Q433.1 73.2 462.6 93.5L445 135Q413.4 113.9 377.9 104.1Q342.5 94.2 309.5 94.2Q265.2 94.2 236.4 106.2Q207.7 118.1 194 138.1Q180.3 158.1 180.3 183.4Q180.3 212.2 196.8 229.8Q213.3 247.3 240.3 257.2Q267.3 267 299.6 274.7Q332 282.4 363.9 291.6Q395.9 300.7 422.9 315.1Q449.9 329.5 466.4 353.4Q482.9 377.2 482.9 415.9Q482.9 451.7 463.3 482.2Q443.6 512.8 403.2 531.4Q362.9 550 299.6 550Z',
    points: [[300, 550], [117, 486], [432, 419], [129, 185], [310, 50], [463, 94]],
  },
  large: [{ text: 'M', weight: 400, size: 330 }, { text: 'A', weight: 400, x: 236, y: 420, size: 540 }, { text: 'R', weight: 400, color: 'signal' }, { text: 'T', weight: 700, x: 200, y: 262, size: 360 }],
  weights: [['Regular', 400], ['Medium', 500], ['Bold', 700]],
  sample: 'e',
  brand: 'SMART',
  letters: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  accents: 'ÁÃÇÉÑØŒßæü',
  signs: '&@§©®«»¿¡%#±µ¼½¾¶£€$*!?{}/=+÷×¥ª()[]<>',
  phrase: 'MAINTENANCE 6172',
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
        <g fontFamily={font} fontWeight="500" fontSize="13" fill={black} textAnchor="middle">{['27/05', '28/05', '29/05', '30/05', '31/05', '01/06', '02/06'].map((day, index) => <text key={day} x={days[index]} y="200">{day}</text>)}</g>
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
    title: { name: 'Montserrat', family: font, credit: 'Julieta Ulanovsky' },
    mosaic,
    sizes: { xxl: 96, xl: 72, l: 48, m: 32, s: 20, xs: 14 },
    weights: { regular: 400, medium: 500, bold: 700 },
    styles: [
      { size: 'xxl', weight: 'bold', text: '6172 tasks', short: 'Control' },
      { size: 'xl', weight: 'regular', text: 'Take control', short: 'Take control' },
      { size: 'l', weight: 'bold', text: 'Preventative maintenance', short: 'Maintenance' },
      { size: 'm', weight: 'medium', text: 'Gear up your maintenance team', short: 'Gear up your team' },
      { size: 's', weight: 'regular', text: 'Repair Drive Belt, 11.5 hours', short: 'Repair Drive Belt, 11.5 hours' },
      { size: 'xs', weight: 'medium', text: 'Tasks, spare parts and assets', short: 'Tasks, spare parts and assets' },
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
