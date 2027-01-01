import { BarChart } from '../BusinessKit'
import LoadingLogo from '../LoadingLogo'
import { icons } from './eco-icons'
import { ecoPieces } from './eco-pieces'
import { echoes, specimen } from './eco-specimen'
import type { Mosaic } from '../TypeMosaic'
import type { Kit } from '../ComponentKit'
import type { Guide } from '../StyleGuide'

/** The colours in Mode Dark, as on the rest of the site. Only the colours at the top show Mode Light too. */
const green = '#18d818'
const raised = '#0f150f'
const black = '#090c09'
const light = '#f5f5f5'
const red = '#df0303'
const gain = '#03a303'

const font = 'Fira Sans'

/** Imports of Port wine in 2016, in thousands of euros, as in an article of the product. */
const imports = [79, 42, 40, 30, 29, 13, 12, 12, 5.7, 4.5].map((value, index) => ({ label: ['FR', 'UK', 'NL', 'US', 'BE', 'DK', 'CA', 'DE', 'ES', 'CH'][index], value }))

/** The words of the product, on the same tiles as every project. */
const mosaic: Mosaic = {
  arrangement: 'left',
  outline: {
    path: 'M443.6 50L433.5 120.9L249 120.9L249 260.6L409.6 260.6L409.6 331.5L249 331.5L249 478.4L446.5 478.4L446.5 550L153.5 550L153.5 50Z',
    points: [[444, 50], [434, 121], [249, 121], [249, 261], [410, 261], [410, 332], [249, 332], [249, 478], [447, 478], [447, 550], [154, 550], [154, 50]],
  },
  weights: [500, 400],
  brand: 'ECO',
  seed: 5,
}

/** Small round corners, outlined tabs and pills, as in the product. */
const kit: Kit = {
  style: {
    title: font, text: font, strong: 500, background: raised, surface: black, ink: light, muted: `${light}b8`, line: `${light}4d`,
    main: green, onMain: black, mainText: green,
    corners: { button: '8px', field: '8px', card: '8px' }, shadow: '0 2px 8px #00000080',
    field: 'box', arrows: 'outline', tabs: 'outline',
    menu: { background: black, ink: `${light}b8`, on: green, onInk: black },
    icon: { weight: 2.6, cap: 'round' },
  },
  words: {
    primary: 'Subscrever', secondary: 'Partilhar', link: { name: 'Ver Perfil', icon: 'open' },
    select: { label: 'Mercado', value: 'PSI 20' }, search: { label: 'Pesquisar', value: 'Empresas' }, stepper: { label: 'Alertas', value: '5' },
    tabs: ['Autores', 'Empresas', 'Explicadores'], tag: 'Web Summit', count: '5', tip: { title: '2,554€', note: 'Ter, 15 Nov 2016' },
    menu: [{ name: 'Destaques', icon: 'highlights' }, { name: 'Mercados', icon: 'markets' }, { name: 'Explorar', icon: 'explore' }, { name: 'Perfil', icon: 'profile' }],
    reading: { name: 'EDP Renováveis', value: '6,31€', color: green, scale: ['#2a0701', red, gain, green], at: 3, action: 'Ver mais' },
    rows: [{ name: 'NOS SGPS SA', note: '5,433€', color: gain }, { name: 'Sonae SGPS SA', note: '0,822€', color: gain }, { name: 'Galp Energia', note: '13,62€', color: red }],
  },
  business: <BarChart name="Vinho do Porto, importação em 2016" unit="k€" bars={imports} steps={[20, 40, 60, 80]} picked={8} tip={{ title: '5.739€', note: 'Espanha' }} />,
}

export const ecoGuide: Guide = {
  project: 'ECO',
  look: { radius: 8 },
  // The light colours are measured on the screens of the product. A website only, so no Pantone or CMYK.
  colors: [
    { token: '--eco-primary', light: '#00ab00', dark: green },
    { token: '--eco-secondary', light: black, dark: raised },
    { token: '--eco-tertiary', light, dark: black },
  ],
  /** The greens, the reds of the losses and the grey, all from the screens and the layouts. */
  others: ['#00d815', gain, '#012702', '#1f3a00', '#2a0701', '#520000', red, '#636363'],
  type: {
    background: raised,
    title: { name: 'Fira Sans', family: font, credit: 'Erik Spiekermann, Ralph du Carrois' },
    mosaic,
    sizes: { xxl: 72, xl: 56, l: 34, m: 26, s: 18 },
    weights: { regular: 400, medium: 500 },
    word: { text: 'Markets', width: 3.51 },
    styles: [
      { size: 'xxl', weight: 'medium' },
      { size: 'xl', weight: 'medium' },
      { size: 'l', weight: 'medium' },
      { size: 'm', weight: 'regular' },
      { size: 's', weight: 'regular' },
    ],
  },
  icon: 'eurozone',
  iconSize: 36,
  iconLines: { squares: 1, x: [0], y: [-1, 1], circles: [[1, 0, 4], [0, 0, 7]] },
  iconBackground: black,
  traits: { stroke: 'regular', ends: 'round', corners: 'round' },
  callouts: { stroke: { is: 'closed', at: [[26.4, 14.4]] }, ends: { at: [32.82, 31.13], to: [41.6, 39.9] } },
  icons,
  specimen,
  textures: {
    label: 'The rings of the symbol, like an echo out of a corner, next to people who speak at events in green',
    textures: [
      { fill: light, ink: '#0d0d0d1a', pattern: echoes.one },
      '/assets/textures/eco-speaker.webp',
      { fill: green, ink: '#00ab00', pattern: echoes.two },
      '/assets/textures/eco-talk.webp',
      '/assets/textures/eco-answer.webp',
      { fill: '#012702', ink: green, pattern: echoes.four },
      '/assets/textures/eco-panel.webp',
      { fill: black, ink: '#012702', pattern: echoes.three },
    ],
  },
  matrix: ecoPieces,
  components: {
    corners: [{ name: 'corner-small', radius: '6px' }, { name: 'corner-card', radius: '8px' }, { name: 'corner-pill', radius: '99px' }],
    shadows: [{ name: 'shadow-none', shadow: 'none' }, { name: 'shadow-card', shadow: '0 2px 8px #00000080' }, { name: 'shadow-tip', shadow: '0 14px 28px #000000b3' }],
    kit,
  },
  closing: <LoadingLogo label="Logo loading animation" className="w-full opacity-88" />,
}
