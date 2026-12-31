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

/** The icons of the product, drawn again as lines over the original image. */
const icons = [
  { name: 'settings', path: 'M23.9 18.8a5.2 5.2 0 1 0 0 10.4a5.2 5.2 0 1 0 0 -10.4M20.9 9.1L26.9 9.2L28.1 13.6L30.7 15.2L35 13.4L38.6 19.8L35.1 22.4L35 25.5L38.6 28.3L35 34.6L30.8 32.9L28.2 34.4L27.6 38.9L20.2 38.9L19.7 34.4L17.1 32.9L12.9 34.7L9.2 28.3L12.8 25.5L12.8 22.5L9.2 19.8L12.9 13.4L17.1 15.2L19.7 13.6Z' },
  { name: 'billing', path: 'M19.4 16.7a10.8 10.8 0 1 0 0 21.5a10.8 10.8 0 1 0 0 -21.5M18.1 9.6H40.6M18.1 15.2H40.6M27.7 20.9H40.6M30.7 26.6H40.6M29.7 32.4H40.6M19.9 38H40.6M21.4 25.7C22.7 23 16.4 22.6 16.7 25.3C16.4 27.7 22.9 26.9 21.9 30C21.2 32 15.5 32 16.7 28.7M19.2 20.9V22.6M19.2 32.7V34' },
  { name: 'dashboard', path: 'M24 8.5a15.5 15.5 0 1 0 0 31.1a15.5 15.5 0 1 0 0 -31.1M24 22.3a1.7 1.7 0 1 0 0 3.4a1.7 1.7 0 1 0 0 -3.4M23.9 24.2L33.4 12.7M23.9 16L24.1 13.6M18.8 17.9L17.2 16M16 22.7L13.6 22.3M17 28.1L14.9 29.2M21.2 31.6L20.4 33.9M26.8 31.5L27.5 33.9M30.9 28.1L33 29.2M31.9 22.7L34.3 22.3M24 23.4a0.6 0.6 0 1 0 0 1.2a0.6 0.6 0 1 0 0 -1.2' },
  { name: 'documents', path: 'M16.5 9.1V33.9H36V14.1L31.3 9.1ZM30.1 9.4V15H36M20.2 21.2H32.3M20.2 26.8H32.3M16.4 15.3H11.7V39H30.7V34.6' },
  { name: 'history', path: 'M11.9 26.3V23.8A14.8 14.8 0 1 1 16.1 34.4M6.4 21.1L11.9 26.7L17.3 21.1M25.9 16.8V25.2L31.4 30.2' },
  { name: 'stock', path: 'M10.2 9.4H17V32.2M16.2 32.2a3.3 3.3 0 1 0 0 6.5a3.3 3.3 0 1 0 0 -6.5M20.1 34.6H32.6L36.7 38.8M21.8 20.4H30.8V29.4H21.8ZM22.1 12.8H25.2V15.9H22.1ZM29.3 16.2H32' },
  { name: 'assets', path: 'M10.4 12.2C13.1 8.6 15.9 8.7 18.2 11.4C20.6 15.6 24.6 15.4 26.7 11.6C29.5 8.2 32.5 9 34.6 12.3M11 38.6V21.5L22.1 26.5V21.4L31.5 25.3V15.7H37.5V38.6ZM15 33.4H18M20.6 33.4H23.6' },
  { name: 'procedures', path: 'M20 12.1H11V39.5H37V12.1H28M20.7 8.6H27.3V14H20.8ZM16.9 21H31.1M16.9 26.1H31.1M16.9 31.3H31.1' },
  { name: 'contractors', path: 'M8.7 15.6H39.2V37.8H8.7ZM8.7 25H39.3M18.6 15.6A5.4 5.1 0 0 1 29.4 14.9M20.3 25V30.1H27.7V25' },
  { name: 'spare-parts', path: 'M24.9 17.2A6.3 6.3 0 1 1 29.2 21.6L21.4 29.9A6.3 6.3 0 1 1 17.2 25.6ZM29.4 17L34.6 11.6M11.3 35.8L16.9 30.1M10.7 10.4L21.2 21.1M26.4 26.2L30.9 30.8M32.5 28.8L38.6 34.9L35 38.4L29 32.3Z' },
  { name: 'inspection', path: 'M4.9 23C10.8 15.8 17.4 11.2 23.9 11.1C31 11.1 37.6 15.8 43.7 23.9C37.6 33.5 31.5 36.9 24 36.9C15.6 37 9.7 32 4.7 24.5ZM24 15.4a8.6 8.6 0 1 0 0 17.2a8.6 8.6 0 1 0 0 -17.2M27.7 23a3.3 3.3 0 1 0 0 6.6a3.3 3.3 0 1 0 0 -6.6' },
  { name: 'support', path: 'M24.1 8.5a15.5 15.5 0 1 0 0 31a15.5 15.5 0 1 0 0 -31M24.1 18.3a5.7 5.7 0 1 0 0 11.5a5.7 5.7 0 1 0 0 -11.5M20.5 10.1L22.3 17.8M27.8 9.8L25.8 18.7M20.4 38.2L22.3 30.4M27.7 38L25.9 30.1M9.5 20.2L19 22.6M9.5 27.8L19.1 25.4M38.5 20.2L29 22.6M38.6 27.8L28.9 25.4' },
  { name: 'tasks', path: 'M24 13.2a13.2 13.2 0 1 0 0 26.4a13.2 13.2 0 1 0 0 -26.4M18 8.4H30M24 8.4V13.2M33.33 17.07L35.88 14.52M24 20.4V26.4L28.8 31.2' },
  { name: 'reporting', path: 'M22.3 12.6H10.7V39.1H37.3V12.6H25.7M17.9 12.6V17H30.2V12.6M20.1 11.4H21.1V11.7A2.9 2.9 0 0 1 26.9 11.7V12.6H27.9M18.3 26.4L22.6 30.7L31.6 21.6' },
  { name: 'work-orders', path: 'M11.5 6.3V41.9M11.6 10.6H24.5V15.2H35.9L31.6 22.8L35.9 30.4H21.9V25.9H11.6' },
  { name: 'breakdown', path: 'M23.9 10.2L8.6 39.3H39.3ZM23.9 20.9V29.9M23.9 32.1V34.4' },
  { name: 'weight', path: 'M13.6 14H34.4L38.7 39.3H9.3ZM20 12.8A3.7 4.1 0 0 1 28 13.5M19 21.1V32.2M23.7 21.1V32.2M26.8 25a3.1 3.1 0 1 0 0 6.1a3.1 3.1 0 1 0 0 -6.1' },
  { name: 'readings', path: 'M12 9.2H17.9V19.3H12ZM15 19.6V40M23.9 8V23.9M21 25.1H26.9V35.1H21ZM23.9 36.2V40M32.9 8V11.8M30 12.9H35.9V22.9H30ZM32.9 24.1V40' },
]

