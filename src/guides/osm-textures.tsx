/** The lines of the covers and the cards: every half circle goes on into the next one, up and down. */
const [reach, step] = [480, 24]
const lines = Array.from({ length: reach / step - 1 }, (_, index) => (index + 1) * step)
const path = [-1, 0, 1, 2, 3, 4].flatMap(turn => {
  const x = turn * reach
  const up = turn % 2 === 0
  const [near, far] = up ? [200, 360] : [360, 200]
  // Each line goes around its centre, and then straight on to the next centre.
  return lines.map(size => `M${x - size} ${near}A${size} ${size} 0 0 ${up ? 1 : 0} ${x + size} ${near}V${far}`)
}).join('')

export const pattern = <path d={path} fill="none" stroke="currentColor" strokeWidth="4" />
