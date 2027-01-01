import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import AtomReels, { type ReelWords } from './AtomReels'
import type { Brand } from './atoms'
import ComponentKit, { type Kit } from './ComponentKit'
import ComponentMatrix, { type MatrixWords } from './ComponentMatrix'
import StateCard, { type Specimen } from './StateCard'
import { Characters, Outline, type Mosaic } from './TypeMosaic'

type Detail = { at: [number, number]; to: [number, number] }

/** A colour of the brand, by its token in index.css. It has one value in Mode Light and one in Mode Dark, the one this portfolio uses. */
type Color = { token: string; light: string; dark: string; pantone?: string; cmyk?: string }

type Icon = { name: string; path: string; /** Asks for attention, so it takes the main colour. */ signal?: boolean; /** The part of the icon in the second colour. */ accent?: string }

/** Everything a project has to give to fill the sheet. The layout is the same on every project; only this changes. */
export type Guide = {
  /** The project, for screen readers. */
  project: string
  look: { /** The corner of the brand on a shape 48 high, for the squares under the icon. */ radius: number }
  /** The primary, secondary and tertiary colours. */
  colors: [Color, Color, Color]
  /** The light neutral of the brand, for grids and characters. Without one it is the third colour in Mode Light. */
  neutral?: string
  /** The other colours, in the order of the spectrum. */
  others: string[]
  type: {
    /** A letter and some characters of the typeface, among the colours. */
    mosaic: Mosaic
    /** The font for titles. The CSS family has to be in index.css. */
    title: { name: string; family: string; /** Left out until the typeface is confirmed. */ credit?: string }
    /** The colour behind the composition. */
    background: string
    /** The font for the rest of the text, when it is another one. */
    text?: { name: string; family: string }
    /** Sizes in pixels by step, from XXL to XS, and weights by name. */
    sizes: Record<string, number>
    weights: Record<string, number>
    /** What the largest style says, a word of the project, and how long it is at a font size of 1. Measure it again when it changes. */
    word: { text: string; width: number; /** In the main colour on every screen, and not only on phones. */ main?: boolean }
    /** The five or six text styles, from the largest. The others are the same two letters on one line below the word, in proportion to it. */
    styles: { size: string; weight: string; font?: 'text' }[]
  }
  /** The lines and circles that the large icon really follows, as [x, y, radius] for the circles. They are counted in squares from the
      middle of the grid. The stroke is one or two squares wide, so it always fills whole squares. */
  iconLines: { squares: 1 | 2; x: number[]; y: number[]; circles: [number, number, number][] }
  /** The icon that is drawn large, over its construction. */
  icon: string
  /** Its longest side with the line, on the 48px grid. Every project scales its icon from this to the same size. */
  iconSize: number
  /** The line around every icon, if there is one. */
  ring?: string
  /** The colour behind the icons. */
  iconBackground: string
  /** White or black by default, whichever reads better. */
  iconColor?: string
  /** The second colour of icons with two. */
  iconAccent?: string
  /** What the icons are like. */
  traits: { stroke: keyof typeof strokeWidth; ends: 'round' | 'square'; corners: 'round' | 'square' }
  /** What the large icon shows of that, on its 48px grid. */
  callouts: {
    /** Whether its line comes back to where it starts. An open one can have both ends of the gap, to measure it. */
    stroke: { is: 'open' | 'closed'; at: [number, number][] }
    /** Details with a circle around them: where they are, and where their label starts. */
    ends: Detail
    corners?: Detail
  }
  /** Icons on a 48px grid. */
  icons: Icon[]
  /** The foundations on reels, next to the components they make. Left out until the project has them. */
  reels?: { brand: Brand; words: ReelWords }
  /** One real component with its states. It takes the place of the reels, the matrix and the components. */
  specimen?: Specimen
  /** What the components say that grow out of the foundations. */
  matrix: MatrixWords
  /** The components, on one background. */
  components: {
    /** The corners and the shadows of the brand, by the names of their tokens. A corner with a path has the shape of that path, on 96 by 64. */
    corners: { name: string; radius?: string; path?: string }[]
    shadows: { name: string; shadow: string }[]
    /** The small ones, which are the same on every project and dressed by its kit. */
    kit: Kit
  }
  /** The page layouts of the project, when it has a system for them. They close the sheet. */
  layouts?: ReactNode
}

