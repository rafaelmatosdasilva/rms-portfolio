import { badge, button, connection, dial, field, moment, nav, number, row, scale, stepper, tabs } from '../matrix-parts'
import { Dial } from '../AtomReels'
import { Temperature } from '../BusinessKit'
import { card, center, detail, turned } from './osm-textures'
import type { Mosaic } from '../TypeMosaic'
import type { Kit } from '../ComponentKit'
import type { State } from '../StateCard'
import type { Guide } from '../StyleGuide'

/** The colours in Mode Dark, as on the rest of the site. Only the colours at the top show Mode Light too. */
const red = '#ff4747'
const raised = '#1d1616'
const black = '#120d0d'
const light = '#fafafa'

/** Chevin is a paid font. Until its web files are here, the closest free one stands in for it. */
const [title, text] = ["Chevin, 'M PLUS Rounded 1c'", 'Roboto']

/** The scale of the machine app, from cold to hot. */
const heat = ['#4baff5', '#7683b8', '#a0577a', '#cb2c3d', red]

/** Only thin and light. The outline is of M PLUS Rounded, until the files of Chevin arrive. */
const mosaic: Mosaic = {
  arrangement: 'left',
  outline: {
    path: 'M451 484.7Q396.7 550 300 550Q203.3 550 149 484.7Q94.7 419.3 94.7 300Q94.7 180.7 149 115.3Q203.3 50 300 50Q396.7 50 451 115.3Q505.3 180.7 505.3 300Q505.3 419.3 451 484.7ZM427.3 135.3Q382.7 78.7 300 78.7Q217.3 78.7 172.7 135.3Q128 192 128 300Q128 408 172.7 464.7Q217.3 521.3 300 521.3Q382.7 521.3 427.3 464.7Q472 408 472 300Q472 192 427.3 135.3Z',
    points: [[300, 550], [149, 485], [95, 300], [149, 115], [300, 50], [451, 115], [505, 300], [451, 485]],
  },
  weights: [300, 300],
  brand: 'OSM',
  seed: 2,
}

/** Icons are thin lines that never close, like the lines of the logo. So is the ring around them. */
const ring = 'M40.88 14.24A19.5 19.5 0 1 1 32.29 6.35'

