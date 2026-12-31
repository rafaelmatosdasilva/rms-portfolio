import { osmLines } from '../logos/Osm'
import type { Kit } from '../ComponentKit'
import { Token, type Guide } from '../StyleGuide'

const red = '#f50000'
const black = '#120d0d'
const white = '#fafafa'

/** Chevin is a paid font. Until its web files are here, the closest free one stands in for it. */
const [title, text] = ["Chevin, 'M PLUS Rounded 1c'", 'Roboto']

const boxes = (
  <svg viewBox="0 0 160 152" role="img" aria-label="Three corners, from almost square to fully round">
    <g fill="none" stroke={black} strokeWidth="4">
      {[2, 7, 19].map((radius, index) => <rect key={radius} x="16" y={4 + index * 52} width="128" height="40" rx={radius} />)}
    </g>
  </svg>
)

const layers = (
  <svg viewBox="0 0 160 152" role="img" aria-label="A flat card and a card with a soft shadow">
    <rect x="14" y="10" width="88" height="88" fill="#fff" />
    <rect x="58" y="54" width="88" height="88" rx="3" fill="#fff" className="guide-shadow" />
  </svg>
)

/** The scale of the machine app, from cold to hot. */
const heat = ['#4baff5', '#7683b8', '#a0577a', '#cb2c3d', red]

/** Icons are thin lines that never close, like the lines of the logo. So is the ring around them. */
const ring = 'M41.3 14A20 20 0 1 1 32.5 5.9'

const icons = [
  { name: 'play', path: 'M20 21.5V17L31 24L20 31V26.5' },
  { name: 'list', path: 'M16.5 18.5H31.5M16.5 24H31.5M16.5 29.5H31.5' },
  { name: 'price', path: 'M24 13.5V34.5M29 19a5 4 0 0 0 -5 -2.5h-1a3.7 3.7 0 0 0 0 7.5h2a3.7 3.7 0 0 1 0 7.5h-1a5 4 0 0 1 -5 -2.5' },
  { name: 'quality', path: 'M24 13.8L26.8 20.9L34.5 21.4L28.6 26.3L30.5 33.7L24 29.6L17.5 33.7L19.4 26.3L13.5 21.4L19 21' },
  { name: 'safety', path: 'M28 14.3L33 16V24c0 5.5 -4 9 -9 11c-5 -2 -9 -5.5 -9 -11V16L24 13M24 19.5v8M20 23.5h8' },
  { name: 'quiet', path: 'M24 20.5V16L18 21H14V27H18L24 32V27.5M28.5 21l5.5 6M34 21l-5.5 6' },
  { name: 'treatment', path: 'M24 12.5c1 5 8 8 8 14.5a8 8 0 0 1 -16 0c0 -4 2 -6 4 -8c0 3 1 4 2 4.5c1 -1.5 1.6 -3 1.9 -4.7' },
  { name: 'cnc', path: 'M20 19V22.5L24 28.5L28 22.5V12.5H20V15M23.5 18H28M15.5 33.5h17' },
  { name: 'alarm', path: 'M17 29.5c1.5 -2 2 -4 2 -7a5 5 0 0 1 10 0c0 3 .5 5 2 7H21.5M22 32.5a2.2 2.2 0 0 0 4 0M24 15v2.5' },
  { name: 'statistics', path: 'M15.5 32.5h17M18 28.5v-5M24 28.5v-12M30 28.5v-8' },
  { name: 'discovery', path: 'M31.4 15.2A11.5 11.5 0 1 0 35 20.5M26 26l-6.5 2.5l2.5 -6.5l6.5 -2.5l-1.4 3.6' },
  { name: 'manual', path: 'M24 13.5v21M13.5 24h21M21 16.5l3 -3l3 3M21 31.5l3 3l3 -3M16.5 21l-3 3l3 3M31.5 21l3 3l-3 3' },
  { name: 'heat', path: 'M26.5 21V15.5a2.5 2.5 0 0 0 -5 0V26.5a5 5 0 1 0 5 0v-2M31 16.5h2.5M31 20.5h2.5', signal: true },
  { name: 'signal', path: 'M14.5 21.5a13.5 13.5 0 0 1 19 0M18.5 26a8 8 0 0 1 11 0M24 31h.01', signal: true },
  { name: 'stop', path: 'M18.5 29.5v-4.5a5.5 5.5 0 0 1 11 0v4.5M15.5 32h17M24 13.5v2.5M14.5 17.5l2 2M33.5 17.5l-2 2', signal: true },
  { name: 'filter', path: 'M22 17H33L26 25V32L22 30V25L15 17H18', signal: true },
]

