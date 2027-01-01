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
  { name: 'course', path: 'M33.36 25.23L33.36 17.18A5.5 5.5 0 0 0 27.86 11.68L14.23 11.68A5.5 5.5 0 0 0 8.73 17.18L8.73 35.25A5.5 5.5 0 0 0 14.23 40.75L31.39 40.75M16.12 11.68L16.12 9.38A2.13 2.13 0 0 1 18.25 7.25L23.84 7.25A2.13 2.13 0 0 1 25.97 9.38L25.97 11.68M15.62 20.55L26.46 20.55', accent: 'M23.51 32.87A7.88 7.88 0 1 0 39.27 32.87A7.88 7.88 0 1 0 23.51 32.87M31.39 28.43L31.39 32.7A1.2 1.2 0 0 0 31.95 33.71L34.54 35.33' },
  { name: 'cart', path: 'M6.75 9.22L9.57 9.22A3.33 3.33 0 0 1 12.8 11.74L16.55 26.73A5.5 5.5 0 0 0 21.88 30.9L33.13 30.9A5.5 5.5 0 0 0 38.43 26.89L39.77 22.12A5.5 5.5 0 0 0 34.48 15.13L13.65 15.13', accent: 'M22.52 23.01L31.88 23.01M17.59 34.84A3.94 3.94 0 1 0 25.47 34.84A3.94 3.94 0 1 0 17.59 34.84M29.91 34.84A3.94 3.94 0 1 0 37.79 34.84A3.94 3.94 0 1 0 29.91 34.84' },
  { name: 'prestige', path: 'M12.32 18.93A11.68 11.68 0 1 0 35.68 18.93A11.68 11.68 0 1 0 12.32 18.93', accent: 'M16.36 27.92L14.69 35.99A2.4 2.4 0 0 0 18.16 38.61L22.89 36.13A2.4 2.4 0 0 1 25.11 36.13L29.84 38.61A2.4 2.4 0 0 0 33.31 35.99L31.64 27.92M19.24 18.93A4.76 4.76 0 1 0 28.76 18.93A4.76 4.76 0 1 0 19.24 18.93' },
  { name: 'helpline', path: 'M13.07 14.07C14.6 14.07 15.88 15.07 17.03 16.22C18.27 17.46 19.12 18.65 19.12 19.48C19.12 20.25 18.75 20.89 18.27 21.6C17.15 23.28 16.99 24.63 20.82 28.46C22.89 30.54 24.57 31.57 25.84 31.57C26.64 31.57 27.36 31.25 27.96 30.77C28.63 30.3 29.11 30.06 29.83 30.06C30.63 30.06 31.98 30.85 33.18 32.13C34.77 33.8 36.85 36.12 33.5 39.47C32.46 40.42 31.03 40.82 29.43 40.82C26.08 40.82 20.9 37.55 16.2 32.85C11.33 27.98 8.09 22.72 8.09 19.48C8.09 18.1 8.54 16.82 9.58 15.78C10.53 14.75 11.73 14.07 13.07 14.07ZM28.87 14.27L34.45 14.27', accent: 'M24.17 17.06A8.17 7.14 0 1 1 26.72 20.01L21.98 20.21A0.79 0.79 0 0 1 21.52 18.76L24.17 17.06Z' },
  { name: 'first-aid-kit', path: 'M13.37 15.46L34.63 15.46A5.5 5.5 0 0 1 40.13 20.96L40.13 34.63A5.5 5.5 0 0 1 34.63 40.13L13.37 40.13A5.5 5.5 0 0 1 7.87 34.63L7.87 20.96A5.5 5.5 0 0 1 13.37 15.46ZM17.36 15.46L17.36 11.51A3.64 3.64 0 0 1 21 7.87L27 7.87A3.64 3.64 0 0 1 30.64 11.51L30.64 15.46', accent: 'M24 21.63L24 33.96M17.83 27.79L30.17 27.79' },
  { name: 'stethoscope', path: 'M12.15 7.25L10 7.25A1.98 1.98 0 0 0 8.02 9.23L8.02 17.56A9.28 9.28 0 0 0 26.58 17.56L26.58 9.23A1.98 1.98 0 0 0 24.6 7.25L22.45 7.25M17.3 26.83L17.3 31.99A8.76 8.76 0 0 0 34.82 31.99L34.82 26.83', accent: 'M29.67 21.68A5.15 5.15 0 1 0 39.98 21.68A5.15 5.15 0 1 0 29.67 21.68' },
  { name: 'life-support', path: 'M7.26 24A16.74 16.74 0 1 0 40.75 24A16.74 16.74 0 1 0 7.26 24M17.11 24A6.89 6.89 0 1 0 30.9 24A6.89 6.89 0 1 0 17.11 24', accent: 'M24 7.26L24 17.11M24 30.89L24 40.74M7.26 24L17.11 24M30.89 24L40.74 24' },
  { name: 'syringe', path: 'M17.64 14.49L30.36 14.49A3.6 3.6 0 0 1 33.96 18.09L33.96 29.91A3.6 3.6 0 0 1 30.36 33.51L17.64 33.51A3.6 3.6 0 0 1 14.04 29.91L14.04 18.09A3.6 3.6 0 0 1 17.64 14.49ZM24 14.49L24 7.25M16.76 7.25L31.24 7.25', accent: 'M24 33.51L24 40.75M14.04 20.83L20.38 20.83M14.04 27.17L20.38 27.17' },
  { name: 'medicine', path: 'M7 24L7 32.87A7.88 7.88 0 0 0 22.77 32.87L22.77 24M7 24L22.77 24M26.22 32.38A7.39 7.39 0 1 0 41 32.38A7.39 7.39 0 1 0 26.22 32.38', accent: 'M7 24L7 15.13A7.88 7.88 0 0 1 22.77 15.13L22.77 24M30.16 32.38L37.06 32.38' },
  { name: 'siren', path: 'M14.01 33.08L14.01 24A9.99 9.99 0 0 1 33.99 24L33.99 33.08M12.95 33.08L35.05 33.08A3.48 3.48 0 0 1 38.53 36.56L38.53 36.86A3.48 3.48 0 0 1 35.05 40.34L12.95 40.34A3.48 3.48 0 0 1 9.47 36.86L9.47 36.56A3.48 3.48 0 0 1 12.95 33.08Z', accent: 'M24 7.66L24 9.93M24 22.18L24 27.63M6.75 23.09L9.02 23.09M38.98 23.09L41.25 23.09' },
  { name: 'laboratory', path: 'M20.57 10.78L20.94 10.78A4.54 4.54 0 0 1 25.48 15.32L25.48 23.24A4.54 4.54 0 0 1 20.94 27.78L20.57 27.78A4.54 4.54 0 0 1 16.03 23.24L16.03 15.32A4.54 4.54 0 0 1 20.57 10.78ZM20.75 10.78L20.75 7M25.48 15.5A13.03 13.03 0 0 1 28.31 41M10.37 41L36.81 41', accent: 'M14.14 33.92L28.31 33.92' },
  { name: 'hospital-bed', path: 'M6.25 9.21L6.25 39.78M6.25 32.88L41.75 32.88M41.75 39.78L41.75 27.94C41.75 24 39.78 21.04 35.83 21.04L25.06 21.04A5 5 0 0 0 20.06 26.04L20.06 32.88', accent: 'M9.41 24.49A3.75 3.75 0 1 0 16.9 24.49A3.75 3.75 0 1 0 9.41 24.49M27.94 15.12L27.94 8.22M24.49 11.67L31.4 11.67' },
  { name: 'wheelchair', path: 'M20.01 17.23L20.01 23.39A5 5 0 0 0 25.01 28.39L26.17 28.39A5 5 0 0 1 31.17 33.39L31.17 36.87A2.68 2.68 0 0 0 33.85 39.55L36.75 39.55M20.01 22.34L28.38 22.34', accent: 'M16.29 10.72A3.72 3.72 0 1 0 23.73 10.72A3.72 3.72 0 1 0 16.29 10.72M15.36 23.27A9.76 9.76 0 1 0 30.24 34.43' },
  { name: 'life-vest', path: 'M16.92 7L19 7C19 16 29 16 29 7L31.08 7A1.92 1.92 0 0 1 33 8.92L33 14C33 18 39 18 39 23L39 36A5 5 0 0 1 34 41L14 41A5 5 0 0 1 9 36L9 23C9 18 15 18 15 14L15 8.92A1.92 1.92 0 0 1 16.92 7Z', accent: 'M24 14L24 41M15 27L33 27M15 34L33 34' },
  { name: 'x-ray', path: 'M13.9 7.01L34.1 7.01A5 5 0 0 1 39.1 12.01L39.1 35.99A5 5 0 0 1 34.1 40.99L13.9 40.99A5 5 0 0 1 8.9 35.99L8.9 12.01A5 5 0 0 1 13.9 7.01Z', accent: 'M24 12.67L24 35.33M15.5 20.22C18.34 16.45 29.66 16.45 32.5 20.22M15.5 26.83C18.34 23.06 29.66 23.06 32.5 26.83M17.39 33.44C19.28 29.66 28.72 29.66 30.61 33.44' },
  { name: 'hand-hygiene', path: 'M18 20L30 20A5 5 0 0 1 35 25L35 36A5 5 0 0 1 30 41L18 41A5 5 0 0 1 13 36L13 25A5 5 0 0 1 18 20ZM19 20L19 16.88A2.88 2.88 0 0 1 21.88 14L26.12 14A2.88 2.88 0 0 1 29 16.88L29 20', accent: 'M24 14L24 10A3 3 0 0 0 21 7L14.92 7A1.92 1.92 0 0 0 13 8.92L13 11M24 7L29 7M18 27L30 27M18 33L25 33' },
  { name: 'ambulance', path: 'M10.8 33.6L8.93 33.6A1.73 1.73 0 0 1 7.2 31.87L7.2 16.8A4.8 4.8 0 0 1 12 12L21.6 12A4.8 4.8 0 0 1 26.4 16.8L26.4 33.6M18 33.6L30 33.6M37.2 33.6L39.07 33.6A1.73 1.73 0 0 0 40.8 31.87L40.8 25.99A4.8 4.8 0 0 0 39.39 22.59L35.01 18.21A4.8 4.8 0 0 0 31.61 16.8L26.4 16.8', accent: 'M10.8 33.6a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0M30 33.6a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0M16.8 16.8V26.4M12 21.6H21.6' },
  { name: 'mail', path: 'M8.33 23.02L8.33 35.15A5.5 5.5 0 0 0 13.83 40.65L34.17 40.65A5.5 5.5 0 0 0 39.67 35.15L39.67 23.02M8.33 23.02L20.88 31.66A5.5 5.5 0 0 0 27.12 31.66L39.67 23.02', accent: 'M13.22 26.35L13.22 12.85A5.5 5.5 0 0 1 18.72 7.35L29.28 7.35A5.5 5.5 0 0 1 34.78 12.85L34.78 26.35M19.59 16.16L28.41 16.16' },
  { name: 'discount', path: 'M18.83 29.17L29.17 18.83M18.83 19.3L18.84 19.3M29.17 28.7L29.18 28.7', accent: 'M12.53 8.96L35.47 8.96A4.51 4.51 0 0 1 39.98 13.47L39.98 18.36C36.22 19.77 36.22 28.23 39.98 29.64L39.98 34.53A4.51 4.51 0 0 1 35.47 39.04L12.53 39.04A4.51 4.51 0 0 1 8.02 34.53L8.02 29.64C11.78 28.23 11.78 19.77 8.02 18.36L8.02 13.47A4.51 4.51 0 0 1 12.53 8.96Z' },
  { name: 'member', path: 'M15.14 14.43L32.86 14.43A5.5 5.5 0 0 1 38.36 19.93L38.36 35.25A5.5 5.5 0 0 1 32.86 40.75L15.14 40.75A5.5 5.5 0 0 1 9.64 35.25L9.64 19.93A5.5 5.5 0 0 1 15.14 14.43ZM19.21 14.43L19.21 10.7A3.45 3.45 0 0 1 22.66 7.25L25.34 7.25A3.45 3.45 0 0 1 28.79 10.7L28.79 14.43', accent: 'M20.21 23.5A3.79 3.79 0 1 0 27.79 23.5A3.79 3.79 0 1 0 20.21 23.5M16.52 35.47C17.02 28.99 30.98 28.99 31.48 35.47' },
  { name: 'vote', path: 'M7.25 28.93L40.75 28.93M11.19 28.93L11.19 35.25A5.5 5.5 0 0 0 16.69 40.75L31.31 40.75A5.5 5.5 0 0 0 36.81 35.25L36.81 28.93', accent: 'M16.12 28.93L16.12 12.75A5.5 5.5 0 0 1 21.62 7.25L26.38 7.25A5.5 5.5 0 0 1 31.88 12.75L31.88 28.93M20.55 18.09L21.83 19.37A1.58 1.58 0 0 0 24.13 19.31L27.45 15.62' },
  { name: 'support', path: 'M18.1 20.68C11.43 21.26 7.08 24.65 7.08 29.96C7.08 32.86 8.53 34.8 10.46 36.25L10.46 38.76A1.38 1.38 0 0 0 12.5 39.97L15.78 38.18C22.06 39.14 28.44 36.25 28.44 29.48L28.44 25.61', accent: 'M28.83 7.25C21.58 7.25 16.74 11.12 16.74 16.43C16.74 21.75 21.58 25.61 28.83 25.61C30.28 25.61 31.73 25.42 33.18 24.94L36.08 26.63A1.6 1.6 0 0 0 38.49 25.25L38.49 22.23C40.23 20.78 40.91 18.85 40.91 16.43C40.91 11.12 36.07 7.25 28.83 7.25M23.99 16.43L24 16.43M28.83 16.43L28.84 16.43M33.66 16.43L33.67 16.43' },
  { name: 'coupons', path: 'M13.14 15.85L13.14 11.62A3.91 3.91 0 0 1 17.05 7.71L30.95 7.71A3.91 3.91 0 0 1 34.86 11.62L34.86 15.85M14.95 28.07L23.09 28.07', accent: 'M12.31 15.85L35.69 15.85A3.7 3.7 0 0 1 39.39 19.55L39.39 23.55C36.22 24.45 36.22 31.69 39.39 32.6L39.39 36.6A3.69 3.69 0 0 1 35.7 40.29L12.3 40.29A3.69 3.69 0 0 1 8.61 36.6L8.61 32.6C11.78 31.69 11.78 24.45 8.61 23.55L8.61 19.55A3.7 3.7 0 0 1 12.31 15.85ZM29.88 23.09L29.88 33.05' },
  { name: 'information', path: 'M13.51 8.95L34.49 8.95A5.5 5.5 0 0 1 39.99 14.45L39.99 33.55A5.5 5.5 0 0 1 34.49 39.05L13.51 39.05A5.5 5.5 0 0 1 8.01 33.55L8.01 14.45A5.5 5.5 0 0 1 13.51 8.95Z', accent: 'M30.7 15.06L30.94 15.06A2.94 2.94 0 0 1 33.88 18L33.88 18.24A2.94 2.94 0 0 1 30.94 21.18L30.7 21.18A2.94 2.94 0 0 1 27.76 18.24L27.76 18A2.94 2.94 0 0 1 30.7 15.06ZM14.12 18.36L21.18 18.36M14.12 30.59L28.7 30.59' },
  { name: 'profile', path: 'M9.03 40.75C9.03 29.75 15.03 25.25 24.03 25.25S39.03 29.75 39.03 40.75L9.03 40.75Z', accent: 'M15.03 16.25A9 9 0 1 0 33.03 16.25A9 9 0 1 0 15.03 16.25' },
  { name: 'duration', path: circle, accent: 'M24 14V24L30 31' },
  { name: 'edit', path: 'M8.16 35.3L9.73 29.31A3 3 0 0 1 10.51 27.95L29.55 8.92A3 3 0 0 1 33.79 8.92L37.85 12.98A3 3 0 0 1 37.85 17.22L18.75 36.33A3 3 0 0 1 17.58 37.05L12.01 38.91A3 3 0 0 1 8.16 35.3Z', accent: 'M6.75 40.66L41.25 40.66' },
  { name: 'search', path: 'M20.5 8a12.5 12.5 0 1 0 0 25a12.5 12.5 0 1 0 0 -25', accent: 'M29.5 29.5L40 40' },
]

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
