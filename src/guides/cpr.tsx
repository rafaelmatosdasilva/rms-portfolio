import { button, buy, choices, day, entry, nav, search, stepper, swatches, tabs, title, waiting } from '../matrix-parts'
import { Schedule } from '../BusinessKit'
import { hearts, specimen } from './cpr-specimen'
import type { Mosaic } from '../TypeMosaic'
import type { Kit } from '../ComponentKit'
import type { Guide } from '../StyleGuide'

/** The colours in Mode Dark, as on the rest of the site. Only the colours at the top show Mode Light too. */
const red = '#ff4747'
const raised = '#1d1616'
const black = '#120d0d'
const light = '#f7f7f7'
const blue = '#00a0ff'

/** The screens use the typeface of OSM. Until the web files of Chevin are here, the closest free one stands in for it. */
const font = "Chevin, 'M PLUS Rounded 1c'"

const circle = 'M24 7a17 17 0 1 0 0 34a17 17 0 1 0 0 -34'

/** The icons of the website, drawn again as lines after its screens and videos. */
const icons = [
  { name: 'member', path: 'M9.6 14.4H38.4V40.8H9.6ZM19.2 14.4V7.2H28.8V14.4', accent: 'M18 20.4a3.2 3.2 0 1 0 0 6.4a3.2 3.2 0 1 0 0 -6.4M13.2 34.4C13.6 29.6 22.4 29.6 22.8 34.4M27.2 22H33.6M27.2 27.6H33.6M27.2 33.2H33.6' },
  { name: 'course', path: 'M34 21V11.5H9V41H21M16.5 11.5V7H26.5V11.5M14 18.5H17M14 25.5H17M14 32.5H17M22 18.5H29', accent: 'M32 25a8 8 0 1 0 0 16a8 8 0 1 0 0 -16M32 29V33.5L35 35' },
  { name: 'vote', path: 'M8 29H40V35H8ZM12 35V42H36V35', accent: 'M16 24V7H32V24' },
  { name: 'mail', path: 'M8 22V41H40V22L24 33ZM8 41L19.5 30.5M40 41L28.5 30.5', accent: 'M13 20V7H35V20M18.5 13H25M18.5 19H29.5' },
  { name: 'discount', path: 'M20 21.5L28 12.5M19.8 13.5H20M28 20.5H28.2M14 35.5V40H42V33.5C39 32.5 39 28.5 42 27.5V19.5', accent: 'M7 7H36V13C33 14 33 19 36 20V27H7V20C10 19 10 14 7 13Z' },
  { name: 'support', path: 'M14.5 22C9.5 23 6.5 26 6.5 30.5C6.5 33.5 8 35.5 10 37V42L15.5 39C22 40 27.5 37 28.5 31.5', accent: 'M29 7C21.5 7 16.5 11 16.5 16.5C16.5 22 21.5 26 29 26C30.5 26 32 25.8 33.5 25.3L39 28.5V22.5C40.8 21 41.5 19 41.5 16.5C41.5 11 36.5 7 29 7M24 16.5H24.1M29 16.5H29.1M34 16.5H34.1' },
  { name: 'price', path: circle, accent: 'M29 18.5C28 13.5 19.5 14 19.5 19C19.5 25 29 22.5 29 29C29 34 20 34.5 19 29.5M24 12V15M24 33V36' },
  { name: 'duration', path: circle, accent: 'M24 14V24L30 31' },
  { name: 'search', path: 'M20.5 8a12.5 12.5 0 1 0 0 25a12.5 12.5 0 1 0 0 -25', accent: 'M29.5 29.5L40 40' },
  { name: 'edit', path: 'M12 33.5L14.5 25L31.5 8L37.5 14L20.5 31Z', accent: 'M9 40.5H39' },
  { name: 'filter', path: 'M7 16.5H24M31 16.5H41M7 31.5H15M22 31.5H41', accent: 'M24 13H31V20H24ZM15 28H22V35H15Z' },
  { name: 'sort', path: 'M16 8V39.5M9.5 33L16 39.5L22.5 33', accent: 'M32 40V8.5M25.5 15L32 8.5L38.5 15' },
  { name: 'cart', path: 'M6 9H11.5L17 31H37L41.5 15H13', accent: 'M20 36a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0 -5M34 36a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0 -5' },
  { name: 'profile', path: 'M19.5 27.5C13 29.5 9 32.5 9 40H39C39 32.5 35 29.5 28.5 27.5', accent: 'M24 7C19 7 17 11 17 15.5C17 20 20 24.5 24 24.5C28 24.5 31 20 31 15.5C31 11 29 7 24 7' },
  { name: 'share', path: 'M12.5 19a5 5 0 1 0 0 10a5 5 0 1 0 0 -10M34.5 8a5 5 0 1 0 0 10a5 5 0 1 0 0 -10M34.5 30a5 5 0 1 0 0 10a5 5 0 1 0 0 -10', accent: 'M17 21.7L30 15.3M17 26.3L30 32.7' },
  { name: 'comment', path: 'M8 9.5H40V33H25L16.5 40.5V33H8Z', accent: 'M15 17.5H33M15 25H26' },
  { name: 'menu', path: 'M9 13H39M9 35H39', accent: 'M9 24H39' },
]

