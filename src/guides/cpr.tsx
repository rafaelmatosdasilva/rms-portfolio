import { chevin } from './chevin'
import { Schedule } from '../BusinessKit'
import { hearts, specimen } from './cpr-specimen'
import { cprLetter } from './letters'
import type { Mosaic } from '../TypeMosaic'
import type { Kit } from '../ComponentKit'
import type { Guide } from '../StyleGuide'
import { icons } from './cpr-icons'
import { cprPieces } from './cpr-pieces'

/** The colours in Mode Dark, as on the rest of the site. Only the colours at the top show Mode Light too. */
const red = '#f24341'
const raised = '#1d1616'
const black = '#120d0d'
const light = '#f7f7f7'
const blue = '#26a2fa'

/** The screens use the typeface of OSM. Its files are not in this public repository. Without them the closest free one stands in for it. */
const font = "Chevin, sans-serif"

/** Only thin and light, as on the titles of the website. */
const mosaic: Mosaic = {
  arrangement: 'right',
  letter: cprLetter,
  weights: [300, 500],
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
    title: { name: 'Chevin', family: font, credit: 'Nick Cooke', drawings: chevin },
    mosaic,
    sizes: { xxl: 96, xl: 64, l: 42, m: 28, s: 17 },
    weights: { thin: 100, light: 300 },
    word: { text: 'HEART', width: 2.79 },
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
