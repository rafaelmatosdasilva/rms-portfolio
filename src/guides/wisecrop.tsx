import type { Guide } from '../StyleGuide'
import type { Kit } from '../ComponentKit'
import { wisecropLetter } from './letters'
import { cropsIcons, monitoringIcons, weatherIcons } from './wisecrop-icons'
import { wisecropPieces } from './wisecrop-pieces'

/** The colours in Mode Dark, as on the rest of the site. Only the colours at the top show Mode Light too. */
const green = '#27bb70'
const raised = '#0f1a14'
const black = '#09100c'
const light = '#f5f5f5'

const font = 'Roboto'

const kit: Kit = {
  style: {
    title: font, text: font, strong: 500, background: raised, surface: black, ink: light, muted: `${light}b8`, line: `${light}4d`,
    main: green, onMain: black, mainText: green,
    corners: { button: '4px', field: '0px', card: '8px' }, shadow: '0 2px 8px #00000080',
    field: 'line', arrows: 'outline', tabs: 'outline',
    menu: { background: black, ink: `${light}b8`, on: green, onInk: black },
    icon: { weight: 1.4, cap: 'round' },
  },
  words: {} as Kit['words'],
  business: null,
}

/** The sun: a circle with eight rays. */
const sun = `M32 24A8 8 0 0 1 16 24A8 8 0 0 1 32 24Z${Array.from({ length: 8 }, (_, index) => {
  const [x, y] = [Math.sin(index * Math.PI / 4), -Math.cos(index * Math.PI / 4)]
  return `M${(24 + x * 12).toFixed(2)} ${(24 + y * 12).toFixed(2)}L${(24 + x * 16.8).toFixed(2)} ${(24 + y * 16.8).toFixed(2)}`
}).join('')}`

/** Some icons of each family. All of them are in the sections of the page. */
const families = [...weatherIcons, ...monitoringIcons, ...cropsIcons]
const mix = [
  'sun storm sleet', 'apple', 'sprinkler', 'field',
  'pumpkin', 'tank', 'leaf water', 'snowstorm',
  'humidity', 'raspberry', 'sun overcast', 'lettuce',
  'greenhouse', 'conductivity', 'melon', 'pests',
]

const tone = (name: string) => `var(--wisecrop-${name})`

/** The patterns, each on a square of 480 and taken from the screens and the icons. */
const patterns = {
  /** The parcels on the map, with one of them chosen. */
  parcels: <>
    <path fill={green} d="M188 168L302 138L346 250L232 292Z" />
    <path fill="none" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" d="M-10 92L150 54L302 20L500 -18M150 54L188 168L302 138L346 250L232 292L188 168M302 20V138M302 138L500 86M346 250L500 214M232 292L256 386L372 356L346 250M372 356L500 330M256 386L278 500M372 356L402 500M-10 214L188 168M-10 330L232 292M108 312L134 500M-10 424L122 412L256 386M84 192L108 312M408 110L432 230M404 -6L408 110M60 76L84 192" />
  </>,
  /** The rows of a field, as in its icon. */
  rows: <path fill="currentColor" d={Array.from({ length: 9 }, (_, index) => {
    const [near, far] = [(index - 4) * 168, (index - 4) * 34]
    return `M${240 + far - 7} 0H${240 + far + 7}L${240 + near + 42} 480H${240 + near - 42}Z`
  }).join('')} />,
  /** The water of a sprinkler, in drops that go out from it. */
  water: <g stroke="currentColor" strokeWidth="15" strokeLinecap="round">
    {Array.from({ length: 7 }, (_, ring) => Array.from({ length: 15 }, (_, index) => {
      const turn = (index + (ring % 2) / 2) * Math.PI / 14
      const [x, y] = [Math.cos(turn), -Math.sin(turn)]
      const from = 76 + ring * 68
      return <path key={`${ring} ${index}`} d={`M${(240 + x * from).toFixed(1)} ${(496 + y * from).toFixed(1)}l${(x * 26).toFixed(1)} ${(y * 26).toFixed(1)}`} />
    }))}
  </g>,
  /** The scale of a nutrient in the soil, from too little to too much. */
  scale: <g strokeWidth="5" transform="rotate(-24 240 240)">
    {[-60, 120, 300].map((y, row) => ['red', 'orange', 'sun', 'primary', 'primary', 'primary', 'sun', 'orange', 'red', 'red'].map((name, index) => (
      <rect key={`${y} ${index}`} x={-130 + index * 74 - row * 37} y={y} width="62" height="128" rx="6" fill={tone(`${name}-fill`)} stroke={tone(name)} />
    )))}
  </g>,
}