/** Only thin and light, as on the titles of the website. */
const mosaic: Mosaic = {
  arrangement: 'right',
  outline: {
    path: 'M165.2 82.1L165.2 290.7Q165.2 296.7 171.2 296.7L244.7 296.7Q338.1 296.7 380.8 268.9Q423.5 241.1 423.5 184.1Q423.5 68.2 258 68.2Q214.2 68.2 170.5 75.5Q165.2 76.9 165.2 82.1ZM152 538.4L152 102.7Q152 86.1 162.6 73.5Q173.2 61 189.1 59Q222.9 55 258 55Q436.7 55 436.7 184.1Q436.7 283.4 318.2 304Q316.9 304 316.9 304.6Q316.9 306 318.2 306Q336.1 313.2 350 333.1Q363.9 353 387.7 405.9L447.3 538.4Q448 541 446.7 543Q445.3 545 442.7 545Q436.1 545 432.8 538.4L375.8 411.2Q361.2 378.8 352.6 362.9Q344 347 335.1 334.1Q326.2 321.2 312.9 317.2Q299.7 313.2 286.1 311.6Q272.5 309.9 244.7 309.9L171.2 309.9Q165.2 309.9 165.2 315.9L165.2 538.4Q165.2 545 158.6 545Q152 545 152 538.4Z',
    points: [[165, 82], [165, 297], [245, 297], [424, 184], [258, 68], [158, 545], [318, 304], [388, 406], [447, 543], [258, 55]],
  },
  weights: [100, 300],
  brand: 'CPR',
  seed: 11,
}

/** Corners of 8 pixels, round fields and steps, and the red menu, as on the website. */
const kit: Kit = {
  style: {
    title: font, text: font, strong: 500, uppercase: true, background: raised, surface: black, ink: light, muted: `${light}b8`, line: `${light}4d`,
    main: red, onMain: black, mainText: red,
    corners: { button: '8px', field: '99px', card: '8px' }, shadow: '0 2px 8px #00000080',
    field: 'box', arrows: 'filled', tabs: 'filled',
    menu: { background: black, ink: `${light}b8`, on: blue, onInk: black },
    icon: { weight: 2.4, cap: 'round' },
  },
  words: {
    primary: 'Inscrição', secondary: 'Partilhar', link: { name: 'Donativo', icon: 'member' },
    select: { label: 'Região', value: 'Matosinhos' }, search: { label: 'Procurar', value: 'Curso' }, stepper: { label: 'Quantidade', value: '1' },
    tabs: ['Notícias', 'Formação', 'Loja'], tag: 'Evento', count: '3', tip: { title: '16 horas', note: '8h + 8h' },
    menu: [{ name: 'Sócios', icon: 'member' }, { name: 'Cursos', icon: 'course' }, { name: 'Calendário', icon: 'duration' }, { name: 'Loja', icon: 'cart' }],
    reading: { name: 'Manual de SIV', value: '€10', color: red, scale: [red, blue, light, '#632773'], at: 0, action: 'Comprar' },
    rows: [{ name: 'CB SBV', note: 'Leigos', color: red }, { name: 'CA SAV', note: 'Profissionais', color: blue }, { name: 'CI G', note: 'Instrutores', color: light }],
  },
  business: <Schedule name="Abril, 2018" rows={[
    { day: '21', course: 'Suporte básico de vida', price: '€200', place: 'Matosinhos' },
    { day: '19', course: 'Suporte básico de vida e DAE', price: '€250', place: 'Lisboa' },
    { day: '16', course: 'Instrutores de suporte básico', price: '€500', place: 'Porto' },
    { day: '13', course: 'Competências em emergência', price: 'Esgotado', place: 'Matosinhos' },
  ]} />,
}