const iconPath = (name: string) => icons.find(icon => icon.name === name)!.path

/** The mark in outline over its own curves, repeated outwards like on the brand material. */
const brand = (
  <svg viewBox="290 250 1280 560" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Outline of the OSM mark over the curves it is built from">
    <mask id="osm-outline" maskUnits="userSpaceOnUse" x="290" y="250" width="1280" height="560">
      {([['#fff', 25], ['#000', 19]] as const).map(([color, width]) => <g key={color} fill="none" stroke={color} strokeWidth={width} strokeLinejoin="round">{osmLines.map(line => <path key={line} d={line} />)}</g>)}
    </mask>
    <g fill="none" stroke="#fff" strokeOpacity=".34" strokeWidth="3">
      {[34, 68, 102, 204, 238, 272, 306, 340, 374, 408].map(radius => <path key={radius} d={`M${583.5 - radius} 900V540A${radius} ${radius} 0 0 1 ${583.5 + radius} 540V900`} />)}
      {[34, 68, 102, 136, 170, 204, 238, 272, 306, 340].map(radius => <path key={radius} d={`M${1278 - radius} 160V540A${radius} ${radius} 0 0 0 ${1278 + radius} 540V160`} />)}
    </g>
    <g fill="none" stroke={red} strokeWidth="25">{osmLines.map(line => <path key={line} d={line} />)}</g>
    <rect x="290" y="250" width="1280" height="560" fill="#fff" mask="url(#osm-outline)" />
  </svg>
)

/** The pills and the font are from the site. The shadows, the lines below the fields and the readings are from the app for the machines. */
const kit: Kit = {
  style: {
    title, text, strong: 500, uppercase: true, background: '#f5f5f5', surface: '#ffffff', ink: '#2e2828', muted: '#6b6462', line: '#cfcbc8',
    main: red, onMain: '#ffffff', mainText: '#d40000',
    corners: { button: '99px', field: '3px', card: '3px' }, shadow: '0 1px 5px #00000038',
    field: 'line', arrows: 'outline', tabs: 'outline',
    menu: { background: '#ffffff', ink: '#2e2828', on: red, onInk: '#ffffff' },
    icon: { weight: 1.8, cap: 'round' },
  },
  words: {
    primary: 'Contact us', secondary: 'Know more', link: { name: 'Watch video', icon: 'play' },
    select: { label: 'Machine', value: 'Veloster A1' }, search: { label: 'Products', value: 'Explore catalog' }, stepper: { label: 'Speed', value: '43' },
    tabs: ['Machines', 'Hammers', 'Spare parts'], tag: 'October, 2013', count: '2', tip: { title: '28 M/S', note: 'Speed' },
    menu: [{ name: 'Discovery', icon: 'discovery' }, { name: 'Manual', icon: 'manual' }, { name: 'Statistics', icon: 'statistics' }, { name: 'Alarm logs', icon: 'alarm' }],
    reading: { name: 'Electric board temperature', value: '12ºC', color: '#6673ad', scale: heat, at: 1, action: 'Stop' },
    rows: [{ name: 'Veloster A1', note: 'Connected', color: '#00be00' }, { name: 'Veloster 2000', note: 'Yesterday, 12:49', color: '#cfcbc8' }, { name: 'Veloster 3000', note: 'Other machines', color: '#cfcbc8' }],
  },
}