/** The choices behind a set of icons, each drawn on 48 by 32. */
const strokeWidth = { thin: 1.5, regular: 2.4, bold: 3.6 }

const dark = '#000000'
const light = '#ffffff'

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map(start => {
    const value = parseInt(hex.slice(start, start + 2), 16) / 255
    return value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4
  })
  return .2126 * r + .7152 * g + .0722 * b
}

function contrast(a: string, b: string) {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y)
  return (high + .05) / (low + .05)
}

/** The longest side of the icon over its construction, the same on every project. Its grid and its callouts follow. */
const drawnSize = 34

/** From the circle around a detail, slanted to the height of the label and then level to where that starts. */
const reach = 2.4
function leader({ at: [x, y], to: [labelX, labelY] }: Detail) {
  const [right, down] = [Math.sign(labelX - x), Math.sign(labelY - y)]
  const [startX, startY] = [x + right * reach * Math.SQRT1_2, y + down * reach * Math.SQRT1_2]
  return `M${startX} ${startY}L${startX + right * Math.abs(labelY - startY)} ${labelY}H${labelX}`
}

/** The label colour that reads best on a background. */
const labelOn = (background: string) => contrast(background, light) >= 4.5 || contrast(background, light) > contrast(background, dark) ? light : dark

/** How many icons are there at a time, in four columns of four. */
const [columns, shown] = [4, 16]

/** The icons. When there are more than fit they move like a queue, one column at a time. One comes in at the top, pushes the others down and the last one goes out. */
function Icons({ icons, ring }: { icons: Icon[]; ring: string }) {
  const list = useRef<HTMLUListElement>(null)
  /** The icon in every place, row by row. The ones after the last place are waiting for their turn. */
  const [order, setOrder] = useState(() => icons.map((_, index) => index))
  /** The column that has just moved, and the icon that goes out of it. */
  const [moved, setMoved] = useState<{ column: number; out: number }>()

  useEffect(() => {
    if (icons.length <= shown || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let turn = 0
    let column = 0
    let next = icons.map((_, index) => index)
    const observer = new IntersectionObserver(([{ isIntersecting }]) => {
      clearInterval(turn)
      if (isIntersecting) turn = window.setInterval(() => {
        const places = Array.from({ length: shown / columns }, (_, row) => row * columns + column)
        const out = next[places[places.length - 1]]
        const before = next
        next = [...before]
        places.forEach((place, row) => { next[place] = row ? before[places[row - 1]] : before[shown] })
        next.splice(shown, 1)
        next.push(out)
        setOrder(next)
        setMoved({ column, out })
        // First, third, second, fourth, so it does not read as a wave.
        column = [2, 3, 1, 0][column]
      }, 1400)
    })
    observer.observe(list.current!)
    return () => {
      observer.disconnect()
      clearInterval(turn)
    }
  }, [icons])

  useLayoutEffect(() => {
    if (!moved) return
    const items = [...list.current!.children] as HTMLElement[]
    const at = (place: number) => items[order[place]]
    const step = at(columns).offsetTop - at(0).offsetTop
    const timing = { duration: 700, easing: 'cubic-bezier(.65, 0, .2, 1)' }
    for (let place = moved.column; place < shown; place += columns) {
      at(place).animate({ translate: [`0 ${-step}px`, '0 0'], opacity: [place < columns ? 0 : 1, 1] }, timing)
    }
    items[moved.out].animate({ translate: ['0 0', `0 ${step}px`], opacity: [1, 0], display: ['block', 'block'] }, timing)
  }, [moved, order])

  return (
    <ul ref={list} className="guide-icons">
      {icons.map(({ name, path, signal, accent }, index) => {
        const place = order.indexOf(index)
        const waiting = place >= shown
        // The one that goes out does so from the last row of its column.
        const [row, column] = waiting && moved?.out === index ? [shown / columns - 1, moved.column] : [Math.floor(place / columns), place % columns]
        return (
          <li key={name} style={waiting && moved?.out !== index ? undefined : { gridArea: `${row + 1} / ${column + 1}` }} data-waiting={waiting ? '' : undefined}>
            <svg viewBox="0 0 48 48" aria-hidden data-signal={signal}><path d={ring + path} />{accent && <path className="guide-accent" d={accent} />}</svg>
            <span>{name}</span>
          </li>
        )
      })}
    </ul>
  )
}

/** Keeps the text styles inside their box when the phone or the app makes all text larger: the letters shrink until the word fits, and
    the steps go in two rows when their names do not fit in one. */
function useFit() {
  const scale = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const element = scale.current!
    const word = element.querySelector<HTMLElement>('.guide-word')!
    const steps = element.querySelector<HTMLElement>('.guide-steps')!
    const fit = () => {
      if (!element.offsetWidth) return
      element.style.removeProperty('--fit')
      delete steps.dataset.tight
      if (word.scrollWidth > word.clientWidth) element.style.setProperty('--fit', String(word.clientWidth / word.scrollWidth * .99))
      if (steps.scrollWidth > steps.clientWidth) steps.dataset.tight = ''
    }
    const observer = new ResizeObserver(fit)
    observer.observe(element)
    document.fonts.addEventListener('loadingdone', fit)
    return () => {
      observer.disconnect()
      document.fonts.removeEventListener('loadingdone', fit)
    }
  }, [])
  return scale
}