export const cprGuide: Guide = {
  project: 'CPR',
  look: { radius: 8 },
  // Names and values from the brand manual.
  colors: [
    { token: '--cpr-circulation-red', light: '#e60014', dark: red, pantone: '485', cmyk: '0 100 100 0' },
    { token: '--cpr-oxygen-blue', light: '#0285ec', dark: blue, pantone: 'Process Cyan', cmyk: '100 0 0 0' },
    { token: '--cpr-black', light: '#0a0000', dark: black, pantone: 'Black', cmyk: '60 30 30 100' },
  ],
  neutral: light,
  // The blues down to the darkest, the reds up from there, and the greys.
  others: ['#66c6ff', '#0170d2', '#011243', '#581919', '#a42e2e', '#221e1f', '#747474', '#e5e5e5'],
  type: {
    background: raised,
    title: { name: 'Chevin', family: font, credit: 'Nick Cooke' },
    mosaic,
    sizes: { xxl: 96, xl: 64, l: 42, m: 28, s: 17 },
    weights: { thin: 100, light: 300 },
    word: { text: 'HEART', width: 2.95 },
    styles: [
      { size: 'xxl', weight: 'thin' },
      { size: 'xl', weight: 'thin' },
      { size: 'l', weight: 'thin' },
      { size: 'm', weight: 'light' },
      { size: 's', weight: 'light' },
    ],
  },
  icon: 'member',
  iconSize: 36,
  iconLines: { squares: 1, x: [-6, -2, 2, 6], y: [-7, -4, 7], circles: [] },
  iconBackground: black,
  iconAccent: blue,
  traits: { stroke: 'regular', ends: 'round', corners: 'round' },
  callouts: { stroke: { is: 'closed', at: [[24, 7.2]] }, ends: { at: [33.6, 33.2], to: [39.6, 37] }, corners: { at: [9.6, 40.8], to: [16, 46] } },
  icons,
  specimen,
  textures: {
    label: 'The heart and the lungs over and over, as on the cards, next to hands that resuscitate in red and in blue',
    textures: [
      { fill: blue, ink: '#0170d2', pattern: hearts({ scale: .85, turn: 90, at: [120, 300] }) },
      '/assets/textures/cpr-hands.webp',
      { fill: light, ink: red, pattern: hearts({ scale: .125, turn: 90, accent: blue }) },
      '/assets/textures/cpr-training.webp',
      '/assets/textures/cpr-airway.webp',
      { fill: black, ink: red, pattern: hearts({ scale: .48, at: [0, 330], accent: blue }) },
      '/assets/textures/cpr-instructor.webp',
      { fill: red, ink: '#7b0229', pattern: hearts({ scale: .25, turn: 90, opacity: .4 }) },
    ],
  },
  matrix: {
    icon: 'member',
    rows: [
      { from: 'type', parts: [title('NOTÍCIAS', 'MANTENHA-SE INFORMADO', blue, black), buy('€12', 'cart'), choices(['S', 'M', 'L', 'XL'], 1)] },
      { from: 'colour', parts: [button('INSCRIÇÃO'), swatches([light, red, blue, '#0a0000'], 0), day('21', 'Suporte básico de vida', '€200')] },
      { from: 'corner', parts: [search('Procurar', 'search'), stepper('1'), tabs('Loja', 'Cursos')] },
      { from: 'icon', parts: [entry('member', 'Torne-se sócio', 'edit'), nav('member', 'course', 'duration', 'vote'), waiting(['profile', 'search', 'cart'], '3')] },
    ],
  },
  components: {
    corners: [{ name: 'corner-medium', radius: '8px' }, { name: 'corner-label', radius: '8px 8px 8px 0' }, { name: 'corner-pill', radius: '99px' }],
    shadows: [{ name: 'shadow-none', shadow: 'none' }, { name: 'shadow-card', shadow: '0 2px 8px #00000080' }, { name: 'shadow-poster', shadow: '0 14px 28px #000000b3' }],
    kit,
  },
}
