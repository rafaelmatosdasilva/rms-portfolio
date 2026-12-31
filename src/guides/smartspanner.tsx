import { symbol } from '../logos/Smartspanner'
import type { Kit } from '../ComponentKit'
import { Token, type Guide } from '../StyleGuide'

const yellow = '#f5af00'
const cream = '#fef9eb'
const black = '#16140d'
const bright = '#ffd900'
const grey = '#808080'

const font = 'Montserrat'

/** The mark in outline over the lines it is built from. They all lean by the same angle, which is the angle of its cuts. */
const brand = (
  <svg viewBox="220 170 1480 756" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Outline of the Smartspanner mark over the leaning lines it is built from">
    <g fill="none" stroke="#fff" strokeOpacity=".22" strokeWidth="2.5">
      {[777.6, 846.1, 900, 961.3, 1014, 1074.8, 1142.8].map(x => <path key={x} d={`M${x} 0V1080`} />)}
      {[128, 180, 252, 324, 396, 468, 523, 576, 629, 699, 751, 823].map(y => <path key={y} d={`M0 ${y - 251.6}L1920 ${y + 506.8}`} />)}
    </g>
    <path d={symbol} fill={black} stroke={yellow} strokeWidth="5" strokeLinejoin="miter" />
  </svg>
)

const boxes = (
  <svg viewBox="0 0 160 152" role="img" aria-label="A straight corner, a shape with the leaning cuts of the mark, and a hatched area">
    <pattern id="smart-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V8" stroke={yellow} strokeWidth="3" /></pattern>
    <g fill="none" stroke={black} strokeWidth="4">
      <path d="M16 4H144V44H16Z" />
      <path d="M16 65L40 55H120L144 65V87L120 97H40L16 87Z" />
      <path d="M16 108H144V148H16Z" fill="url(#smart-hatch)" stroke={yellow} />
    </g>
  </svg>
)

const layers = (
  <svg viewBox="0 0 160 152" role="img" aria-label="A flat field with a yellow line, and a round button with a soft shadow">
    <path d="M12 22H124V62H12Z" fill="#fff" stroke={yellow} strokeWidth="3" />
    <circle cx="112" cy="106" r="30" fill={yellow} className="guide-shadow" />
    <path d="M103 116V110L116 97L121 102L108 115.5Z" fill="none" stroke="#fff" strokeWidth="3" />
  </svg>
)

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

/** Straight corners, a yellow line around every field and the dark menu, as in the product. */
const kit: Kit = {
  style: {
    title: font, text: font, strong: 700, uppercase: true, background: '#ffffff', surface: '#ffffff', ink: '#2f2c26', muted: '#6b665c', line: '#d9d2bf',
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
  others: ['#31c22f', bright, '#f4a500', '#fa0201', '#8c4600', grey],
  type: {
    background: black,
    title: { name: 'Montserrat', family: font, credit: 'Julieta Ulanovsky' },
    // Everything here is on the site or in the product: its promise, the figures of its reports, a job, the plans and the way work flows.
    lines: [
      { align: 'start', drift: 3, phrases: [{ text: 'TAKE CONTROL', size: 10.5, weight: 400 }] },
      { align: 'end', drift: -2, phrases: [{ text: 'OF PREVENTATIVE', size: 9.6, weight: 700, color: 'signal' }] },
      { align: 'start', drift: 2, phrases: [{ text: 'MAINTENANCE', size: 11.8, weight: 400 }] },
      { align: 'between', drift: 0, phrases: [{ text: '6172', size: 24, weight: 700, color: 'signal', counts: true }, { text: 'tasks completed', size: 5.4, weight: 500 }] },
      { align: 'between', drift: -2, phrases: [{ text: 'Gear up your maintenance team', size: 2.6, weight: 500, color: 'note' }, { text: '11.5 hours', size: 11, weight: 400 }] },
      { align: 'between', drift: 0, phrases: [{ text: 'Light', size: 8.6, weight: 400 }, { text: 'Medium', size: 8.6, weight: 500 }, { text: 'Large', size: 8.6, weight: 700, color: 'signal' }] },
      { align: 'between', drift: 2, phrases: [{ text: 'Repair Drive Belt', size: 7, weight: 400 }, { text: 'Urgent', size: 7, weight: 700, color: 'signal' }] },
      { align: 'between', drift: 0, phrases: [{ text: 'Tasks', size: 7, weight: 400 }, { text: 'Spare parts', size: 7, weight: 500 }, { text: 'Assets', size: 7, weight: 700 }] },
    ],
  },
  icon: 'tasks',
  iconBackground: yellow,
  traits: { stroke: 'regular', outline: 'closed', ends: 'square', corners: 'square' },
  icons,
  shapes: [
    { drawing: brand, bleed: true, background: black, span: 6 },
    { drawing: boxes, names: ['corner-none', 'angle-mark', 'hatch-range'], background: '#ffffff', span: 3 },
    { drawing: layers, names: ['line-field', 'shadow-action'], background: cream, span: 3 },
  ],
  feature: { drawing: feature, background: '#ececea', kit },
}
