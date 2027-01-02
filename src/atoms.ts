/** The four foundations of every brand, for the reels that swap them. Plain is what the components look like before any brand. */
export type Atoms = {
  /** In Mode Dark the main colour, what is behind, what is in front and what sits on the main colour; then in Mode Light what is behind, the main colour and what sits on it. */
  colors: [main: string, behind: string, front: string, on: string, lightBehind: string, lightMain: string, lightOn: string]
  /** The family, and its weight for text and for large numbers. */
  type: [family: string, text: number, display: number]
  /** The radius of a button. A large one makes pills. */
  corner: number
  /** Four icons on a 48px grid, with the thickness and the ends of their lines. */
  icons: [string, string, string, string]
  stroke: number
  cap: 'round' | 'butt'
}

export type Brand = 'osm' | 'smartspanner' | 'eco' | 'cpr' | 'nebulae' | 'slagen'

export const atoms: Record<'plain' | Brand, Atoms> = {
  plain: {
    colors: ['#8f8f8f', '#111111', '#e6e6e6', '#111111', '#dedede', '#5a5a5a', '#ffffff'],
    type: ['Arial, sans-serif', 400, 400],
    corner: 12,
    stroke: 2.2,
    cap: 'butt',
    icons: [
      'M10 10H38V38H10Z',
      'M24 8a16 16 0 1 0 .01 0Z',
      'M24 9L41 39H7Z',
      'M8 24H40M24 8V40',
    ],
  },
  osm: {
    colors: ['#f24341', '#120d0d', '#fafafa', '#120d0d', '#fafafa', '#f50000', '#fafafa'],
    type: ["'M PLUS Rounded 1c', sans-serif", 300, 100],
    corner: 99,
    stroke: 1.8,
    cap: 'round',
    icons: [
      'M40.88 14.24A19.5 19.5 0 1 1 32.29 6.35M24 13.5v21M13.5 24h21M21 16.5l3 -3l3 3M21 31.5l3 3l3 -3M16.5 21l-3 3l3 3M31.5 21l3 3l-3 3',
      'M40.88 14.24A19.5 19.5 0 1 1 32.29 6.35M15.5 32.5h17M18 28.5v-5M24 28.5v-12M30 28.5v-8',
      'M40.88 14.24A19.5 19.5 0 1 1 32.29 6.35M31.4 15.2A11.5 11.5 0 1 0 35 20.5M26 26l-6.5 2.5l2.5 -6.5l6.5 -2.5l-1.4 3.6',
      'M40.88 14.24A19.5 19.5 0 1 1 32.29 6.35M17 29.5c1.5 -2 2 -4 2 -7a5 5 0 0 1 10 0c0 3 .5 5 2 7H21.5M22 32.5a2.2 2.2 0 0 0 4 0M24 15v2.5',
    ],
  },
  smartspanner: {
    colors: ['#f0ac27', '#0e0d0b', '#fef9eb', '#0e0d0b', '#fef9eb', '#f5af00', '#16140d'],
    type: ['Montserrat, sans-serif', 700, 700],
    corner: 0,
    stroke: 2.8,
    cap: 'butt',
    icons: [
      'M24 13.2a13.2 13.2 0 1 0 0 26.4a13.2 13.2 0 1 0 0 -26.4M18 8.4H30M24 8.4V13.2M33.33 17.07L35.88 14.52M24 20.4V26.4L28.8 31.2',
      'M22.3 12.6H10.7V39.1H37.3V12.6H25.7M17.9 12.6V17H30.2V12.6M20.1 11.4H21.1V11.7A2.9 2.9 0 0 1 26.9 11.7V12.6H27.9M18.3 26.4L22.6 30.7L31.6 21.6',
      'M24 8.5a15.5 15.5 0 1 0 0 31.1a15.5 15.5 0 1 0 0 -31.1M24 22.3a1.7 1.7 0 1 0 0 3.4a1.7 1.7 0 1 0 0 -3.4M23.9 24.2L33.4 12.7M23.9 16L24.1 13.6M18.8 17.9L17.2 16M16 22.7L13.6 22.3M17 28.1L14.9 29.2M21.2 31.6L20.4 33.9M26.8 31.5L27.5 33.9M30.9 28.1L33 29.2M31.9 22.7L34.3 22.3M24 23.4a0.6 0.6 0 1 0 0 1.2a0.6 0.6 0 1 0 0 -1.2',
      'M23.9 18.8a5.2 5.2 0 1 0 0 10.4a5.2 5.2 0 1 0 0 -10.4M20.9 9.1L26.9 9.2L28.1 13.6L30.7 15.2L35 13.4L38.6 19.8L35.1 22.4L35 25.5L38.6 28.3L35 34.6L30.8 32.9L28.2 34.4L27.6 38.9L20.2 38.9L19.7 34.4L17.1 32.9L12.9 34.7L9.2 28.3L12.8 25.5L12.8 22.5L9.2 19.8L12.9 13.4L17.1 15.2L19.7 13.6Z',
    ],
  },
  eco: {
    colors: ['#31bd32', '#090c09', '#f5f5f5', '#090c09', '#f5f5f5', '#00ab00', '#0d0d0d'],
    type: ["'Fira Sans', sans-serif", 500, 500],
    corner: 8,
    stroke: 2.4,
    cap: 'round',
    icons: [
      'M7 36L18.5 19.5L28.5 30L40.5 12.5M30 13.5L40.5 12.5L41.5 23',
      'M24 8a16 16 0 1 0 0 32a16 16 0 1 0 0 -32M31 17L28 27.5L17 31L20 20.5Z',
      'M29 18a6 6 0 1 0 0 12a6 6 0 1 0 0 -12M28.5 36A12 12 0 0 1 27.6 12.1M28.2 42A18 18 0 0 1 26.9 6.1',
      'M24 8a8 8 0 1 0 0 16a8 8 0 1 0 0 -16M8.5 39.5C9 31.5 15.5 27.5 24 27.5C32.5 27.5 39 31.5 39.5 39.5Z',
    ],
  },
  cpr: {
    colors: ['#26a2fa', '#120d0d', '#f7f7f7', '#120d0d', '#f7f7f7', '#26a2fa', '#120d0d'],
    type: ["'M PLUS Rounded 1c', sans-serif", 300, 300],
    corner: 99,
    stroke: 2.2,
    cap: 'round',
    icons: [
      'M34 21V11.5H9V41H21M16.5 11.5V7H26.5V11.5M14 18.5H17M14 25.5H17M14 32.5H17M22 18.5H29',
      'M9.6 14.4H38.4V40.8H9.6ZM19.2 14.4V7.2H28.8V14.4',
      'M8 22V41H40V22L24 33ZM8 41L19.5 30.5M40 41L28.5 30.5',
      'M6 9H11.5L17 31H37L41.5 15H13M20 36a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0 -5M34 36a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0 -5',
    ],
  },
  nebulae: {
    colors: ['#e54397', '#0a0b10', '#ffffff', '#0a0b10', '#ffffff', '#ec008c', '#000023'],
    type: ["'Space Mono', monospace", 700, 700],
    corner: 0,
    stroke: 3.6,
    cap: 'butt',
    icons: [
      'M37.7 35.1L34.9 35.1Q33.3 35.1 33.3 33.5L33.3 28.1Q33.3 25.1 29.9 24.0M37.7 12.9L34.9 12.9Q33.3 12.9 33.3 14.5L33.3 19.9Q33.3 22.9 29.9 24.0M7.5 30.3L9.0 27.9Q9.7 26.5 11.1 27.3L15.8 30.0Q18.4 31.5 21.1 29.1M26.8 41.4L28.2 39.0Q29.0 37.6 27.6 36.8L22.9 34.1Q20.3 32.6 21.1 29.1M26.8 6.6L28.2 9.0Q29.0 10.4 27.6 11.2L22.9 13.9Q20.3 15.4 21.1 18.9M7.5 17.7L9.0 20.1Q9.7 21.5 11.1 20.7L15.8 18.0Q18.4 16.5 21.1 18.9M24 19.6a4.4 4.4 0 1 0 0 8.8a4.4 4.4 0 1 0 0 -8.8',
      'M7 12L18 23Q19 24 18 25L7 36M23 37H41',
      'M13 7a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0 -9M35 7a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0 -9M13 32a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0 -9M13 16V32M35 16V19Q35 24 30 24H18Q13 24 13 29',
      'M12 21H36Q39 21 39 24V38Q39 41 36 41H12Q9 41 9 38V24Q9 21 12 21M15 21V16Q15 7 24 7Q33 7 33 16V21M24 28V34',
    ],
  },
  slagen: {
    colors: ['#5597fc', '#090c10', '#cccfd1', '#090c10', '#cccfd1', '#084d9b', '#ffffff'],
    type: ["'Zilla Slab', serif", 500, 300],
    corner: 0,
    stroke: 2.2,
    cap: 'butt',
    icons: [
      'M7 41L33 15M33 15L36 7L41 12L33 15M29 19C36 26 20 28 27 38',
      'M18 7L8 12.5L5.5 38H11L13.5 21V41.5H34.5V21L37 38H42.5L40 12.5L30 7L24 12ZM24 12V41.5',
      'M8 8H40V40H8ZM8 24L24 8M8 40L40 8M24 40L40 24',
      'M8 12H40V40H8ZM8 21H40M16 7V15M32 7V15M18 31L22.5 35L31 26',
    ],
  },
}
