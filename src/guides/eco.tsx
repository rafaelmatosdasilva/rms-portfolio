import { BarChart } from '../BusinessKit'
import ModularLayouts from '../ModularLayouts'
import type { Mosaic } from '../TypeMosaic'
import type { Kit } from '../ComponentKit'
import { Token, type Guide } from '../StyleGuide'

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
  { name: 'comment', path: 'M18 36A15.6 15.6 0 1 1 30 36L24 42.6ZM24 15.6V27.6M18 21.6H30' },
  { name: 'share', path: 'M16.5 15.5C12.5 15.5 10.5 17 10.5 20.5V26A13.5 13.5 0 0 0 37.5 26V20.5C37.5 17 35.5 15.5 31.5 15.5M24 29V7M18.5 12.5L24 7L29.5 12.5' },
  { name: 'open', path: 'M24 8a16 16 0 1 0 0 32a16 16 0 1 0 0 -32M15.5 24H32.5M26 17.5L32.5 24L26 30.5' },
  { name: 'alerts', path: 'M24 8.5A10.5 10.5 0 0 1 34.5 19C34.5 27 36.5 30 39.5 33.5H8.5C11.5 30 13.5 27 13.5 19A10.5 10.5 0 0 1 24 8.5M18.5 37.5A5.5 4.5 0 0 0 29.5 37.5' },
  { name: 'highlights', path: 'M29 18a6 6 0 1 0 0 12a6 6 0 1 0 0 -12M28.5 36A12 12 0 0 1 27.6 12.1M28.2 42A18 18 0 0 1 26.9 6.1' },
  { name: 'markets', path: 'M7 36L18.5 19.5L28.5 30L40.5 12.5M30 13.5L40.5 12.5L41.5 23' },
  { name: 'favourites', path: 'M24 40L10.5 26.5A8.8 8.8 0 0 1 24 15A8.8 8.8 0 0 1 37.5 26.5Z' },
  { name: 'explore', path: 'M24 8a16 16 0 1 0 0 32a16 16 0 1 0 0 -32M31 17L28 27.5L17 31L20 20.5Z' },
  { name: 'profile', path: 'M24 8a8 8 0 1 0 0 16a8 8 0 1 0 0 -16M8.5 39.5C9 31.5 15.5 27.5 24 27.5C32.5 27.5 39 31.5 39.5 39.5Z' },
  { name: 'search', path: 'M21 8.5a12.5 12.5 0 1 0 0 25a12.5 12.5 0 1 0 0 -25M30 30L39.5 39.5' },
  { name: 'gallery', path: 'M11 9H19.5A2 2 0 0 1 21.5 11V19.5A2 2 0 0 1 19.5 21.5H11A2 2 0 0 1 9 19.5V11A2 2 0 0 1 11 9ZM28.5 9H37A2 2 0 0 1 39 11V19.5A2 2 0 0 1 37 21.5H28.5A2 2 0 0 1 26.5 19.5V11A2 2 0 0 1 28.5 9ZM11 26.5H19.5A2 2 0 0 1 21.5 28.5V37A2 2 0 0 1 19.5 39H11A2 2 0 0 1 9 37V28.5A2 2 0 0 1 11 26.5ZM28.5 26.5H37A2 2 0 0 1 39 28.5V37A2 2 0 0 1 37 39H28.5A2 2 0 0 1 26.5 37V28.5A2 2 0 0 1 28.5 26.5Z' },
  { name: 'play', path: 'M24 8a16 16 0 1 0 0 32a16 16 0 1 0 0 -32M20 17L31.5 24L20 31Z' },
  { name: 'back', path: 'M40 24H8.5M20 12.5L8.5 24L20 35.5' },
  { name: 'close', path: 'M12 12L36 36M36 12L12 36' },
  { name: 'expand', path: 'M28.5 10H38V19.5M38 10L27 21M19.5 38H10V28.5M10 38L21 27' },
  { name: 'more', path: 'M10.5 22.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 1 0 0 -3M24 22.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 1 0 0 -3M37.5 22.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 1 0 0 -3' },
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

const price = 'M44 166L74 157L89 142L103 135L125 139L133 148L159 68L171 70L181 61L202 62L225 97L245 107L272 101L290 138L307 146L315 136L346 49L385 43L395 24'

