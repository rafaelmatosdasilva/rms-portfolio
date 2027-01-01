/** The main colour, the cards and the page of the projects that the header of the home page takes its colours from, as tokens in index.css. */
const palettes = {
  osm: ['--osm-vital-red', '--osm-metal-black', '--osm-tertiary'],
  eco: ['--eco-primary', '--eco-secondary', '--eco-tertiary'],
  smartspanner: ['--smartspanner-primary', '--smartspanner-secondary', '--smartspanner-tertiary'],
  nebulae: ['--nebulae-electric-pink', '--nebulae-deep-black', '--nebulae-tertiary'],
  slagen: ['--slagen-zonen-primary', '--slagen-zonen-secondary', '--slagen-zonen-tertiary'],
}
export type Palette = keyof typeof palettes

const storageKey = 'session-palette'
const token = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim()
const channels = (color: string) => color.startsWith('#') ? [1, 3, 5].map(start => parseInt(color.slice(start, start + 2), 16)) : (color.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number)

/** The project whose colour the header has right now. Halfway between two colours it is the nearest one. */
export function headerPalette() {
  const header = document.querySelector('.home-header')
  if (!header) return undefined
  const now = channels(getComputedStyle(header).getPropertyValue('--header-color').trim())
  const distance = (name: Palette) => channels(token(palettes[name][0])).reduce((sum, channel, index) => sum + (channel - now[index]) ** 2, 0)
  return (Object.keys(palettes) as Palette[]).sort((a, b) => distance(a) - distance(b))[0]
}

/** The project that the booking page was opened with. It goes with the page in the history. A reload can lose that, when the address is
    redirected on the way, so there it comes from the storage of the tab. */
function sessionPalette() {
  const { palette } = (history.state ?? {}) as { palette?: Palette }
  const [visit] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
  try {
    if (palette) sessionStorage.setItem(storageKey, palette)
    else if (visit?.type === 'reload') return sessionStorage.getItem(storageKey) as Palette | null
    else sessionStorage.removeItem(storageKey)
  } catch { /* Without storage only the history has it. */ }
  return palette
}

/** The colours of the booking page: those of the home page when its button was pressed, or its own yellow. */
export function sessionColors() {
  const palette = sessionPalette()
  if (!palette || !(palette in palettes)) return { own: true, main: '#fff876', card: '#1a1a17', page: '#11110e' }
  const [main, card, page] = palettes[palette].map(token)
  return { own: false, main, card, page }
}
