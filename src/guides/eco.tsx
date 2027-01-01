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
  { name: 'open', path: 'M24 7.61a16.39 16.39 0 1 0 0 32.79a16.39 16.39 0 1 0 0 -32.79M15.29 24H32.71M26.05 17.34L32.71 24L26.05 30.66' },
  { name: 'alerts', path: 'M24 6.5A10.97 10.97 0 0 1 34.97 17.47C34.97 25.83 37.06 28.96 40.19 32.62H7.81C10.94 28.96 13.03 25.83 13.03 17.47A10.97 10.97 0 0 1 24 6.5M18.25 36.8A5.75 4.7 0 0 0 29.75 36.8' },
  { name: 'markets', path: 'M6.5 35.92L18.17 19.18L28.31 29.83L40.49 12.08M29.83 13.09L40.49 12.08L41.5 22.73' },
  { name: 'favourites', path: 'M24 39.76L8.86 24.61A9.87 9.87 0 0 1 24 11.72A9.87 9.87 0 0 1 39.14 24.61Z' },
  { name: 'explore', path: 'M24 7.61a16.39 16.39 0 1 0 0 32.79a16.39 16.39 0 1 0 0 -32.79M31.17 16.83L28.1 27.59L16.83 31.17L19.9 20.41Z' },
  { name: 'gallery', path: 'M11.4 9.47H19.64A1.94 1.94 0 0 1 21.58 11.4V19.64A1.94 1.94 0 0 1 19.64 21.58H11.4A1.94 1.94 0 0 1 9.47 19.64V11.4A1.94 1.94 0 0 1 11.4 9.47ZM28.36 9.47H36.6A1.94 1.94 0 0 1 38.53 11.4V19.64A1.94 1.94 0 0 1 36.6 21.58H28.36A1.94 1.94 0 0 1 26.42 19.64V11.4A1.94 1.94 0 0 1 28.36 9.47ZM11.4 26.42H19.64A1.94 1.94 0 0 1 21.58 28.36V36.6A1.94 1.94 0 0 1 19.64 38.53H11.4A1.94 1.94 0 0 1 9.47 36.6V28.36A1.94 1.94 0 0 1 11.4 26.42ZM28.36 26.42H36.6A1.94 1.94 0 0 1 38.53 28.36V36.6A1.94 1.94 0 0 1 36.6 38.53H28.36A1.94 1.94 0 0 1 26.42 36.6V28.36A1.94 1.94 0 0 1 28.36 26.42Z' },
  { name: 'play', path: 'M24 7.61a16.39 16.39 0 1 0 0 32.79a16.39 16.39 0 1 0 0 -32.79M19.9 16.83L31.68 24L19.9 31.17Z' },
  { name: 'back', path: 'M41.5 24H6.5M19.28 11.22L6.5 24L19.28 36.78' },
  { name: 'expand', path: 'M29.22 7.76H40.24V18.78M40.24 7.76L27.48 20.52M18.78 40.24H7.76V29.22M7.76 40.24L20.52 27.48' },
  { name: 'rise', path: 'M24 41.5V6.5M11.02 19.48L24 6.5L36.98 19.48' },
  { name: 'comment', path: 'M18.12 35.87A15.29 15.29 0 1 1 29.88 35.87L24 42.34ZM24 15.87V27.63M18.12 21.75H29.88' },
  { name: 'coin', path: 'M7.61 24a16.39 16.39 0 1 0 32.79 0a16.39 16.39 0 1 0 -32.79 0M29.28 19.05A6.66 6.66 0 1 0 29.28 28.95M15.17 22.21H26.82M15.17 25.79H25.49' },
  { name: 'banknote', path: 'M6.5 15.74Q6.5 13.31 8.93 13.31L39.07 13.31Q41.5 13.31 41.5 15.74L41.5 32.26Q41.5 34.69 39.07 34.69L8.93 34.69Q6.5 34.69 6.5 32.26ZM19.14 24a4.86 4.86 0 1 0 9.72 0a4.86 4.86 0 1 0 -9.72 0M12.82 24h0.01M35.18 24h0.01' },
  { name: 'taxes', path: 'M10.55 9.26Q10.55 8.26 11.54 8.26L36.46 8.26Q37.45 8.26 37.45 9.26L37.45 39.16Q37.45 40.15 36.71 39.49L33.72 36.82Q32.97 36.17 32.22 36.82L29.23 39.49Q28.48 40.15 27.74 39.49L24.75 36.82Q24 36.17 23.25 36.82L20.26 39.49Q19.52 40.15 18.77 39.49L15.78 36.82Q15.03 36.17 14.28 36.82L11.29 39.49Q10.55 40.15 10.55 39.16ZM28.98 16.23L19.02 28.19M19.52 17.23h0.01M28.48 27.2h0.01' },
  { name: 'budget', path: 'M11.26 9.79Q11.26 7.34 13.71 7.34L34.29 7.34Q36.74 7.34 36.74 9.79L36.74 38.21Q36.74 40.66 34.29 40.66L13.71 40.66Q11.26 40.66 11.26 38.21ZM17.14 14.2Q17.14 13.22 18.12 13.22L29.88 13.22Q30.86 13.22 30.86 14.2L30.86 18.12Q30.86 19.1 29.88 19.1L18.12 19.1Q17.14 19.1 17.14 18.12ZM17.63 25.96h0.01M24 25.96h0.01M30.37 25.96h0.01M17.63 33.8h0.01M24 33.8h0.01M30.37 33.8h0.01' },
  { name: 'trade-balance', path: 'M24 9.26V38.74M15.71 38.74H32.29M10.18 14.79H37.82M6.5 27.68L11.57 14.79L16.63 27.68A5.07 4.61 0 0 1 6.5 27.68ZM31.37 27.68L36.44 14.79L41.5 27.68A5.07 4.61 0 0 1 31.37 27.68Z' },
  { name: 'eurozone', path: 'M32.82 16.87A9.6 9.6 0 1 0 32.82 31.13M14.4 21.6H28.8M14.4 26.4H26.4M40.8 24h.01M38.55 32.4h.01M32.4 38.55h.01M24 40.8h.01M15.6 38.55h.01M9.45 32.4h.01M7.2 24h.01M9.45 15.6h.01M15.6 9.45h.01M24 7.2h.01M32.4 9.45h.01M38.55 15.6h.01' },
  { name: 'share', path: 'M16.5 15.5C12.5 15.5 10.5 17 10.5 20.5V26A13.5 13.5 0 0 0 37.5 26V20.5C37.5 17 35.5 15.5 31.5 15.5M24 29V7M18.5 12.5L24 7L29.5 12.5' },
  { name: 'highlights', path: 'M29 18a6 6 0 1 0 0 12a6 6 0 1 0 0 -12M28.5 36A12 12 0 0 1 27.6 12.1M28.2 42A18 18 0 0 1 26.9 6.1' },
  { name: 'profile', path: 'M24 8a8 8 0 1 0 0 16a8 8 0 1 0 0 -16M8.5 39.5C9 31.5 15.5 27.5 24 27.5C32.5 27.5 39 31.5 39.5 39.5Z' },
  { name: 'search', path: 'M21 8.5a12.5 12.5 0 1 0 0 25a12.5 12.5 0 1 0 0 -25M30 30L39.5 39.5' },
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
    { token: '--eco-secondary', light: '#0d0d0d', dark: raised },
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
  callouts: { stroke: { is: 'closed', at: [[27.6, 14.5]] }, ends: { at: [32.82, 31.13], to: [41.6, 39.9] } },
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