/** The design system of a project as one continuous sheet, drawn from its tokens: colour, typography, iconography and components. It goes below the logo. */
export default function StyleGuide({ guide }: { guide: Guide }) {
  const { project, look, colors, others, type, icon, iconSize, iconLines, ring = '', iconBackground, iconColor, iconAccent, icons, reels, specimen, matrix, components: { corners, shadows, kit }, layouts } = guide
  const { title, text } = type
  const { traits } = guide
  const drawn = drawnSize / iconSize
  const shrink = (value: number) => 24 + (value - 24) * drawn
  const point = ([x, y]: [number, number]): [number, number] => [shrink(x), shrink(y)]
  const detail = ({ at, to }: Detail): Detail => ({ at: point(at), to: point(to) })
  const callouts = { stroke: { ...guide.callouts.stroke, at: guide.callouts.stroke.at.map(point) }, ends: detail(guide.callouts.ends), corners: guide.callouts.corners && detail(guide.callouts.corners) }
  const details = ([['ends', callouts.ends], ['corners', callouts.corners]] as const).flatMap(([name, detail]) => detail ? [{ ...detail, label: `${traits[name]} ${name}` }] : [])
  const frame = useId()
  const scale = useFit()
  const large = icons.find(({ name }) => name === icon)!
  const [main, second, third] = colors
  const { neutral = third.light } = guide
  const square = strokeWidth[traits.stroke] * drawn / iconLines.squares
  /** A stroke of one square has its middle in the middle of a square, and one of two squares has it on a line. */
  const odd = iconLines.squares % 2
  const squares = 2 * Math.round((48 / square - odd) / 2) + odd
  const half = iconLines.squares / 2
  const start = 24 - squares * square / 2
  const end = 48 - start
  /** The height of the label above the grid, and any point of the drawing in % of it. */
  const top = start - 3.4
  const place = (x: number, y: number) => ({ left: `${(x + 3) / .54}%`, top: `${(y + 7) / .58}%` })
  const edges = (place: number) => [place - half, place + half].map(edge => 24 + edge * square)
  const prefix = main.token.replace(/-(primary|[a-z]+-red)$/, '')
  const { arrangement } = type.mosaic
  const [largest, ...steps] = type.styles
  /** The name of a size token, with its values. The part that all of them share is on its own line where there is little room. */
  const step = ({ size, weight }: typeof largest) => <p className="guide-step"><span>{prefix}-</span><b>font-size-{size}</b><span>{type.sizes[size]}px / {type.weights[weight]}</span></p>
  const spec = ({ size, weight }: typeof largest) => ({ token: `${prefix}-font-size-${size}`, value: `${title.name} ${type.sizes[size]}px / ${type.weights[weight]}`, size: type.sizes[size], weight: type.weights[weight] })
  const sample = ({ size, weight, font }: typeof largest) => ({ '--part': type.sizes[size] / type.sizes[largest.size], fontFamily: font === 'text' && text ? text.family : title.family, fontWeight: type.weights[weight] }) as CSSProperties
  /** The values of a token in one of the modes. Its name is only there once, at the top of Mode Light, with Mode Dark right below. */
  const info = ({ token, light, dark, pantone, cmyk }: Color, mode: 'light' | 'dark') => <>
    {mode === 'light' && <b>{token}</b>}
    {mode === 'light'
      ? <p><span>Mode Light</span>{pantone && <span>Pantone {pantone}</span>}{cmyk && <span>CMYK {cmyk}</span>}<span>{light}</span></p>
      : <p><span>Mode Dark</span><span>{dark}</span></p>}
  </>
  const box = (color: Color, mode: 'light' | 'dark') => ({
    'data-mode': mode === 'light' ? 'light' : undefined,
    style: { background: `var(${color.token})`, color: labelOn(color[mode]), '--main': color[mode] } as CSSProperties,
  })
  return (
    <div className="guide" role="group" aria-label={`${project} design system`} data-name="Style Guide">
      {/* The colours and the typography together: the main colour carries a letter of the typeface and who drew it. */}
      <div className="guide-tile guide-identity" data-arrangement={arrangement} style={{ background: type.background, color: labelOn(type.background), '--signal': main.dark, '--on-signal': labelOn(main.dark), '--light': neutral, '--low': colors[2].dark } as CSSProperties}>
        <div className="guide-main">
          <div className="guide-box" {...box(main, 'light')}>{info(main, 'light')}</div>
          {/* Phones have both modes side by side. On larger screens the box of the letter shows Mode Dark. */}
          <div className="guide-box guide-main-dark" {...box(main, 'dark')}>{info(main, 'dark')}</div>
        </div>
        <div className="guide-pairs">
          {colors.slice(1).map(color => (
            <div key={color.token}>
              <div className="guide-box" {...box(color, 'light')}>{info(color, 'light')}</div>
              <div className="guide-box" {...box(color, 'dark')}>{info(color, 'dark')}</div>
            </div>
          ))}
        </div>
        <div className="guide-letter">
          <div className="guide-box" {...box(main, 'dark')}>
            <Outline outline={type.mosaic.outline} />
            <div className="guide-foot">
              <div>{info(main, 'dark')}</div>
              <p className="guide-credit"><span>{title.name} font{title.credit && ' by'}</span>{title.credit && <span>{title.credit}</span>}</p>
            </div>
          </div>
          <div style={{ fontFamily: title.family }}><Characters mosaic={type.mosaic} /></div>
        </div>
        <div className="guide-scale" ref={scale} style={{ '--length': type.word.width } as CSSProperties}>
          {step(largest)}
          <p className="guide-word" data-main={type.word.main} style={sample(largest)}>{type.word.text}</p>
          <div className="guide-steps" style={{ '--columns': steps.length } as CSSProperties}>
            {steps.map(style => (
              <div key={style.size}>
                <p className="guide-sample" style={sample(style)} aria-hidden>Aa</p>
                {step(style)}
              </div>
            ))}
          </div>
        </div>
        <div className="guide-others">{others.map(value => <div key={value} style={{ background: value }} />)}</div>
      </div>

      <div className="guide-tile guide-iconography" data-joined={specimen && ''} style={{
        '--signal': main.dark, '--behind': iconBackground, background: iconBackground, color: labelOn(iconBackground), '--icon': iconColor, '--accent': iconAccent, '--grid': neutral, '--weight': strokeWidth[traits.stroke], '--frame': (end - start) / 54, '--frame-top': (start + 7) / 54,
        '--cap': traits.ends === 'round' ? 'round' : 'butt', '--join': traits.corners === 'round' ? 'round' : 'miter',
      } as CSSProperties}>
        <div className="guide-construction">
          <svg viewBox="-3 -7 54 58" role="img" aria-label={`The ${icon} icon over its construction, on a grid of ${squares} by ${squares} squares`}>
            <clipPath id={frame}><rect x={start} y={start} width={end - start} height={end - start} rx={look.radius} /></clipPath>
            <g clipPath={`url(#${frame})`}>
              <path className="guide-fine" d={Array.from({ length: squares - 1 }, (_, index) => start + (index + 1) * square).map(line => `M${line} ${start}V${end}M${start} ${line}H${end}`).join('')} />
              <path className="guide-keys" d={[...iconLines.x.flatMap(edges).map(x => `M${x} ${start}V${end}`), ...iconLines.y.flatMap(edges).map(y => `M${start} ${y}H${end}`)].join('')} />
              {iconLines.circles.flatMap(([x, y, radius]) => [radius - half, radius + half].map(edge => <circle key={`${x} ${edge}`} className="guide-keys" cx={24 + x * square} cy={24 + y * square} r={edge * square} />))}
            </g>
            <rect className="guide-keys" x={start} y={start} width={end - start} height={end - start} rx={look.radius} />
            <g transform={`translate(${shrink(0)} ${shrink(0)}) scale(${drawn})`}>
              <path d={ring + large.path} />
              {large.accent && <path className="guide-accent" d={large.accent} />}
              <path className="guide-center" d={ring + large.path + (large.accent ?? '')} />
            </g>
            <g className="guide-callouts">
              <path d={callouts.stroke.at.map(([x, y], index) => `M${x} ${y}V${top - .8}M${x} ${top}${index ? 'h1.6' : 'h-1.2'}`).join('')} />
              {callouts.stroke.at.length < 2 && <circle cx={callouts.stroke.at[0][0]} cy={callouts.stroke.at[0][1]} r=".6" />}
              {details.map(detail => <path key={detail.label} d={leader(detail)} />)}
              {details.map(({ label, at: [x, y] }) => <circle key={label} cx={x} cy={y} r={reach} />)}
            </g>
          </svg>
          {/* The details of the drawing, called out as on a technical one. */}
          <p style={place(callouts.stroke.at[0][0] - 1.6, top)} data-side="left">{callouts.stroke.is} stroke</p>
          {details.map(({ label, at, to }) => <p key={label} style={place(...to)} data-side={to[0] < at[0] ? 'left' : undefined}>{label}</p>)}
        </div>
        <Icons icons={icons} ring={ring} />
      </div>

      {reels && !specimen && <div className="guide-reels"><AtomReels project={project} {...reels} /></div>}

      {/* Next to a component of its own it is on the same colour as that one. */}
      <div className="guide-tile guide-matrix" data-joined={specimen && ''} style={{ background: specimen ? third.dark : type.background, '--ink': neutral } as CSSProperties}>
        <ComponentMatrix
          label={`The colour, type, corner and icon of ${project} growing into its components, such as a button, a field, a menu and a chart`}
          words={matrix}
          paths={Object.fromEntries(matrix.icons.map(name => { const { path, accent = '' } = icons.find(drawing => drawing.name === name)!; return [name, ring + path + accent] }))}
          look={{
            main: main.dark, onMain: labelOn(main.dark), card: specimen ? second.dark : third.dark, ink: neutral, track: `color-mix(in srgb, ${neutral} 16%, ${specimen ? third.dark : type.background})`,
            font: title.family, display: type.weights[largest.weight], weight: type.weights[type.styles[3].weight], corner: parseFloat(kit.style.corners.button),
            stroke: strokeWidth[traits.stroke], cap: traits.ends === 'round' ? 'round' : 'butt', join: traits.corners === 'round' ? 'round' : 'miter',
          }}
        />
      </div>

      {specimen ? <StateCard
        {...specimen}
        label={`A component of ${project} in its states`}
        icons={Object.fromEntries(icons.map(({ name, path, accent = '' }) => [name, ring + path + accent]))}
        main={main}
        surface={second}
        ground={third}
        ink={neutral}
        display={spec(type.styles[1])}
        heading={spec(type.styles[3])}
        body={spec(type.styles[4])}
        action={spec(type.styles[5] ?? type.styles[4])}
        font={title.family}
        corner={corners[0].radius ?? '0px'}
      /> : <div className="guide-tile guide-components" style={{ background: kit.style.background, color: labelOn(kit.style.background), '--surface': kit.style.surface, '--note': kit.style.muted } as CSSProperties}>
        <ComponentKit kit={kit} label={`Components in the style of ${project}, such as a menu, a reading and a list`} icon={name => { const { path, accent = '' } = icons.find(drawing => drawing.name === name)!; return ring + path + accent }} />
        <ul className="guide-looks">
          {corners.map(({ name, radius, path }) => (
            <li key={name}>{path ? <svg viewBox="-1 -1 98 66" aria-hidden><path d={path} /></svg> : <i style={{ borderRadius: radius }} />}<span>{name}</span></li>
          ))}
          {shadows.map(({ name, shadow }) => <li key={name} data-shadow><i style={{ boxShadow: shadow }} /><span>{name}</span></li>)}
        </ul>
      </div>}

      {layouts && <div className="guide-tile guide-layouts" style={{ background: iconBackground }}>{layouts}</div>}
    </div>
  )
}