const days = [58, 130, 202, 274, 346, 418, 490]
const line = (values: number[]) => values.map((y, index) => `${index ? 'L' : 'M'}${days[index]} ${y}`).join('')
const [completed, created] = [[150, 114, 54, 64, 94, 114, 73], [158, 132, 140, 132, 154, 146, 106]]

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
    sizes: { xxl: 64, xl: 48, l: 32, m: 24, s: 16, xs: 12 },
    weights: { medium: 500, bold: 700 },
    styles: [
      { size: 'xxl', weight: 'bold', text: 'Control', width: 3.72 },
      { size: 'xl', weight: 'bold', text: 'Take control', width: 6.26 },
      { size: 'l', weight: 'bold', text: 'Maintenance', width: 6.61 },
      { size: 'm', weight: 'bold', text: 'Gear up your team', width: 9.37 },
      { size: 's', weight: 'medium', text: 'Repair Drive Belt, 11.5 hours' },
      { size: 'xs', weight: 'medium', text: 'Tasks, spare parts and assets' },
    ],
  },
  icon: 'tasks',
  iconLines: { squares: 2, x: [0], y: [-13], circles: [[0, 2, 11]] },
  iconBackground: black,
  iconColor: yellow,
  traits: { stroke: 'regular', ends: 'square', corners: 'square' },
  callouts: { stroke: { is: 'closed', at: [[16.5, 15.54]] }, ends: { at: [35.88, 14.52], to: [39.5, 11.5] } },
  icons,
  components: {
    feature,
    corners: [{ name: 'corner-none', radius: '0' }, { name: 'corner-cut', path: 'M0 12L24 0H72L96 12V52L72 64H24L0 52Z' }, { name: 'corner-round', radius: '99px' }],
    shadows: [{ name: 'shadow-none', shadow: 'none' }, { name: 'shadow-tip', shadow: '0 2px 8px #00000080' }, { name: 'shadow-action', shadow: '0 14px 28px #000000b3' }],
    kit,
  },
}
