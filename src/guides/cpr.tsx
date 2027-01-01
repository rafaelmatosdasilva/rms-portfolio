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
  { name: 'course', path: 'M34 21V11.5H9V41H21M16.5 11.5V7H26.5V11.5M14 18.5H17M14 25.5H17M14 32.5H17M22 18.5H29', accent: 'M32 25a8 8 0 1 0 0 16a8 8 0 1 0 0 -16M32 29V33.5L35 35' },
  { name: 'vote', path: 'M8 29H40V35H8ZM12 35V42H36V35', accent: 'M16 24V7H32V24' },
  { name: 'mail', path: 'M8 22V41H40V22L24 33ZM8 41L19.5 30.5M40 41L28.5 30.5', accent: 'M13 20V7H35V20M18.5 13H25M18.5 19H29.5' },
  { name: 'discount', path: 'M20 21.5L28 12.5M19.8 13.5H20M28 20.5H28.2M14 35.5V40H42V33.5C39 32.5 39 28.5 42 27.5V19.5', accent: 'M7 7H36V13C33 14 33 19 36 20V27H7V20C10 19 10 14 7 13Z' },
  { name: 'support', path: 'M14.5 22C9.5 23 6.5 26 6.5 30.5C6.5 33.5 8 35.5 10 37V42L15.5 39C22 40 27.5 37 28.5 31.5', accent: 'M29 7C21.5 7 16.5 11 16.5 16.5C16.5 22 21.5 26 29 26C30.5 26 32 25.8 33.5 25.3L39 28.5V22.5C40.8 21 41.5 19 41.5 16.5C41.5 11 36.5 7 29 7M24 16.5H24.1M29 16.5H29.1M34 16.5H34.1' },
  { name: 'cart', path: 'M6 9H11.5L17 31H37L41.5 15H13', accent: 'M20 36a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0 -5M34 36a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0 -5' },
  { name: 'member', path: 'M9.6 14.4H38.4V40.8H9.6ZM19.2 14.4V7.2H28.8V14.4', accent: 'M18 20.4a3.2 3.2 0 1 0 0 6.4a3.2 3.2 0 1 0 0 -6.4M13.2 34.4C13.6 29.6 22.4 29.6 22.8 34.4M27.2 22H33.6M27.2 27.6H33.6M27.2 33.2H33.6' },
  { name: 'prestige', path: 'M24 7.81L26.82 5.4L28.41 8.75L31.96 7.69L32.05 11.39L35.73 11.87L34.3 15.29L37.47 17.23L34.77 19.78L36.88 22.83L33.38 24.06L34.06 27.7L30.37 27.41L29.51 31.01L26.25 29.24L24 32.18L21.75 29.24L18.49 31.01L17.63 27.41L13.94 27.7L14.62 24.06L11.12 22.83L13.23 19.78L10.53 17.23L13.7 15.29L12.27 11.87L15.95 11.39L16.04 7.69L19.59 8.75L21.18 5.4Z', accent: 'M18.3 18.8a5.7 5.7 0 1 0 11.41 0a5.7 5.7 0 1 0 -11.41 0M25.11 30.28L29.74 42.01L31.05 35.51L36.44 39.47L31.76 27.67M16.87 27.43L11.56 39.16L17.11 35.43L18.14 42.01L23.21 30.44' },
  { name: 'helpline', path: 'M12.32 13.41C13.96 13.41 15.32 14.47 16.56 15.71C17.88 17.03 18.79 18.31 18.79 19.19C18.79 20.01 18.39 20.69 17.88 21.46C16.68 23.25 16.51 24.7 20.6 28.79C22.82 31 24.61 32.11 25.97 32.11C26.82 32.11 27.59 31.77 28.23 31.26C28.95 30.75 29.47 30.49 30.23 30.49C31.08 30.49 32.53 31.34 33.81 32.71C35.52 34.5 37.73 36.97 34.15 40.55C33.04 41.57 31.51 42 29.81 42C26.23 42 20.69 38.5 15.66 33.47C10.46 28.28 7 22.65 7 19.19C7 17.71 7.48 16.35 8.59 15.24C9.61 14.13 10.89 13.41 12.32 13.41ZM28.44 13.62h0.01M32.24 13.62h0.01M36.05 13.62h0.01', accent: 'M32.24 6.08C27.42 6.08 23.5 9.53 23.5 13.71C23.5 15.67 24.35 17.46 25.8 18.9L25.12 23.51L29.47 20.95C30.4 21.2 31.34 21.29 32.24 21.29C37.05 21.29 40.97 17.88 40.97 13.71C40.97 9.53 37.05 6.08 32.24 6.08Z' },
  { name: 'coupons', path: 'M28.2 15.2L23.43 26.47M20.42 18.99a1.72 1.72 0 1 0 3.44 0a1.72 1.72 0 1 0 -3.44 0M27.9 22.68a1.72 1.72 0 1 0 3.44 0a1.72 1.72 0 1 0 -3.44 0M37.62 25.01A4.83 4.83 0 0 1 38.14 33.95L37.96 38.51L13.03 39.11L12.8 34.52A4.83 4.83 0 0 1 8.21 27.84', accent: 'M38.39 27.07L14.23 33.43L13.03 29.05A4.83 4.83 0 1 1 10.53 19.67L9.5 15.29L33.66 8.84L35.04 13.22A4.83 4.83 0 1 1 37.45 22.6ZM14.57 23.54L17.58 22.86' },
  { name: 'information', path: 'M7.1 22.91L21.67 32.02L34.64 24.82V40.87H7.1ZM7.14 40.87L16.16 28.81M34.64 40.87L26.92 29.24M11.74 20.57L7.1 22.91M27.96 12.94L30.99 11.33L32.64 14.37L29.61 15.97Z', accent: 'M15.82 28.29L10.87 18.97L33.25 7.04L41.05 21.57L34.72 24.82M15.47 21.35L22.41 17.71M16.94 24.56L23.79 20.92' },
  { name: 'first-aid-kit', path: 'M7.92 18.19Q7.92 15.96 10.15 15.96L37.85 15.96Q40.08 15.96 40.08 18.19L40.08 36.06Q40.08 38.29 37.85 38.29L10.15 38.29Q7.92 38.29 7.92 36.06ZM17.75 15.96V9.71H30.25V15.96', accent: 'M24 21.32V32.93M18.19 27.13H29.81' },
  { name: 'stethoscope', path: 'M11.58 6.45H7.26V17.25A9.72 9.72 0 0 0 26.7 17.25V6.45H22.38M16.98 26.97V32.37A9.18 9.18 0 0 0 35.34 32.37V26.97', accent: 'M29.94 21.57a5.4 5.4 0 1 0 10.8 0a5.4 5.4 0 1 0 -10.8 0' },
  { name: 'life-support', path: 'M7.61 24a16.39 16.39 0 1 0 32.78 0a16.39 16.39 0 1 0 -32.78 0M17.25 24a6.75 6.75 0 1 0 13.5 0a6.75 6.75 0 1 0 -13.5 0', accent: 'M12.43 12.43L19.18 19.18M35.57 12.43L28.82 19.18M35.57 35.57L28.82 28.82M12.43 35.57L19.18 28.82' },
  { name: 'syringe', path: 'M29.18 11.92L36.08 18.82L19.32 35.59L12.41 28.68ZM32.63 15.37L38.05 9.95M34.11 6L42 13.89', accent: 'M15.86 32.14L6 42M24.05 17.05L27.21 20.2M18.62 22.47L21.78 25.63' },
  { name: 'medicine', path: 'M17.48 17.47L8.53 26.44A9.22 9.22 0 0 0 21.56 39.47L30.53 30.51L17.48 17.47', accent: 'M17.48 17.47L26.45 8.52A9.22 9.22 0 0 1 39.48 21.55L30.53 30.51' },
  { name: 'ambulance', path: 'M10.8 33.6H7.2V12H26.4V33.6H18M26.4 16.8H33.6L40.8 24V33.6H37.2M30 33.6H26.4', accent: 'M10.8 33.6a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0M30 33.6a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0M16.8 16.8V26.4M12 21.6H21.6' },
  { name: 'profile', path: 'M19.5 27.5C13 29.5 9 32.5 9 40H39C39 32.5 35 29.5 28.5 27.5', accent: 'M24 7C19 7 17 11 17 15.5C17 20 20 24.5 24 24.5C28 24.5 31 20 31 15.5C31 11 29 7 24 7' },
  { name: 'duration', path: circle, accent: 'M24 14V24L30 31' },
  { name: 'edit', path: 'M12 33.5L14.5 25L31.5 8L37.5 14L20.5 31Z', accent: 'M9 40.5H39' },
  { name: 'search', path: 'M20.5 8a12.5 12.5 0 1 0 0 25a12.5 12.5 0 1 0 0 -25', accent: 'M29.5 29.5L40 40' },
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
  icon: 'ambulance',
  iconSize: 36,
  iconLines: { squares: 1, x: [-7, 1, 7], y: [-5, 4], circles: [[-4, 4, 1.5], [4, 4, 1.5]] },
  iconBackground: black,
  iconAccent: blue,
  traits: { stroke: 'regular', ends: 'round', corners: 'round' },
  callouts: { stroke: { is: 'closed', at: [[12, 12]] }, ends: { at: [16.8, 26.4], to: [34, 43.6] }, corners: { at: [26.4, 12], to: [33, 5.4] } },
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
