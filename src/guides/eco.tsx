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
  { name: 'open', path: 'M24 8a16 16 0 1 0 0 32a16 16 0 1 0 0 -32M15.5 24H32.5M26 17.5L32.5 24L26 30.5' },
  { name: 'alerts', path: 'M24 8.5A10.5 10.5 0 0 1 34.5 19C34.5 27 36.5 30 39.5 33.5H8.5C11.5 30 13.5 27 13.5 19A10.5 10.5 0 0 1 24 8.5M18.5 37.5A5.5 4.5 0 0 0 29.5 37.5' },
  { name: 'markets', path: 'M7 36L18.5 19.5L28.5 30L40.5 12.5M30 13.5L40.5 12.5L41.5 23' },
  { name: 'favourites', path: 'M24 40L10.5 26.5A8.8 8.8 0 0 1 24 15A8.8 8.8 0 0 1 37.5 26.5Z' },
  { name: 'explore', path: 'M24 8a16 16 0 1 0 0 32a16 16 0 1 0 0 -32M31 17L28 27.5L17 31L20 20.5Z' },
  { name: 'gallery', path: 'M11 9H19.5A2 2 0 0 1 21.5 11V19.5A2 2 0 0 1 19.5 21.5H11A2 2 0 0 1 9 19.5V11A2 2 0 0 1 11 9ZM28.5 9H37A2 2 0 0 1 39 11V19.5A2 2 0 0 1 37 21.5H28.5A2 2 0 0 1 26.5 19.5V11A2 2 0 0 1 28.5 9ZM11 26.5H19.5A2 2 0 0 1 21.5 28.5V37A2 2 0 0 1 19.5 39H11A2 2 0 0 1 9 37V28.5A2 2 0 0 1 11 26.5ZM28.5 26.5H37A2 2 0 0 1 39 28.5V37A2 2 0 0 1 37 39H28.5A2 2 0 0 1 26.5 37V28.5A2 2 0 0 1 28.5 26.5Z' },
  { name: 'play', path: 'M24 8a16 16 0 1 0 0 32a16 16 0 1 0 0 -32M20 17L31.5 24L20 31Z' },
  { name: 'back', path: 'M40 24H8.5M20 12.5L8.5 24L20 35.5' },
  { name: 'expand', path: 'M28.5 10H38V19.5M38 10L27 21M19.5 38H10V28.5M10 38L21 27' },
  { name: 'rise', path: 'M24 40V9M12.5 20.5L24 9L35.5 20.5' },
  { name: 'comment', path: 'M18 36A15.6 15.6 0 1 1 30 36L24 42.6ZM24 15.6V27.6M18 21.6H30' },
  { name: 'coin', path: 'M8 24a16 16 0 1 0 32 0a16 16 0 1 0 -32 0M29.15 19.17A6.5 6.5 0 1 0 29.15 28.83M15.38 22.25H26.75M15.38 25.75H25.45' },
  { name: 'banknote', path: 'M6 15.5Q6 13 8.5 13L39.5 13Q42 13 42 15.5L42 32.5Q42 35 39.5 35L8.5 35Q6 35 6 32.5ZM19 24a5 5 0 1 0 10 0a5 5 0 1 0 -10 0M12.5 24h.01M35.5 24h.01' },
  { name: 'taxes', path: 'M10.5 9Q10.5 8 11.5 8L36.5 8Q37.5 8 37.5 9L37.5 39Q37.5 40 36.75 39.34L33.75 36.66Q33 36 32.25 36.66L29.25 39.34Q28.5 40 27.75 39.34L24.75 36.66Q24 36 23.25 36.66L20.25 39.34Q19.5 40 18.75 39.34L15.75 36.66Q15 36 14.25 36.66L11.25 39.34Q10.5 40 10.5 39ZM29 16L19 28M19.5 17h.01M28.5 27h.01' },
  { name: 'budget', path: 'M11 9.5Q11 7 13.5 7L34.5 7Q37 7 37 9.5L37 38.5Q37 41 34.5 41L13.5 41Q11 41 11 38.5ZM17 14Q17 13 18 13L30 13Q31 13 31 14L31 18Q31 19 30 19L18 19Q17 19 17 18ZM17.5 26h.01M24 26h.01M30.5 26h.01M17.5 34h.01M24 34h.01M30.5 34h.01' },
  { name: 'trade-balance', path: 'M24 8V40M15 40H33M9 14H39M5 28L10.500 14L16 28A5.500 5 0 0 1 5 28ZM32 28L37.500 14L43 28A5.500 5 0 0 1 32 28Z' },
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
  iconColor: green,
  traits: { stroke: 'regular', ends: 'round', corners: 'round' },
  callouts: { stroke: { is: 'open', at: [[27.6, 14.5]] }, ends: { at: [32.82, 31.13], to: [41.6, 39.9] } },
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
