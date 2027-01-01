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
  { name: 'course', path: 'M33.1 25.2L33.1 17.52A5.5 5.5 0 0 0 27.6 12.02L14.65 12.02A5.5 5.5 0 0 0 9.15 17.52L9.15 34.79A5.5 5.5 0 0 0 14.65 40.29L31.19 40.29M16.34 12.02L16.34 9.78A2.07 2.07 0 0 1 18.41 7.71L23.85 7.71A2.07 2.07 0 0 1 25.92 9.78L25.92 12.02M14.9 20.17L27.35 20.17M14.9 27.83L19.69 27.83', accent: 'M23.52 32.62A7.66 7.66 0 1 0 38.85 32.62A7.66 7.66 0 1 0 23.52 32.62M31.19 28.31L31.19 32.44A1.2 1.2 0 0 0 31.75 33.45L34.25 35.02' },
  { name: 'vote', path: 'M7.54 28.84L40.46 28.84M11.41 28.84L11.41 34.96A5.5 5.5 0 0 0 16.91 40.46L31.09 40.46A5.5 5.5 0 0 0 36.59 34.96L36.59 28.84', accent: 'M16.25 28.84L16.25 13.04A5.5 5.5 0 0 1 21.75 7.54L26.25 7.54A5.5 5.5 0 0 1 31.75 13.04L31.75 28.84' },
  { name: 'mail', path: 'M9.34 23.08L9.34 34.08A5.5 5.5 0 0 0 14.84 39.58L33.16 39.58A5.5 5.5 0 0 0 38.66 34.08L38.66 23.08M9.34 23.08L20.88 31.02A5.5 5.5 0 0 0 27.12 31.02L38.66 23.08', accent: 'M13.92 26.2L13.92 13.92A5.5 5.5 0 0 1 19.42 8.42L28.58 8.42A5.5 5.5 0 0 1 34.08 13.92L34.08 26.2M19.88 16.67L28.12 16.67' },
  { name: 'discount', path: 'M18.19 22.21L25.34 14.18M17.75 15.07L17.76 15.07M25.79 21.32L25.8 21.32M14.62 27.13L14.62 33.24A5.5 5.5 0 0 0 20.12 38.74L34.13 38.74A5.5 5.5 0 0 0 39.63 33.24L39.63 23.44A2.57 2.57 0 0 0 37.06 20.87L34.27 20.87', accent: 'M10.94 9.26L31.7 9.26A2.57 2.57 0 0 1 34.27 11.83L34.27 14.62C31.59 15.52 31.59 19.98 34.27 20.87L34.27 24.13A3 3 0 0 1 31.27 27.13L11.37 27.13A3 3 0 0 1 8.37 24.13L8.37 20.87C11.05 19.98 11.05 15.52 8.37 14.62L8.37 11.83A2.57 2.57 0 0 1 10.94 9.26Z' },
  { name: 'support', path: 'M17.77 20.5C10.73 21.11 6.14 24.68 6.14 30.29C6.14 33.36 7.67 35.4 9.71 36.93L9.71 39.58A1.45 1.45 0 0 0 11.86 40.86L15.32 38.97C21.95 39.99 28.69 36.93 28.69 29.78L28.69 25.7', accent: 'M29.09 6.32C21.44 6.32 16.34 10.4 16.34 16.01C16.34 21.62 21.44 25.7 29.09 25.7C30.62 25.7 32.16 25.5 33.69 24.99L36.76 26.77A1.69 1.69 0 0 0 39.3 25.31L39.3 22.13C41.13 20.6 41.85 18.56 41.85 16.01C41.85 10.4 36.75 6.32 29.09 6.32M23.99 16.01L24 16.01M29.09 16.01L29.1 16.01M34.2 16.01L34.21 16.01' },
  { name: 'cart', path: 'M6 8.57L8.94 8.57A3.48 3.48 0 0 1 12.32 11.21L16.27 27.03A5.5 5.5 0 0 0 21.61 31.2L33.71 31.2A5.5 5.5 0 0 0 39.01 27.19L40.54 21.73A5.5 5.5 0 0 0 35.25 14.74L13.2 14.74', accent: 'M17.31 35.31A4.11 4.11 0 1 0 25.54 35.31A4.11 4.11 0 1 0 17.31 35.31M30.17 35.31A4.11 4.11 0 1 0 38.4 35.31A4.11 4.11 0 1 0 30.17 35.31' },
  { name: 'member', path: 'M15.52 14.68L32.48 14.68A5.5 5.5 0 0 1 37.98 20.18L37.98 34.81A5.5 5.5 0 0 1 32.48 40.31L15.52 40.31A5.5 5.5 0 0 1 10.02 34.81L10.02 20.18A5.5 5.5 0 0 1 15.52 14.68ZM19.34 14.68L19.34 11.05A3.36 3.36 0 0 1 22.7 7.69L25.3 7.69A3.36 3.36 0 0 1 28.66 11.05L28.66 14.68', accent: 'M18.18 20.51A3.11 3.11 0 1 0 18.18 26.72A3.11 3.11 0 1 0 18.18 20.51M13.52 34.1C13.9 29.44 22.45 29.44 22.84 34.1M28.27 24L32.74 24M28.27 31.77L32.74 31.77' },
  { name: 'prestige', path: 'M11.98 18.02A12.02 12.02 0 1 0 36.02 18.02A12.02 12.02 0 1 0 11.98 18.02', accent: 'M16.49 27.44L14.24 36.81A2.4 2.4 0 0 0 17.72 39.47L22.85 36.68A2.4 2.4 0 0 1 25.15 36.68L30.28 39.47A2.4 2.4 0 0 0 33.76 36.81L31.51 27.44M19.19 18.02A4.81 4.81 0 1 0 28.81 18.02A4.81 4.81 0 1 0 19.19 18.02' },
  { name: 'helpline', path: 'M12.32 13.39C13.95 13.39 15.32 14.45 16.55 15.69C17.87 17.01 18.79 18.29 18.79 19.17C18.79 19.99 18.39 20.67 17.87 21.44C16.68 23.23 16.51 24.68 20.6 28.77C22.82 30.98 24.61 32.09 25.97 32.09C26.82 32.09 27.59 31.75 28.23 31.24C28.95 30.73 29.46 30.47 30.23 30.47C31.08 30.47 32.53 31.33 33.81 32.69C35.51 34.48 37.73 36.95 34.15 40.53C33.04 41.55 31.51 41.98 29.8 41.98C26.23 41.98 20.69 38.48 15.66 33.46C10.46 28.26 7 22.63 7 19.17C7 17.69 7.48 16.33 8.59 15.22C9.61 14.11 10.89 13.39 12.32 13.39ZM28.44 13.6L28.45 13.6M32.24 13.6L32.25 13.6M36.05 13.6L36.06 13.6', accent: 'M24.18 16.58A8.73 7.63 0 1 1 26.91 19.74L21.84 19.95A0.84 0.84 0 0 1 21.35 18.4L24.18 16.58Z' },
  { name: 'coupons', path: 'M12.65 17.89L12.65 13.81A3.77 3.77 0 0 1 16.42 10.04L31.58 10.04A3.77 3.77 0 0 1 35.35 13.81L35.35 17.89M14.84 27.93L23.13 27.93', accent: 'M11.22 17.89L36.78 17.89A2.93 2.93 0 0 1 39.71 20.82L39.71 24C37.09 24.87 37.09 30.98 39.71 31.85L39.71 35.03A2.93 2.93 0 0 1 36.78 37.96L11.22 37.96A2.93 2.93 0 0 1 8.29 35.03L8.29 31.85C10.91 30.98 10.91 24.87 8.29 24L8.29 20.82A2.93 2.93 0 0 1 11.22 17.89ZM30.11 23.56L30.11 25.31M30.11 30.55L30.11 32.29' },
  { name: 'information', path: 'M12.74 11.43L35.26 11.43A5.5 5.5 0 0 1 40.76 16.93L40.76 31.07A5.5 5.5 0 0 1 35.26 36.57L12.74 36.57A5.5 5.5 0 0 1 7.24 31.07L7.24 16.93A5.5 5.5 0 0 1 12.74 11.43Z', accent: 'M31.8 17.48L32.03 17.48A2.68 2.68 0 0 1 34.71 20.16L34.71 20.39A2.68 2.68 0 0 1 32.03 23.07L31.8 23.07A2.68 2.68 0 0 1 29.12 20.39L29.12 20.16A2.68 2.68 0 0 1 31.8 17.48ZM13.29 19.81L22.14 19.81M13.29 29.12L26.79 29.12' },
  { name: 'first-aid-kit', path: 'M13.55 16.02L34.45 16.02A5.5 5.5 0 0 1 39.95 21.52L39.95 32.68A5.5 5.5 0 0 1 34.45 38.18L13.55 38.18A5.5 5.5 0 0 1 8.05 32.68L8.05 21.52A5.5 5.5 0 0 1 13.55 16.02ZM17.8 16.02L17.8 12.8A2.98 2.98 0 0 1 20.78 9.82L27.22 9.82A2.98 2.98 0 0 1 30.2 12.8L30.2 16.02', accent: 'M24 21.34L24 32.86M18.24 27.1L29.76 27.1' },
  { name: 'stethoscope', path: 'M11.58 6.45L9.33 6.45A2.07 2.07 0 0 0 7.26 8.52L7.26 17.25A9.72 9.72 0 0 0 26.7 17.25L26.7 8.52A2.07 2.07 0 0 0 24.63 6.45L22.38 6.45M16.98 26.97L16.98 32.37A9.18 9.18 0 0 0 35.34 32.37L35.34 26.97', accent: 'M29.94 21.57A5.4 5.4 0 1 0 40.74 21.57A5.4 5.4 0 1 0 29.94 21.57' },
  { name: 'life-support', path: 'M7.61 24A16.39 16.39 0 1 0 40.39 24A16.39 16.39 0 1 0 7.61 24M17.25 24A6.75 6.75 0 1 0 30.75 24A6.75 6.75 0 1 0 17.25 24', accent: 'M24 7.61L24 17.25M24 30.75L24 40.39M7.61 24L17.25 24M30.75 24L40.39 24' },
  { name: 'syringe', path: 'M19.82 13.78L28.18 13.78A3.6 3.6 0 0 1 31.78 17.38L31.78 29.64A3.6 3.6 0 0 1 28.18 33.24L19.82 33.24A3.6 3.6 0 0 1 16.22 29.64L16.22 17.38A3.6 3.6 0 0 1 19.82 13.78ZM24 13.78L24 6M17.68 6L30.32 6', accent: 'M24 33.24L24 42M16.22 20.11L21.57 20.11M16.22 26.92L21.57 26.92' },
  { name: 'medicine', path: 'M15 24L15 33A9 9 0 0 0 33 33L33 24M15 24L33 24', accent: 'M15 24L15 15A9 9 0 0 1 33 15L33 24' },
  { name: 'ambulance', path: 'M10.8 33.6L8.93 33.6A1.73 1.73 0 0 1 7.2 31.87L7.2 16.8A4.8 4.8 0 0 1 12 12L21.6 12A4.8 4.8 0 0 1 26.4 16.8L26.4 33.6M18 33.6L30 33.6M37.2 33.6L39.07 33.6A1.73 1.73 0 0 0 40.8 31.87L40.8 25.99A4.8 4.8 0 0 0 39.39 22.59L35.01 18.21A4.8 4.8 0 0 0 31.61 16.8L26.4 16.8', accent: 'M10.8 33.6a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0M30 33.6a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0M16.8 16.8V26.4M12 21.6H21.6' },
  { name: 'profile', path: 'M8.04 41.86C8.04 30.13 14.43 25.33 24.03 25.33S40.02 30.13 40.02 41.86L8.04 41.86Z', accent: 'M14.43 15.74A9.59 9.59 0 1 0 33.62 15.74A9.59 9.59 0 1 0 14.43 15.74' },
  { name: 'duration', path: circle, accent: 'M24 14V24L30 31' },
  { name: 'edit', path: 'M9.68 34.01L11.03 28.88A3 3 0 0 1 11.81 27.53L28.84 10.5A3 3 0 0 1 33.08 10.5L36.38 13.8A3 3 0 0 1 36.38 18.04L19.28 35.14A3 3 0 0 1 18.11 35.86L13.35 37.45A2.86 2.86 0 0 1 9.68 34.01Z', accent: 'M8.34 39.12L39.66 39.12' },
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
  callouts: { stroke: { is: 'closed', at: [[16.8, 12]] }, ends: { at: [16.8, 26.4], to: [34, 43.6] }, corners: { at: [25, 13.4], to: [33, 5.4] } },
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