const icons = [
  { name: 'play', path: 'M20 21.5V17L31 24L20 31V26.5' },
  { name: 'list', path: 'M16.5 18.5H31.5M16.5 24H31.5M16.5 29.5H31.5' },
  { name: 'price', path: 'M24 13.5V34.5M29 19a5 4 0 0 0 -5 -2.5h-1a3.7 3.7 0 0 0 0 7.5h2a3.7 3.7 0 0 1 0 7.5h-1a5 4 0 0 1 -5 -2.5' },
  { name: 'quality', path: 'M24 13.8L26.8 20.9L34.5 21.4L28.6 26.3L30.5 33.7L24 29.6L17.5 33.7L19.4 26.3L13.5 21.4L19 21' },
  { name: 'safety', path: 'M28.5 13.5L33 15V18A22.5 22.5 0 0 1 24 36A22.5 22.5 0 0 1 15 18V15L24 12M24 19.5V28.5M19.5 24H28.5' },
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

/** The pills and the font are from the site. The shadows, the lines below the fields and the readings are from the app for the machines. */
const wear = [red, '#fa6c00', '#ffd700', '#80cb00', '#00be00']
const board = { label: ['Electric board', 'temperature'], unit: 'ºC', scale: heat, action: 'Stop', icon: 'heat', title: 'High Temperature', message: ['Please let your machine cool down', 'to 50ºC before restart.'] } satisfies Partial<State>
const filter = { label: ['Filter', 'condition'], unit: '%', scale: wear, action: 'Test filter', icon: 'filter', title: 'Low Filter Condition', message: ['Please replace your filter', 'before restart.'] } satisfies Partial<State>
/** The card of the remote control app that reads a machine, as it is in the pictures of the project. */
const states: State[] = [
  { ...filter, name: 'Low filter', value: 1, at: 0, alert: true },
  { ...board, name: 'High temperature', value: 130, at: 4, alert: true },
  { ...board, name: 'Temperature', value: 12, at: 1 },
  { ...filter, name: 'Filter', value: 50, at: 2 },
]

const kit: Kit = {
  style: {
    title, text, strong: 500, uppercase: true, background: raised, surface: black, ink: light, muted: `${light}b8`, line: `${light}4d`,
    main: red, onMain: black, mainText: red,
    corners: { button: '99px', field: '3px', card: '3px' }, shadow: '0 2px 8px #00000080',
    field: 'line', arrows: 'outline', tabs: 'outline',
    menu: { background: black, ink: light, on: red, onInk: black },
    icon: { weight: 1.8, cap: 'round' },
  },
  words: {
    primary: 'Contact us', secondary: 'Know more', link: { name: 'Watch video', icon: 'play' },
    select: { label: 'Machine', value: 'Veloster A1' }, search: { label: 'Products', value: 'Explore catalog' }, stepper: { label: 'Speed', value: '43' },
    tabs: ['Machines', 'Hammers', 'Spare parts'], tag: 'October, 2013', count: '2', tip: { title: '28 M/S', note: 'Speed' },
    menu: [{ name: 'Discovery', icon: 'discovery' }, { name: 'Manual', icon: 'manual' }, { name: 'Statistics', icon: 'statistics' }, { name: 'Alarm logs', icon: 'alarm' }],
    reading: { name: 'Filter condition', value: '50%', color: '#ffd700', scale: [red, '#fa6c00', '#ffd700', '#80cb00', '#00be00'], at: 2, action: 'Test filter' },
    rows: [{ name: 'Veloster A1', note: 'Connected', color: '#00be00' }, { name: 'Veloster 2000', note: 'Yesterday, 12:49', color: `${light}8c` }, { name: 'Veloster 3000', note: 'Other machines', color: `${light}8c` }],
  },
  business: <Temperature name="Electric board temperature" scale={heat} now={{ value: '12ºC', note: 'Now', at: 1 }} limit={{ value: '130ºC', note: 'High temperature', at: 4 }} />,
}

export const osmGuide: Guide = {
  project: 'OSM',
  // The corner of the flags on the company history, 7 on a height of 48.
  look: { radius: 7 },
  colors: [
    { token: '--osm-vital-red', light: '#f50000', dark: red, pantone: '485', cmyk: '0 100 100 0' },
    { token: '--osm-metal-black', light: black, dark: raised, pantone: 'Black 6', cmyk: '60 30 30 100' },
    { token: '--osm-tertiary', light, dark: black },
  ],
  others: ['#4baff5', '#7683b8', '#a0577a', '#cb2c3d', '#fa6c00', '#ffd700', '#80cb00', '#00be00'],
  type: {
    background: raised,
    title: { name: 'Chevin', family: title, credit: 'Nick Cooke' },
    text: { name: 'Roboto', family: text },
    mosaic,
    sizes: { xxl: 120, xl: 80, l: 56, m: 28, s: 18, xs: 14 },
    weights: { thin: 100, light: 300, regular: 400, medium: 500 },
    word: { text: 'HAMMER', width: 3.93 },
    styles: [
      { size: 'xxl', weight: 'thin' },
      { size: 'xl', weight: 'light' },
      { size: 'l', weight: 'thin' },
      { size: 'm', weight: 'regular' },
      { size: 's', weight: 'regular' },
      { size: 'xs', weight: 'medium' },
    ],
  },
  icon: 'safety',
  iconSize: 40.5,
  iconLines: { squares: 1, x: [-6, 0, 6], y: [0], circles: [[0, 0, 13], [-9, -4, 15], [9, -4, 15]] },
  ring,
  iconBackground: black,
  traits: { stroke: 'thin', ends: 'round', corners: 'round' },
  callouts: { stroke: { is: 'open', at: [[32.29, 6.35], [40.88, 14.24]] }, ends: { at: [24, 12], to: [12.6, 1.8] }, corners: { at: [24, 36], to: [33.6, 45] } },
  icons,
  reels: { brand: 'osm', words: { title: 'Speed', value: '43', action: 'Automatic', option: 'Power', count: 28, list: ['Manual', 'Statistics', 'Discovery'], chart: <Dial /> } },
  specimen: { states },
  textures: {
    label: 'The lines of the covers and the cards, next to a worker with a drill and a pneumatic hammer in red',
    textures: [
      { fill: black, ink: light, pattern: detail },
      '/assets/textures/osm-worker.webp',
      { fill: light, ink: black, pattern: center },
      '/assets/textures/osm-hammer.webp',
      '/assets/textures/osm-parts.webp',
      { fill: red, ink: light, pattern: card },
      '/assets/textures/osm-remote.webp',
      { fill: '#f50000', ink: light, pattern: turned },
    ],
  },
  matrix: {
    icon: 'manual',
    rows: [
      { from: 'corner', parts: [tabs('Manual', 'Automatic'), stepper('43'), moment('Spyder launch', ['2012', '2016'])] },
      { from: 'icon', parts: [badge('manual', 'Manual control'), nav('manual', 'statistics', 'discovery', 'alarm'), connection('manual', 'Veloster A1', 'Connected', '#00be00')] },
      { from: 'colour', parts: [button('TEST FILTER'), scale(heat, 4), dial('43', .68)] },
      { from: 'type', parts: [number('130ºC'), row('Session', '17:43'), field('Catalog')] },
    ],
  },
  components: {
    corners: [{ name: 'corner-card', radius: '20px' }, { name: 'corner-flag', radius: '10px' }, { name: 'corner-round', radius: '99px' }],
    shadows: [{ name: 'shadow-none', shadow: 'none' }, { name: 'shadow-card', shadow: '0 2px 8px #00000080' }, { name: 'shadow-alert', shadow: '0 14px 28px #000000b3' }],
    kit,
  },
}