/** How the product follows a company on the stock market. */
const feature = (
  <div className="guide-card eco-card" style={{ fontFamily: font }}>
    <div className="eco-card-top">
      <p><b>EDP</b> EDP-Energias de Portugal</p>
      <p>3,42€<span className="eco-card-value">↑ 0,31%</span></p>
      <Token>corner-small</Token>
    </div>
    <div className="eco-card-periods">{['1D', '1M', '3M', '6M', '1A', '5A'].map(period => <span key={period} data-on={period === '1A' || undefined}>{period}</span>)}<Token>border-control</Token></div>
    <div className="eco-card-chart">
      <svg viewBox="0 0 400 256" role="img" aria-label="Price of EDP from July to January, 2,554€ on 15 November 2016">
        <path d="M44 24H395M44 144H395M44 223H395" stroke={light} strokeOpacity=".18" />
        <path d={`${price}V223H44Z`} fill={green} fillOpacity=".14" />
        <path d={price} fill="none" stroke={green} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M315 5V223" stroke={light} strokeWidth="2" />
        <circle cx="315" cy="136" r="14" fill={green} fillOpacity=".24" />
        <circle cx="315" cy="136" r="6" fill={black} stroke={green} strokeWidth="2.5" />
        <rect x="163" y="150" width="134" height="54" rx="6" fill={light} />
        <g fontFamily={font} fill={black}><text x="175" y="172" fontSize="15">Ter, 15 Nov 2016</text><text x="175" y="193" fontSize="17" fontWeight="500">2,554€</text></g>
        <g fontFamily={font} fontSize="16" fill={light} fillOpacity=".72"><text x="0" y="29">2,9</text><text x="0" y="149">2,6</text>
          <g textAnchor="middle">{['Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez', 'Jan'].map((month, index) => <text key={month} x={56 + index * 53.5} y="250">{month}</text>)}</g>
        </g>
      </svg>
      <Token>--eco-primary</Token>
    </div>
    <div className="eco-card-bottom">
      <span><svg viewBox="0 0 48 48" aria-hidden><path d={icons.find(({ name }) => name === 'open')!.path} /></svg>Ver Perfil</span>
      <Token>icon-open</Token>
    </div>
  </div>
)

export const ecoGuide: Guide = {
  project: 'ECO',
  look: { radius: 8 },
  // The light colours are measured on the screens of the product. A website only, so no Pantone or CMYK.
  colors: [
    { token: '--eco-primary', light: '#00ab00', dark: green },
    { token: '--eco-secondary', light: '#0d0d0d', dark: raised },
    { token: '--eco-tertiary', light, dark: black },
  ],
  others: ['#00d815', gain, '#012702', '#2a0701', red, '#2f65d1', '#3588f5', '#1ab9fe'],
  type: {
    background: raised,
    title: { name: 'Fira Sans', family: font, credit: 'Erik Spiekermann, Ralph du Carrois' },
    mosaic,
    sizes: { xxl: 72, xl: 56, l: 34, m: 26, s: 18, xs: 13 },
    weights: { regular: 400, medium: 500 },
    styles: [
      { size: 'xxl', weight: 'medium', text: 'Mercados', width: 4.21 },
      { size: 'xl', weight: 'medium', text: 'Obsessões', width: 4.68 },
      { size: 'l', weight: 'medium', text: 'Economia circular', width: 7.7 },
      { size: 'm', weight: 'regular', text: 'Web Summit em Portugal?', width: 11.4 },
      { size: 's', weight: 'regular', text: 'Benfica perde em campo e na bolsa.' },
      { size: 'xs', weight: 'regular', text: 'Autores, Empresas, Personalidades' },
    ],
  },
  icon: 'comment',
  iconLines: { squares: 1, x: [0], y: [-1], circles: [[0, -1, 6.5]] },
  iconBackground: black,
  iconColor: green,
  traits: { stroke: 'regular', ends: 'round', corners: 'round' },
  callouts: { stroke: { is: 'closed', at: [[24, 6]] }, ends: { at: [24, 27.6], to: [38, 38] }, corners: { at: [24, 42], to: [30, 46] } },
  icons,
  components: {
    feature,
    corners: [{ name: 'corner-small', radius: '6px' }, { name: 'corner-card', radius: '8px' }, { name: 'corner-pill', radius: '99px' }],
    shadows: [{ name: 'shadow-none', shadow: 'none' }, { name: 'shadow-card', shadow: '0 2px 8px #00000080' }, { name: 'shadow-tip', shadow: '0 14px 28px #000000b3' }],
    kit,
  },
  layouts: <ModularLayouts label="Ten page layouts of the same blocks, for articles, lists, charts, topics and ads." />,
}
