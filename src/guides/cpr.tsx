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
  { name: 'course', path: 'M33.1 25.2L33.1 14.42A2.4 2.4 0 0 0 30.7 12.02L11.55 12.02A2.4 2.4 0 0 0 9.15 14.42L9.15 37.89A2.4 2.4 0 0 0 11.55 40.29L31.19 40.29M16.34 12.02L16.34 9.78A2.07 2.07 0 0 1 18.41 7.71L23.85 7.71A2.07 2.07 0 0 1 25.92 9.78L25.92 12.02M14.9 20.17L27.35 20.17M14.9 27.83L19.69 27.83', accent: 'M23.52 32.62A7.66 7.66 0 1 0 38.85 32.62A7.66 7.66 0 1 0 23.52 32.62M31.19 28.31L31.19 31.77A2.4 2.4 0 0 0 32.31 33.81L34.25 35.02' },
  { name: 'vote', path: 'M7.54 28.84L40.46 28.84M11.41 28.84L11.41 38.06A2.4 2.4 0 0 0 13.81 40.46L34.19 40.46A2.4 2.4 0 0 0 36.59 38.06L36.59 28.84', accent: 'M16.25 28.84L16.25 9.94A2.4 2.4 0 0 1 18.65 7.54L29.35 7.54A2.4 2.4 0 0 1 31.75 9.94L31.75 28.84' },
  { name: 'mail', path: 'M9.35 26.73L9.35 37.17A2.4 2.4 0 0 0 11.75 39.57L36.25 39.57A2.4 2.4 0 0 0 38.65 37.17L38.65 26.73A2.4 2.4 0 0 0 34.89 24.75L25.36 31.31A2.4 2.4 0 0 1 22.64 31.31L13.11 24.75A2.4 2.4 0 0 0 9.35 26.73Z', accent: 'M13.93 25.28L13.93 10.83A2.4 2.4 0 0 1 16.33 8.43L31.67 8.43A2.4 2.4 0 0 1 34.07 10.83L34.07 25.28M19.88 16.67L28.12 16.67' },
  { name: 'discount', path: 'M18.19 22.21L25.34 14.18M17.75 15.07L17.76 15.07M25.79 21.32L25.8 21.32M14.62 27.13L14.62 36.34A2.4 2.4 0 0 0 17.02 38.74L37.23 38.74A2.4 2.4 0 0 0 39.63 36.34L39.63 23.27A2.4 2.4 0 0 0 37.23 20.87L34.27 20.87', accent: 'M10.77 9.26L31.87 9.26A2.4 2.4 0 0 1 34.27 11.66L34.27 14.62C31.59 15.52 31.59 19.98 34.27 20.87L34.27 24.73A2.4 2.4 0 0 1 31.87 27.13L10.77 27.13A2.4 2.4 0 0 1 8.37 24.73L8.37 20.87C11.05 19.98 11.05 15.52 8.37 14.62L8.37 11.66A2.4 2.4 0 0 1 10.77 9.26Z' },
  { name: 'support', path: 'M17.77 20.5C10.73 21.11 6.14 24.68 6.14 30.29C6.14 33.36 7.67 35.4 9.71 36.93L9.71 39.58A1.45 1.45 0 0 0 11.86 40.86L15.32 38.97C21.95 39.99 28.69 36.93 28.69 29.78L28.69 25.7', accent: 'M29.09 6.32C21.44 6.32 16.34 10.4 16.34 16.01C16.34 21.62 21.44 25.7 29.09 25.7C30.62 25.7 32.16 25.5 33.69 24.99L36.76 26.77A1.69 1.69 0 0 0 39.3 25.31L39.3 22.13C41.13 20.6 41.85 18.56 41.85 16.01C41.85 10.4 36.75 6.32 29.09 6.32M23.99 16.01L24 16.01M29.09 16.01L29.1 16.01M34.2 16.01L34.21 16.01' },
  { name: 'cart', path: 'M6 8.57L9.79 8.57A2.4 2.4 0 0 1 12.11 10.39L16.86 29.38A2.4 2.4 0 0 0 19.18 31.2L36.06 31.2A2.4 2.4 0 0 0 38.37 29.45L41.65 17.79A2.4 2.4 0 0 0 39.34 14.74L13.2 14.74', accent: 'M17.31 35.31A4.11 4.11 0 1 0 25.54 35.31A4.11 4.11 0 1 0 17.31 35.31M30.17 35.31A4.11 4.11 0 1 0 38.4 35.31A4.11 4.11 0 1 0 30.17 35.31' },
  { name: 'member', path: 'M12.42 14.68L35.58 14.68A2.4 2.4 0 0 1 37.98 17.08L37.98 37.91A2.4 2.4 0 0 1 35.58 40.31L12.42 40.31A2.4 2.4 0 0 1 10.02 37.91L10.02 17.08A2.4 2.4 0 0 1 12.42 14.68ZM19.34 14.68L19.34 10.09A2.4 2.4 0 0 1 21.74 7.69L26.26 7.69A2.4 2.4 0 0 1 28.66 10.09L28.66 14.68', accent: 'M18.18 20.51A3.11 3.11 0 1 0 18.18 26.72A3.11 3.11 0 1 0 18.18 20.51M13.52 34.1C13.9 29.44 22.45 29.44 22.84 34.1M28.27 24L32.74 24M28.27 31.77L32.74 31.77' },
  { name: 'prestige', path: 'M11.98 18.02A12.02 12.02 0 1 0 36.02 18.02A12.02 12.02 0 1 0 11.98 18.02', accent: 'M16.49 27.44L14.24 36.81A2.4 2.4 0 0 0 17.72 39.47L22.85 36.68A2.4 2.4 0 0 1 25.15 36.68L30.28 39.47A2.4 2.4 0 0 0 33.76 36.81L31.51 27.44M19.19 18.02A4.81 4.81 0 1 0 28.81 18.02A4.81 4.81 0 1 0 19.19 18.02' },
  { name: 'helpline', path: 'M12.32 13.39C13.95 13.39 15.32 14.45 16.55 15.69C17.87 17.01 18.79 18.29 18.79 19.17C18.79 19.99 18.39 20.67 17.87 21.44C16.68 23.23 16.51 24.68 20.6 28.77C22.82 30.98 24.61 32.09 25.97 32.09C26.82 32.09 27.59 31.75 28.23 31.24C28.95 30.73 29.46 30.47 30.23 30.47C31.08 30.47 32.53 31.33 33.81 32.69C35.51 34.48 37.73 36.95 34.15 40.53C33.04 41.55 31.51 41.98 29.8 41.98C26.23 41.98 20.69 38.48 15.66 33.46C10.46 28.26 7 22.63 7 19.17C7 17.69 7.48 16.33 8.59 15.22C9.61 14.11 10.89 13.39 12.32 13.39ZM28.44 13.6L28.45 13.6M32.24 13.6L32.25 13.6M36.05 13.6L36.06 13.6', accent: 'M24.18 16.58A8.73 7.63 0 1 1 26.91 19.74L21.84 19.95A0.84 0.84 0 0 1 21.35 18.4L24.18 16.58Z' },
  { name: 'coupons', path: 'M27.69 16.07L23.82 25.61M22.1 18.99L22.11 18.99M29.58 22.68L29.59 22.68M37.92 25A4.83 4.83 0 0 1 38.09 33.94L38 36.31A2.33 2.33 0 0 1 35.73 38.55L15.2 39.05A2.26 2.26 0 0 1 12.88 36.9L12.77 34.51A4.83 4.83 0 0 1 8.31 27.76', accent: 'M36.23 27.63L16.3 32.87A2.21 2.21 0 0 1 13.61 31.32L12.99 29.04A4.83 4.83 0 1 1 10.5 19.68L9.96 17.4A2.23 2.23 0 0 1 11.56 14.73L31.49 9.42A2.3 2.3 0 0 1 34.28 10.95L34.99 13.23A4.83 4.83 0 1 1 37.4 22.6L37.89 24.92A2.3 2.3 0 0 1 36.23 27.63Z' },
  { name: 'information', path: 'M10.72 25.2L20.46 31.29A2.4 2.4 0 0 0 22.9 31.35L31.11 26.8A2.4 2.4 0 0 1 34.67 28.9L34.67 38.52A2.4 2.4 0 0 1 32.27 40.92L9.45 40.92A2.4 2.4 0 0 1 7.05 38.52L7.05 27.24A2.4 2.4 0 0 1 10.72 25.2Z', accent: 'M15.79 28.3L11.95 21.07A2.4 2.4 0 0 1 12.94 17.82L31.17 8.11A2.4 2.4 0 0 1 34.41 9.1L39.95 19.41A2.4 2.4 0 0 1 38.93 22.68L34.76 24.82M17.53 22.65L25.79 18.25' },
  { name: 'first-aid-kit', path: 'M10.45 16.02L37.55 16.02A2.4 2.4 0 0 1 39.95 18.42L39.95 35.78A2.4 2.4 0 0 1 37.55 38.18L10.45 38.18A2.4 2.4 0 0 1 8.05 35.78L8.05 18.42A2.4 2.4 0 0 1 10.45 16.02ZM17.8 16.02L17.8 12.22A2.4 2.4 0 0 1 20.2 9.82L27.8 9.82A2.4 2.4 0 0 1 30.2 12.22L30.2 16.02', accent: 'M24 21.34L24 32.86M18.24 27.1L29.76 27.1' },
  { name: 'stethoscope', path: 'M11.58 6.45L9.33 6.45A2.07 2.07 0 0 0 7.26 8.52L7.26 17.25A9.72 9.72 0 0 0 26.7 17.25L26.7 8.52A2.07 2.07 0 0 0 24.63 6.45L22.38 6.45M16.98 26.97L16.98 32.37A9.18 9.18 0 0 0 35.34 32.37L35.34 26.97', accent: 'M29.94 21.57A5.4 5.4 0 1 0 40.74 21.57A5.4 5.4 0 1 0 29.94 21.57' },
  { name: 'life-support', path: 'M7.61 24A16.39 16.39 0 1 0 40.39 24A16.39 16.39 0 1 0 7.61 24M17.25 24A6.75 6.75 0 1 0 30.75 24A6.75 6.75 0 1 0 17.25 24', accent: 'M12.43 12.43L19.18 19.18M35.57 12.43L28.82 19.18M35.57 35.57L28.82 28.82M12.43 35.57L19.18 28.82' },
  { name: 'syringe', path: 'M30.88 13.62L34.38 17.12A2.4 2.4 0 0 1 34.38 20.52L21.02 33.89A2.4 2.4 0 0 1 17.62 33.89L14.11 30.38A2.4 2.4 0 0 1 14.11 26.98L27.48 13.62A2.4 2.4 0 0 1 30.88 13.62ZM32.63 15.37L38.05 9.95M34.11 6L42 13.89', accent: 'M15.86 32.14L6 42M21.29 19.81L24.94 23.46' },
  { name: 'medicine', path: 'M17.46 17.44L8.47 26.45A9.26 9.26 0 0 0 21.55 39.53L28.86 32.23A2.4 2.4 0 0 0 28.86 28.83L17.46 17.44', accent: 'M17.46 17.44L26.46 8.46A9.26 9.26 0 0 1 39.54 21.54L30.56 30.53' },
  { name: 'ambulance', path: 'M10.8 33.6L8.93 33.6A1.73 1.73 0 0 1 7.2 31.87L7.2 14.4A2.4 2.4 0 0 1 9.6 12L24 12A2.4 2.4 0 0 1 26.4 14.4L26.4 33.6M18 33.6L30 33.6M37.2 33.6L39.07 33.6A1.73 1.73 0 0 0 40.8 31.87L40.8 24.99A2.4 2.4 0 0 0 40.1 23.3L34.3 17.5A2.4 2.4 0 0 0 32.61 16.8L26.4 16.8', accent: 'M10.8 33.6a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0M30 33.6a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0M16.8 16.8V26.4M12 21.6H21.6' },
  { name: 'profile', path: 'M8.04 41.86C8.04 30.13 14.43 25.33 24.03 25.33S40.02 30.13 40.02 41.86L8.04 41.86Z', accent: 'M14.43 15.74A9.59 9.59 0 1 0 33.62 15.74A9.59 9.59 0 1 0 14.43 15.74' },
  { name: 'duration', path: circle, accent: 'M24 14V24L30 31' },
  { name: 'edit', path: 'M9.47 34.83L11.07 28.73A2.4 2.4 0 0 1 11.7 27.64L29.26 10.08A2.4 2.4 0 0 1 32.66 10.08L36.8 14.22A2.4 2.4 0 0 1 36.8 17.62L19.18 35.24A2.4 2.4 0 0 1 18.24 35.82L12.55 37.72A2.4 2.4 0 0 1 9.47 34.83Z', accent: 'M8.34 39.12L39.66 39.12' },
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