export const wisecropGuide: Guide = {
  project: 'Wisecrop',
  look: { radius: 4 },
  // The light green is measured on the photos of the results and the others on the screens, so there is no Pantone or CMYK.
  colors: [
    { token: '--wisecrop-primary', light: '#21a257', dark: green },
    { token: '--wisecrop-secondary', light: '#001100', dark: raised },
    { token: '--wisecrop-tertiary', light, dark: black },
  ],
  /** The colours of the data and of the icons, each with its token. */
  others: ['sun', 'orange', 'red', 'berry', 'soil', 'mist', 'water', 'rain'].map(name => `var(--wisecrop-${name})`),
  type: {
    background: raised,
    title: { name: font, family: font, credit: 'Christian Robertson' },
    mosaic: { arrangement: 'right', letter: wisecropLetter, weights: [500, 400], brand: 'Wisecrop', seed: 12 },
    sizes: { xxl: 56, xl: 34, l: 24, m: 20, s: 16 },
    weights: { light: 300, regular: 400, medium: 500 },
    word: { text: 'Harvest', width: 3.36 },
    styles: [
      { size: 'xxl', weight: 'medium' },
      { size: 'xl', weight: 'light' },
      { size: 'l', weight: 'regular' },
      { size: 'm', weight: 'medium' },
      { size: 's', weight: 'regular' },
    ],
  },
  icon: 'sun',
  iconColor: 'var(--wisecrop-sun)',
  iconFill: 'var(--wisecrop-sun-fill)',
  iconSize: 35.2,
  iconWeight: { line: 1.6, trim: 0 },
  iconLines: { squares: 1, x: [0], y: [0], circles: [[0, 0, 5], [0, 0, 7.5], [0, 0, 10.5]] },
  iconBackground: raised,
  traits: { stroke: 'thin', ends: 'round', corners: 'round' },
  callouts: { stroke: { is: 'closed', at: [[28.4, 17.3]] }, ends: { at: [35.88, 35.88], to: [42.4, 42.4] } },
  icons: [{ name: 'sun', path: sun }],
  gridIcons: mix.map(name => ({ path: '', ...families.find(icon => icon.name === name)! })),
  textures: {
    label: 'The parcels of the map, the rows of a field, the water of a sprinkler, and the scale of the soil, next to photos of the field in green',
    textures: [
      { fill: '#21a257', ink: black, pattern: patterns.parcels },
      '/assets/textures/wisecrop-phone.webp',
      { fill: black, ink: '#0f3a24', pattern: patterns.rows },
      '/assets/textures/wisecrop-hands.webp',
      '/assets/textures/wisecrop-tag.webp',
      { fill: raised, ink: tone('primary'), pattern: patterns.scale },
      '/assets/textures/wisecrop-field.webp',
      { fill: green, ink: black, pattern: patterns.water },
    ],
  },
  matrix: wisecropPieces,
  components: {
    corners: [{ name: 'corner-small', radius: '4px' }, { name: 'corner-card', radius: '8px' }, { name: 'corner-pill', radius: '99px' }],
    shadows: [{ name: 'shadow-none', shadow: 'none' }, { name: 'shadow-card', shadow: '0 2px 8px #00000080' }],
    kit,
  },
}
