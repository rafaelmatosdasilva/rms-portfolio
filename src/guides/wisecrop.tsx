import IconSheet from '../IconSheet'
import crops from '../motion/wisecrop-crops.svg?raw'
import monitoring from '../motion/wisecrop-monitoring.svg?raw'
import weather from '../motion/wisecrop-weather.svg?raw'
import type { Guide } from '../StyleGuide'
import type { Kit } from '../ComponentKit'
import { wisecropLetter } from './letters'
import { cropsIcons, monitoringIcons, weatherIcons } from './wisecrop-icons'
import { wisecropPieces } from './wisecrop-pieces'

/** The colours in Mode Dark, as on the rest of the site. Only the colours at the top show Mode Light too. */
const green = '#2db96c'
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
  iconSize: 35.2,
  iconWeight: { line: 1.6, trim: 0 },
  iconLines: { squares: 1, x: [0], y: [0], circles: [[0, 0, 5], [0, 0, 7.5], [0, 0, 10.5]] },
  iconBackground: raised,
  traits: { stroke: 'thin', ends: 'round', corners: 'round' },
  callouts: { stroke: { is: 'closed', at: [[28.4, 17.3]] }, ends: { at: [35.88, 35.88], to: [42.4, 42.4] } },
  icons: [{ name: 'sun', path: sun }],
  gridIcons: weatherIcons.map(icon => ({ ...icon, path: '' })),
  moreIcons: <IconSheet icons={[monitoringIcons, cropsIcons]} moving={[
    { svg: weather, icons: [[215, 'Sun with rain'], [686, 'A thunderstorm'], [1150, 'Sun behind a passing cloud']] },
    { svg: monitoring, icons: [[221, 'Water filtering into the ground'], [707, 'The sun crossing a field'], [1167, 'A fan over water']] },
    { svg: crops, icons: [[250, 'Olives'], [671, 'Corn'], [1182, 'Cherries']] },
  ]} />,
  matrix: wisecropPieces,
  components: {
    corners: [{ name: 'corner-small', radius: '4px' }, { name: 'corner-card', radius: '8px' }, { name: 'corner-pill', radius: '99px' }],
    shadows: [{ name: 'shadow-none', shadow: 'none' }, { name: 'shadow-card', shadow: '0 2px 8px #00000080' }],
    kit,
  },
}