/** How the site presents a family of products. */
const feature = (
  <div className="guide-card osm-card" style={{ fontFamily: text }}>
    <div className="osm-card-image"><img src="/assets/optimized/c1ede1e1ce5ca3299905dba71baf5c932e3f4546.webp" alt="Two OSM hammers on red" loading="lazy" decoding="async" /><Token>--osm-vital-red</Token></div>
    <p className="osm-card-title" style={{ fontFamily: title }}>Hammers<Token>type-display</Token></p>
    <p>High quality and performance.</p>
    <div className="osm-card-icons">
      {['quality', 'treatment', 'quiet'].map(name => <svg key={name} viewBox="0 0 48 48" aria-hidden><path d={ring + iconPath(name)} /></svg>)}
      <Token>icon-thin</Token>
    </div>
    <div className="osm-card-actions">
      <span>Know more</span>
      <svg viewBox="0 0 48 48" aria-hidden><circle cx="24" cy="24" r="22" /><path d="M27 16L19 24L27 32" /></svg>
      <svg viewBox="0 0 48 48" aria-hidden><circle cx="24" cy="24" r="22" /><path d="M21 16L29 24L21 32" /></svg>
      <Token>corner-round</Token>
    </div>
  </div>
)

export const osmGuide: Guide = {
  project: 'OSM',
  // The corner of the flags on the company history, 7 on a height of 48.
  look: { radius: 7 },
  colors: [
    { token: '--osm-vital-red', light: red, dark: '#ff4747', pantone: '485', cmyk: '0 100 100 0' },
    { token: '--osm-metal-black', light: black, dark: '#1d1616', pantone: 'Black 6', cmyk: '60 30 30 100' },
    { token: '--osm-tertiary', light: white, dark: '#120d0d' },
  ],
  others: ['#4baff5', '#00be00', '#80cb00', '#ffd700', '#fa6c00', '#cb2c3d'],
  type: {
    background: white,
    title: { name: 'Chevin', family: title, credit: 'Nick Cooke, G-Type' },
    text: { name: 'Roboto', family: text },
    // Everything here is on the site or in the machine app: the claim, the products, the MC13 hammer's figures and the company's history.
    lines: [
      { align: 'start', drift: 3, phrases: [{ text: 'The Art of', size: 17, weight: 100 }] },
      { align: 'end', drift: -2, phrases: [{ text: 'Engineering', size: 17, weight: 800, color: 'signal' }] },
      { align: 'between', drift: 0, phrases: [{ text: '1500', size: 26, weight: 100, counts: true }, { text: 'impacts per minute', size: 5.4, weight: 500, color: 'signal' }] },
      { align: 'between', drift: 2, phrases: [{ text: 'For super sized productions.', size: 2.6, weight: 400, color: 'note', font: 'text' }, { text: 'Spyder', size: 16, weight: 800 }] },
      { align: 'between', drift: 0, phrases: [{ text: 'Ø24x74mm', size: 8, weight: 300, color: 'signal' }, { text: '42.5mm', size: 8, weight: 500 }, { text: '13kg', size: 8, weight: 700, color: 'signal' }] },
      { align: 'between', drift: -2, phrases: [{ text: 'MP100', size: 16, weight: 300, color: 'signal' }, { text: 'Revolutionary and best-seller.', size: 2.6, weight: 400, color: 'note', font: 'text' }] },
      { align: 'between', drift: 0, phrases: [{ text: '1988', size: 7, weight: 100 }, { text: '2004', size: 7, weight: 300 }, { text: '2012', size: 7, weight: 500 }, { text: '2014', size: 7, weight: 700 }, { text: '2016', size: 7, weight: 800, color: 'signal' }] },
      { align: 'start', drift: 0, phrases: [{ text: 'Precision.', size: 8.8, weight: 300 }, { text: 'It’s our DNA.', size: 8.8, weight: 700, color: 'signal' }] },
    ],
  },
  icon: 'safety',
  ring,
  iconBackground: black,
  traits: { stroke: 'thin', outline: 'open', ends: 'round', corners: 'round' },
  icons,
  shapes: [
    { drawing: brand, bleed: true, background: red, span: 6 },
    { drawing: boxes, names: ['corner-card', 'corner-flag', 'corner-round'], background: '#ffffff', span: 3 },
    { drawing: layers, names: ['shadow-none', 'shadow-card'], background: '#ececea', span: 3 },
  ],
  feature: { drawing: feature, background: '#ececea', kit },
}
