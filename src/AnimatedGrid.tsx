import { cloneElement, useEffect, useRef, type CSSProperties, type ReactElement } from 'react'
import { useOffscreen } from './offscreen'

type Tile = readonly [x: number, y: number, width: number, height: number]

const width = 1920
const height = 1080
const radius = 16
const gutter = 24

// Tile positions follow the Hero Image component in the Portfolio design file. The wide
// tiles at the top and bottom of Smartspanner are split in two, so that the columns can
// slide past each other.
const grids = {
  eco: { hover: ['up', 'down', 'up', 'down'], tiles: [[0, 0, 462, 114], [0, 138, 462, 528], [0, 690, 462, 390], [486, 0, 462, 528], [486, 552, 462, 528], [972, 0, 462, 390], [972, 414, 462, 390], [972, 828, 462, 252], [1458, 0, 462, 252], [1458, 276, 462, 390], [1458, 690, 462, 390]] },
  osm: { hover: ['up', 'down', 'up', 'down'], tiles: [[0, 0, 462, 528], [0, 552, 462, 528], [486, 0, 462, 252], [486, 276, 462, 390], [486, 690, 462, 390], [972, 0, 462, 252], [972, 276, 462, 528], [972, 828, 462, 252], [1458, 0, 462, 528], [1458, 552, 462, 528]] },
  smartspanner: { hover: ['up', 'down', 'up', 'down'], tiles: [[0, 0, 462, 390], [0, 414, 462, 528], [0, 966, 462, 114], [486, 966, 462, 114], [486, 0, 462, 114], [972, 0, 462, 114], [486, 138, 462, 390], [486, 552, 462, 390], [972, 138, 462, 528], [972, 690, 462, 390], [1458, 0, 462, 390], [1458, 414, 462, 666]] },
  nebulae: { hover: ['up', 'down', 'up', 'down'], tiles: [[0, 0, 462, 252], [0, 276, 462, 804], [486, 0, 462, 390], [486, 414, 462, 390], [486, 828, 462, 252], [972, 0, 462, 252], [972, 276, 462, 390], [972, 690, 462, 390], [1458, 0, 462, 528], [1458, 552, 462, 528]] },
  cpr: { hover: ['up', 'down', 'up', 'down'], tiles: [[0, 0, 462, 390], [0, 414, 462, 390], [0, 828, 462, 252], [486, 0, 462, 114], [486, 138, 462, 804], [486, 966, 462, 114], [972, 0, 462, 252], [972, 276, 462, 390], [972, 690, 462, 390], [1458, 0, 462, 804], [1458, 828, 462, 252]] },
  slagen: { hover: ['up', 'down', 'up', 'down'], tiles: [[0, 0, 462, 390], [0, 414, 462, 390], [0, 828, 462, 252], [486, 0, 462, 390], [486, 414, 462, 390], [486, 828, 462, 252], [972, 0, 462, 252], [972, 276, 462, 390], [972, 690, 462, 390], [1458, 0, 462, 390], [1458, 414, 462, 666]] },
  wisecrop: { hover: ['up', 'down', 'up', 'down'], tiles: [[0, 0, 462, 390], [0, 414, 462, 390], [0, 828, 462, 252], [486, 0, 462, 252], [486, 276, 462, 390], [486, 690, 462, 390], [972, 0, 462, 252], [972, 276, 462, 528], [972, 828, 462, 252], [1458, 0, 462, 390], [1458, 414, 462, 666]] },
  session: { hover: ['up', 'down', 'up', 'down'], tiles: [[0, 0, 462, 390], [0, 414, 462, 528], [0, 966, 462, 114], [486, 0, 462, 114], [486, 138, 462, 390], [486, 552, 462, 528], [972, 0, 462, 666], [972, 690, 462, 390], [1458, 0, 462, 390], [1458, 414, 462, 666]] },
} satisfies Record<string, { hover: readonly ('up' | 'down')[]; tiles: readonly Tile[] }>

/** Repeats the outer tiles above and below the grid, to fill the edges while columns slide. */
function withOverflow(tiles: readonly Tile[]) {
  const period = height + gutter
  return tiles.flatMap(([x, y, w, h]) => {
    const places = [y]
    if (y === 0) places.push(period)
    if (y + h === height) places.push(y - period)
    return places.map(top => ({ x, y, w, h, top }))
  })
}

const percent = (part: number, whole: number) => `${(part / whole) * 100}%`

type ImageElement = ReactElement<{ alt?: string; className?: string; style?: CSSProperties }>

/**
 * Shows a project image as its separate tiles. In project cards, the columns slide
 * up or down on hover and while scrolling (see index.css). Columns that share a wide
 * tile move the same way, so the gaps between tiles never get shorter. All tiles that go
 * the same way move as one layer, which keeps scrolling light. The gaps are
 * transparent and show the background of the card or page.
 */
export default function AnimatedGrid({ grid, children }: { grid: keyof typeof grids; children: ImageElement }) {
  const { hover, tiles } = grids[grid]
  const frame = useRef<HTMLDivElement>(null)
  useOffscreen(frame)

  // Once the page itself has loaded, the grids further down load too, so that they are there before the visitor is.
  useEffect(() => {
    const load = () => frame.current?.querySelectorAll('img').forEach(image => { image.loading = 'eager' })
    if (document.readyState === 'complete') return load()
    addEventListener('load', load, { once: true })
    return () => removeEventListener('load', load)
  }, [])

  return (
    <div ref={frame} role="img" aria-label={children.props.alt} className="absolute inset-0 overflow-hidden pointer-events-none" style={{ containerType: 'size' }}>
      <div className="absolute left-1/2 top-1/2" style={{ width: 'max(100cqw, 177.7778cqh)', aspectRatio: '16 / 9', translate: '-50% -50%' }}>
        {(['up', 'down'] as const).map(way => (
          <div key={way} data-grid-slide={way} className="absolute inset-0">
            {withOverflow(tiles).filter(({ x, w }) => hover[Math.round((x + w - 462) / 486)] === way).map(({ x, y, w, h, top }) => (
              <div key={`${x}-${top}`} data-grid-tile className="absolute overflow-hidden" style={{ left: percent(x, width), top: percent(top, height), width: percent(w, width), height: percent(h, height), '--column': Math.round(x / 486), borderRadius: `${percent(radius, w)} / ${percent(radius, h)}` } as CSSProperties}>
                {cloneElement(children, {
                  alt: '',
                  className: 'absolute max-w-none',
                  style: { left: percent(-x, w), top: percent(-y, h), width: percent(width, w), height: percent(height, h) },
                })}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
