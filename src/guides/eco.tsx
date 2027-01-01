import { button, chart, headline, link, nav, player, ranges, reactions, row, search, share, topic } from '../matrix-parts'
import { BarChart } from '../BusinessKit'
import LoadingLogo from '../LoadingLogo'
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

/** The icons of the product, drawn again as lines after its screens and videos. */
const icons = [
  { name: 'banknote', path: 'M11.76 17.88L31.53 17.88A5.18 5.18 0 0 1 36.71 23.06L36.71 32.47A5.18 5.18 0 0 1 31.53 37.65L11.76 37.65A5.18 5.18 0 0 1 6.58 32.47L6.58 23.06A5.18 5.18 0 0 1 11.76 17.88ZM17.41 27.77A4.24 4.24 0 1 0 25.88 27.77A4.24 4.24 0 1 0 17.41 27.77M13.17 10.35L36.24 10.35A5.18 5.18 0 0 1 41.42 15.53L41.42 30.12' },
  { name: 'taxes', path: 'M15.97 8.5L32.03 8.5A5.52 5.52 0 0 1 37.55 14.02L37.55 37.71A1.3 1.3 0 0 1 35.38 38.68L35.2 38.52A3.26 3.26 0 0 0 30.86 38.52L30.68 38.68A3.26 3.26 0 0 1 26.35 38.68L26.17 38.52A3.26 3.26 0 0 0 21.83 38.52L21.65 38.68A3.26 3.26 0 0 1 17.32 38.68L17.14 38.52A3.26 3.26 0 0 0 12.8 38.52L12.62 38.68A1.3 1.3 0 0 1 10.45 37.71L10.45 14.02A5.52 5.52 0 0 1 15.97 8.5ZM29.02 16.53L18.98 28.57M19.48 17.53L19.49 17.53M28.52 27.57L28.53 27.57' },
  { name: 'budget', path: 'M17.16 8.5L30.84 8.5A5.01 5.01 0 0 1 35.85 13.51L35.85 34.49A5.01 5.01 0 0 1 30.84 39.5L17.16 39.5A5.01 5.01 0 0 1 12.15 34.49L12.15 13.51A5.01 5.01 0 0 1 17.16 8.5ZM20.24 13.97L27.76 13.97A2.63 2.63 0 0 1 30.38 16.6L30.38 16.82A2.63 2.63 0 0 1 27.76 19.44L20.24 19.44A2.63 2.63 0 0 1 17.62 16.82L17.62 16.6A2.63 2.63 0 0 1 20.24 13.97ZM18.07 25.82L18.08 25.82M24 25.82L24.01 25.82M29.93 25.82L29.94 25.82M18.07 33.12L18.08 33.12M24 33.12L24.01 33.12M29.93 33.12L29.94 33.12' },
  { name: 'trade-balance', path: 'M24.01 8.67L24.01 39.33M15.38 39.33L32.63 39.33M9.63 14.42L38.38 14.42M5.8 27.83L8.54 20.86A2.72 2.72 0 0 1 13.6 20.86L16.34 27.83A5.27 4.79 0 0 1 5.8 27.83ZM31.67 27.83L34.41 20.86A2.72 2.72 0 0 1 39.47 20.86L42.21 27.83A5.27 4.79 0 0 1 31.67 27.83Z' },
  { name: 'coin', path: 'M8.5 24A15.5 15.5 0 1 0 39.5 24A15.5 15.5 0 1 0 8.5 24M28.99 19.32A6.3 6.3 0 1 0 28.99 28.68M15.65 22.3L26.66 22.3M15.65 25.7L25.4 25.7' },
  { name: 'stop-loss', path: 'M7.03 9.15L16 19.92A2.33 2.33 0 0 0 19.44 20.07L22.22 17.29A2.33 2.33 0 0 1 25.64 17.42L36.73 30.37M28.24 30.37L36.73 30.37L36.73 21.88M7.03 38.85L12.33 38.85M19.23 38.85L28.77 38.85M35.67 38.85L40.97 38.85' },
  { name: 'vault', path: 'M13.58 9.04L34.42 9.04A4.99 4.99 0 0 1 39.41 14.03L39.41 30.35A4.99 4.99 0 0 1 34.42 35.33L13.58 35.33A4.99 4.99 0 0 1 8.59 30.35L8.59 14.03A4.99 4.99 0 0 1 13.58 9.04ZM17.2 22.19A6.8 6.8 0 1 0 30.8 22.19A6.8 6.8 0 1 0 17.2 22.19M24 15.39L24 19.01M24 25.36L24 28.99M17.2 22.19L20.83 22.19M27.17 22.19L30.8 22.19M14.03 35.33L14.03 38.96M33.97 35.33L33.97 38.96' },
  { name: 'maturity', path: 'M12.61 8.81L35.39 8.81M12.61 39.19L35.39 39.19M15.46 8.81L15.46 13.56C15.46 19.25 21.63 20.68 21.63 24S15.46 28.75 15.46 34.44L15.46 39.19M32.54 8.81L32.54 13.56C32.54 19.25 26.37 20.68 26.37 24S32.54 28.75 32.54 34.44L32.54 39.19M20.2 34.44L27.8 34.44' },
  { name: 'break-even', path: 'M8.58 8.58L8.58 34.12A5.3 5.3 0 0 0 13.88 39.42L39.42 39.42M13.4 34.6L21.49 26.79M26.31 22.17L37.49 11.47M13.4 27.85L20.72 25.54M27.08 23.52L37.49 20.15M20.63 24.48A3.28 3.28 0 1 0 27.18 24.48A3.28 3.28 0 1 0 20.63 24.48' },
  { name: 'central-bank', path: 'M13.67 21.53A10.33 10.33 0 0 1 34.33 21.53M24 11.2L24 8.5M9.62 21.53L38.38 21.53M14.12 21.53L14.12 34.11M20.68 26.92L20.68 34.11M27.32 26.92L27.32 34.11M33.88 21.53L33.88 34.11M11.42 34.11L36.58 34.11M8.72 39.5L39.28 39.5' },
  { name: 'gold', path: 'M20.47 9.41L27.56 9.41A2.92 2.92 0 0 1 30.36 11.52L32.3 18.19A2.92 2.92 0 0 1 29.51 21.92L18.52 21.92A2.92 2.92 0 0 1 15.73 18.19L17.67 11.52A2.92 2.92 0 0 1 20.47 9.41ZM12 25.56L17.12 25.56A2.92 2.92 0 0 1 19.92 27.7L21.93 34.89A2.92 2.92 0 0 1 19.13 38.59L9.41 38.59A2.92 2.92 0 0 1 6.67 34.68L9.25 27.49A2.92 2.92 0 0 1 12 25.56ZM30.91 25.56L36.03 25.56A2.92 2.92 0 0 1 38.78 27.49L41.36 34.68A2.92 2.92 0 0 1 38.62 38.59L28.9 38.59A2.92 2.92 0 0 1 26.1 34.89L28.11 27.7A2.92 2.92 0 0 1 30.91 25.56Z' },
  { name: 'consumer-prices', path: 'M26.45 8.5L33.86 8.5A5.64 5.64 0 0 1 39.5 14.14L39.5 21.55A5.64 5.64 0 0 1 37.85 25.54L25.54 37.85A5.64 5.64 0 0 1 17.56 37.85L10.15 30.44A5.64 5.64 0 0 1 10.15 22.46L22.46 10.15A5.64 5.64 0 0 1 26.45 8.5ZM30.27 15.68A2.05 2.05 0 1 0 34.37 15.68A2.05 2.05 0 1 0 30.27 15.68M25.39 23.1A4.51 4.51 0 1 0 25.39 29.81M15.82 25.23L23.72 25.23M15.82 27.67L22.82 27.67' },
  { name: 'crypto', path: 'M8.5 24A15.5 15.5 0 1 0 39.5 24A15.5 15.5 0 1 0 8.5 24M19.64 17.22L25.94 17.22A3.39 3.39 0 0 1 25.94 24L19.64 24M25.94 24L26.91 24A3.39 3.39 0 0 1 26.91 30.78L23.13 30.78A3.49 3.49 0 0 1 19.64 27.29L19.64 17.22M22.55 14.31L22.55 17.22M22.55 30.78L22.55 33.69' },
  { name: 'auction', path: 'M25.86 9.88L31.13 15.16A4.75 4.75 0 0 1 31.13 21.87L30.86 22.15A4.75 4.75 0 0 1 24.14 22.15L18.86 16.88A4.75 4.75 0 0 1 18.86 10.16L19.14 9.88A4.75 4.75 0 0 1 25.86 9.88ZM20.5 20.51L7.51 33.5M24.5 39.5L40.49 39.5' },
  { name: 'debt', path: 'M18.79 18.19L29.23 18.19A5.33 5.33 0 0 1 34.33 22L37.48 32.66A5.33 5.33 0 0 1 32.38 39.5L15.64 39.5A5.33 5.33 0 0 1 10.53 32.66L13.68 22A5.33 5.33 0 0 1 18.79 18.19ZM24.01 18.19A4.84 4.84 0 1 1 24.02 18.19M28.03 25.53A4.84 4.84 0 1 0 28.03 32.74M17.76 27.83L26.24 27.83M17.76 30.44L25.27 30.44' },
  { name: 'piggy-bank', path: 'M16.22 11.36L30.81 11.36C37.61 11.36 41.5 16.22 41.5 22.06C41.5 26.92 38.59 29.83 35.67 31.78L35.67 34.31A2.33 2.33 0 0 1 33.34 36.64L31.24 36.64A1.4 1.4 0 0 1 29.84 35.24L29.84 35.12A1.4 1.4 0 0 0 28.44 33.72L21.51 33.72A1.4 1.4 0 0 0 20.11 35.12L20.11 35.24A1.4 1.4 0 0 1 18.71 36.64L17.08 36.64A2.8 2.8 0 0 1 14.28 33.84L14.28 30.81C11.85 28.86 10.88 26.92 9.9 24.97L8.13 24.97A1.63 1.63 0 0 1 6.5 23.34L6.5 19.06A1.87 1.87 0 0 1 8.37 17.19L10.39 17.19C11.36 14.28 13.31 12.33 16.22 11.36M23.03 18.17L30.81 18.17M16.22 19.14L16.23 19.14' },
  { name: 'eurozone', path: 'M32.82 16.87A9.6 9.6 0 1 0 32.82 31.13M14.4 21.6H28.8M14.4 26.4H26.4M40.8 24h.01M38.55 32.4h.01M32.4 38.55h.01M24 40.8h.01M15.6 38.55h.01M9.45 32.4h.01M7.2 24h.01M9.45 15.6h.01M15.6 9.45h.01M24 7.2h.01M32.4 9.45h.01M38.55 15.6h.01' },
  { name: 'open', path: 'M24 8.5A15.5 15.5 0 1 0 24 39.5A15.5 15.5 0 1 0 24 8.5M15.77 24L32.23 24M25.94 17.7L32.23 24L25.94 30.3' },
  { name: 'markets', path: 'M6.5 35.92L16.6 21.42A2.23 2.23 0 0 1 20.05 21.16L26.41 27.83A2.23 2.23 0 0 0 29.87 27.56L40.49 12.08M29.83 13.09L40.49 12.08L41.5 22.73' },
  { name: 'favourites', path: 'M19.64 36.7L8.84 25.9A9.89 9.89 0 0 1 24.02 12.98A9.89 9.89 0 0 1 39.19 25.9L28.39 36.7A6.18 6.18 0 0 1 19.64 36.7Z' },
  { name: 'explore', path: 'M24 8.5A15.5 15.5 0 1 0 24 39.5A15.5 15.5 0 1 0 24 8.5M29.99 20L28.11 26.6A1.55 1.55 0 0 1 27.08 27.64L19.97 29.91A1.55 1.55 0 0 1 18.01 28L19.89 21.4A1.55 1.55 0 0 1 20.92 20.36L28.03 18.09A1.55 1.55 0 0 1 29.99 20Z' },
  { name: 'comment', path: 'M18.65 35.3A13.94 13.94 0 1 1 29.37 35.3L26.59 38.37A3.48 3.48 0 0 1 21.44 38.37L18.65 35.3ZM24.01 17.08L24.01 27.8M18.65 22.44L29.37 22.44' },
  { name: 'share', path: 'M16.85 16.61C13.03 16.61 11.12 18.04 11.12 21.38L11.12 26.62A12.88 12.88 0 0 0 36.88 26.62L36.88 21.38C36.88 18.04 34.97 16.61 31.15 16.61M24 29.48L24 8.5M18.75 13.75L24 8.5L29.25 13.75' },
  { name: 'highlights', path: 'M29.3 18.78A5.18 5.18 0 1 0 29.3 29.14A5.18 5.18 0 1 0 29.3 18.78M28.86 34.32A10.36 10.36 0 0 1 28.09 13.68M28.61 39.5A15.54 15.54 0 0 1 27.48 8.5' },
  { name: 'profile', path: 'M24.03 8.5A7.87 7.87 0 1 0 24.03 24.25A7.87 7.87 0 1 0 24.03 8.5M8.78 39.5C9.27 31.63 15.67 27.69 24.03 27.69C32.4 27.69 38.8 31.63 39.29 39.5L8.78 39.5Z' },
  { name: 'search', path: 'M21 8.5A12.5 12.5 0 1 0 21 33.5A12.5 12.5 0 1 0 21 8.5M30 30L39.5 39.5' },
]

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
    rows: [{ name: 'NOS SGPS SA', note: '5,433€', color: gain }, { name: 'Sonae SGPS SA', note: '0,822€', color: gain }, { name: 'GALP Energia', note: '13,62€', color: red }],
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
  matrix: {
    icon: 'comment',
    rows: [
      { from: 'type', parts: [headline(['Harmonização fiscal', 'em oito pontos']), row('GALP Energia', '13,62€'), share('NOS', '5,433€', '1,64%')] },
      { from: 'icon', parts: [reactions(['comment', '21'], ['share', '272']), nav('highlights', 'markets', 'favourites', 'explore', 'profile'), link('Ver Perfil')] },
      { from: 'colour', parts: [button('Subscrever'), player(9), chart([14, 17, 15, 18, 14, 30, 34, 27, 25, 29, 20, 31, 44, 40, 50], 10, '2,554€')] },
      { from: 'corner', parts: [topic('Tecnologia'), ranges(['1D', '1M', '3M', '6M', '1A', '5A'], 4), search('Pesquisar', 'search')] },
    ],
  },
  components: {
    corners: [{ name: 'corner-small', radius: '6px' }, { name: 'corner-card', radius: '8px' }, { name: 'corner-pill', radius: '99px' }],
    shadows: [{ name: 'shadow-none', shadow: 'none' }, { name: 'shadow-card', shadow: '0 2px 8px #00000080' }, { name: 'shadow-tip', shadow: '0 14px 28px #000000b3' }],
    kit,
  },
  closing: <LoadingLogo label="Logo loading animation" className="w-full opacity-88" />,
}
