import { Schedule } from '../BusinessKit'
import { hearts, specimen } from './cpr-specimen'
import type { Mosaic } from '../TypeMosaic'
import type { Kit } from '../ComponentKit'
import type { Guide } from '../StyleGuide'
import { icons } from './cpr-icons'
import { cprPieces } from './cpr-pieces'

/** The colours in Mode Dark, as on the rest of the site. Only the colours at the top show Mode Light too. */
const red = '#ff4747'
const raised = '#1d1616'
const black = '#120d0d'
const light = '#f7f7f7'
const blue = '#00a0ff'

/** The screens use the typeface of OSM. Until the web files of Chevin are here, the closest free one stands in for it. */
const font = "Chevin, 'M PLUS Rounded 1c'"

/** Only thin and light, as on the titles of the website. */
const mosaic: Mosaic = {
  arrangement: 'right',
  outline: {
    path: 'M165.2 82.1L165.2 290.7Q165.2 296.7 171.2 296.7L244.7 296.7Q338.1 296.7 380.8 268.9Q423.5 241.1 423.5 184.1Q423.5 68.2 258 68.2Q214.2 68.2 170.5 75.5Q165.2 76.9 165.2 82.1ZM152 538.4L152 102.7Q152 86.1 162.6 73.5Q173.2 61 189.1 59Q222.9 55 258 55Q436.7 55 436.7 184.1Q436.7 283.4 318.2 304Q316.9 304 316.9 304.6Q316.9 306 318.2 306Q336.1 313.2 350 333.1Q363.9 353 387.7 405.9L447.3 538.4Q448 541 446.7 543Q445.3 545 442.7 545Q436.1 545 432.8 538.4L375.8 411.2Q361.2 378.8 352.6 362.9Q344 347 335.1 334.1Q326.2 321.2 312.9 317.2Q299.7 313.2 286.1 311.6Q272.5 309.9 244.7 309.9L171.2 309.9Q165.2 309.9 165.2 315.9L165.2 538.4Q165.2 545 158.6 545Q152 545 152 538.4Z',
    points: [[165, 82], [165, 297], [245, 297], [424, 184], [258, 68], [158, 545], [318, 304], [388, 406], [447, 543], [258, 55]],
  },
  weights: [300, 400],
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
  matrix: cprPieces,
  components: {
    corners: [{ name: 'corner-medium', radius: '8px' }, { name: 'corner-label', radius: '8px 8px 8px 0' }, { name: 'corner-pill', radius: '99px' }],
    shadows: [{ name: 'shadow-none', shadow: 'none' }, { name: 'shadow-card', shadow: '0 2px 8px #00000080' }, { name: 'shadow-poster', shadow: '0 14px 28px #000000b3' }],
    kit,
  },
}
