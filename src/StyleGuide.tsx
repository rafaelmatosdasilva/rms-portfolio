import { useEffect, useId, useRef, type CSSProperties, type ReactNode } from 'react'
import AtomReels, { type ReelWords } from './AtomReels'
import type { Brand } from './atoms'
import ComponentKit, { type Kit } from './ComponentKit'
import ComponentMatrix, { type Matrix } from './ComponentMatrix'
import DrawnIcon from './DrawnIcon'
import { DrawnFont, Lettering, type Drawings } from './Lettering'
import Pieces, { type PieceSet } from './Pieces'
import StateCard, { type Specimen } from './StateCard'
import SpecimenCard, { type Drawn } from './SpecimenCard'
import Textures, { type Photo, type Texture } from './Textures'
import { Characters, Outline, type Mosaic } from './TypeMosaic'

type Detail = { at: [number, number]; to: [number, number] }

/** A colour of the brand, by its token in index.css. It has one value in Mode Light and one in Mode Dark, the one this portfolio uses. */
type Color = { token: string; light: string; dark: string; pantone?: string; cmyk?: string }

type Icon = { name: string; path: string; /** Shapes in several colours, in place of the path. */ shapes?: [token: string, path: string][]; /** Filled, without a line. */ solid?: boolean; /** How thick its line is. */ width?: number; /** Stands without the ring. */ bare?: boolean; /** Asks for attention, so it takes the main colour. */ signal?: boolean; /** The part of the icon in the second colour. */ accent?: string }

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
    title: { name: string; family: string; /** Left out until the typeface is confirmed. */ credit?: string; /** Its letters as outlines, when its font files cannot be used here. */ drawings?: Drawings }
    /** The colour behind the composition. */
    background: string
    /** The font for the rest of the text, when it is another one. */
    text?: { name: string; family: string }
    /** Sizes in pixels by step, from XXL to XS, and weights by name. */
    sizes: Record<string, number>
    weights: Record<string, number>
    /** What the largest style says, a word of the project, and how long it is at a font size of 1. Measure it again when it changes. */
    word: { text: string; width: number }
    /** The five or six text styles, from the largest. The others are the same two letters on one line below the word, in proportion to it. */
    styles: { size: string; weight: string; font?: 'text' }[]
  }
  /** The lines and circles that the large icon really follows, as [x, y, radius] for the circles. They are counted in squares from the
      middle of the grid. The stroke is one or two squares wide, so it always fills whole squares. */
  /** The thickness of the lines, for icons finer than their stroke. The ones that are outlines already lose the difference on their edges. */
  iconWeight?: { line: number; trim: number; small?: number }
  iconLines: { squares: 1 | 2; x: number[]; y: number[]; circles: [number, number, number][] }
  /** The icon that is drawn large, over its construction. */
  icon: string
  /** Its longest side with the line, on the 48px grid. Every project scales its icon from this to the same size. */
  iconSize: number
  /** The line around every icon, if there is one. */
  ring?: string
  /** The colour behind the icons. */
  iconBackground: string
  /** The colour of the large icon, when it is not the main one. */
  iconColor?: string
  /** What the large icon is filled with, when it is not only lines. */
  iconFill?: string
  /** The second colour of icons with two. */
  iconAccent?: string
  /** What the icons are like. */
  traits: { stroke: keyof typeof strokeWidth; ends: 'round' | 'square' | 'serif'; corners: 'round' | 'square' }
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
  /** The small icons, when they differ from the ones the components use. Without any, the iconography is left out. */
  gridIcons?: Icon[]
  /** The foundations on reels, next to the components they make. Left out until the project has them. */
  reels?: { brand: Brand; words: ReelWords }
  /** One real component with its states. It takes the place of the reels, the matrix and the components. */
  specimen?: Specimen | Drawn
  /** The patterns of the project, below that component. */
  textures?: { textures: (Texture | Photo)[]; pattern?: ReactNode; label: string }
  /** Twelve components of the project, with the ones that only its business needs. */
  matrix?: Matrix | PieceSet
  /** The components, on one background. */
  components: {
    /** The corners and the shadows of the brand, by the names of their tokens. A corner with a path has the shape of that path, on 96 by 64. */
    corners: { name: string; radius?: string; path?: string }[]
    shadows: { name: string; shadow: string }[]
    /** The small ones, which are the same on every project and dressed by its kit. */
    kit: Kit
  }
}

/** The textures and the large component are still being worked on, so only builds with VITE_DRAFTS show them, never the public site. */
const drafts = import.meta.env.VITE_DRAFTS === '1'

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

/** The icons, four columns of four, without the one that is drawn large next to them. The components can use more of them than there are here. */
const Icons = ({ icons, large, ring }: { icons: Icon[]; large: string; ring: string }) => (
  <ul className="guide-icons">
    {icons.filter(({ name }) => name !== large).slice(0, 16).map(({ name, path, shapes, solid, width, signal, accent }) => (
      <li key={name}>
        <svg viewBox={shapes ? '-3.6 -3.6 55.2 55.2' : '0 0 48 48'} aria-hidden data-signal={signal}>{shapes ? <DrawnIcon shapes={shapes} /> : <path className={solid ? 'guide-solid' : undefined} style={width ? { strokeWidth: width } : undefined} d={solid || width ? path : ring + path} />}{accent && <path className="guide-accent" d={accent} />}</svg>
        <span>{name}</span>
      </li>
    ))}
  </ul>
)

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
  const { project, look, colors, others, type, icon, iconSize, iconLines, ring = '', iconBackground, iconAccent, iconColor = colors[0].dark, icons, gridIcons = icons, specimen, textures, matrix, components: { corners, kit } } = guide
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
  const drawing = (large.bare ? '' : ring) + large.path
  const [main, second, third] = colors
  const { neutral = third.light } = guide
  const line = guide.iconWeight?.line ?? strokeWidth[traits.stroke]
  /** The grid is made of the line of the icon itself, so every line of it fills the squares. */
  const square = line * drawn / iconLines.squares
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
  const prefix = main.token.replace(/-(primary|[a-z]+-(red|pink))$/, '')
  const { arrangement } = type.mosaic
  const [largest, ...steps] = type.styles
  /** The name of a size token, with its values. The part that all of them share is on its own line where there is little room. */
  const step = ({ size, weight }: typeof largest) => <p className="guide-step"><span>{prefix}-</span><b>font-size-{size}</b><span>{type.sizes[size]}px / {type.weights[weight]}</span></p>
  const paths = Object.fromEntries(icons.map(({ name, path, accent = '' }) => [name, ring + path + accent]))
  const spec = ({ size, weight }: typeof largest) => ({ token: `${prefix}-font-size-${size}`, value: `${title.name} ${type.sizes[size]}px / ${type.weights[weight]}`, size: type.sizes[size], weight: type.weights[weight] })
  const sample = ({ size, weight, font }: typeof largest) => ({ '--part': type.sizes[size] / type.sizes[largest.size], fontFamily: font === 'text' && text ? text.family : title.family, fontWeight: type.weights[weight] }) as CSSProperties
  const sampled = ({ weight, font }: typeof largest, content: string) => <Lettering family={font === 'text' && text ? text.family : title.family} weight={type.weights[weight]} tracking={-.02}>{content}</Lettering>
  /** The component below is made of what is shown above it. */
  const dress = {
    label: `A component of ${project} in its states`, icons: paths, main, surface: second, ground: third, ink: neutral, font: title.family, corner: corners[0].radius ?? '0px',
    display: spec(type.styles[1]), heading: spec(type.styles[3]), body: spec(type.styles[4]),
  }
  /** The values of a token in one of the modes. Its name is only there once, at the top of Mode Light, over both modes. */
  const info = ({ token, light, dark, pantone, cmyk }: Color, mode: 'light' | 'dark') => <>
    {mode === 'light' && <b>{token}</b>}
    {mode === 'light'
      ? <p><span>Light</span>{pantone && <span>Pantone {pantone}</span>}{cmyk && <span>CMYK {cmyk}</span>}<span>{light}</span></p>
      : <p><span>Dark</span><span>{dark}</span></p>}
  </>
  const box = (color: Color, mode: 'light' | 'dark') => ({
    'data-mode': mode === 'light' ? 'light' : undefined,
    style: { background: `var(${color.token})`, color: labelOn(color[mode]), '--main': color[mode] } as CSSProperties,
  })
  return (
    <DrawnFont.Provider value={title.drawings && { family: title.family, drawings: title.drawings }}>
    <div className="guide" role="group" aria-label={`${project} design system`} data-name="Style Guide">
      {/* The colours and the typography together: the main colour carries a letter of the typeface and who drew it. */}
      <div className="guide-tile guide-identity" data-arrangement={arrangement} style={{ background: type.background, color: labelOn(type.background), '--signal': main.dark, '--on-signal': labelOn(main.dark), '--light': neutral, '--low': colors[2].dark } as CSSProperties}>
        <div className="guide-main">
          <div className="guide-box" {...box(main, 'light')}>{info(main, 'light')}</div>
          <div className="guide-box" {...box(main, 'dark')}>{info(main, 'dark')}</div>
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
          <div className="guide-box" style={{ background: third.dark, color: main.dark, '--main': main.dark } as CSSProperties}>
            <Outline letter={type.mosaic.letter} weight={type.weights[largest.weight]} token={prefix} />
            <p className="guide-credit"><span>{title.name} font{title.credit && ' by'}</span>{title.credit && <span>{title.credit}</span>}</p>
          </div>
          <div style={{ fontFamily: title.family }}><Characters family={title.family} mosaic={type.mosaic} /></div>
        </div>
        <div className="guide-scale" ref={scale} style={{ '--length': type.word.width } as CSSProperties}>
          {step(largest)}
          <p className="guide-word" style={sample(largest)}>{sampled(largest, type.word.text)}</p>
          <div className="guide-steps" style={{ '--columns': steps.length } as CSSProperties}>
            {steps.map(style => (
              <div key={style.size}>
                <p className="guide-sample" style={sample(style)} aria-hidden>{sampled(style, 'Aa')}</p>
                {step(style)}
              </div>
            ))}
          </div>
        </div>
        <div className="guide-others">{others.map(value => <div key={value} style={{ background: value }} />)}</div>
      </div>

      {drafts && textures && <Textures {...textures} />}

      {gridIcons.length > 0 && (
        <div className="guide-tile guide-iconography" data-joined="" style={{
          '--signal': main.dark, '--behind': iconBackground, background: iconBackground, color: labelOn(iconBackground), '--icon': iconColor, '--accent': iconAccent, '--grid': neutral, '--weight': line, '--fine': guide.iconWeight ? guide.iconWeight.small ?? 1 : .9, '--trim': guide.iconWeight?.trim ?? 0, '--frame': (end - start) / 54, '--frame-top': (start + 7) / 54,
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
                <path d={drawing} style={guide.iconFill ? { fill: guide.iconFill } : undefined} />
                {large.accent && <path className="guide-accent" d={large.accent} />}
                <path className="guide-center" d={drawing + (large.accent ?? '')} />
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
          <Icons large={icon} icons={gridIcons} ring={ring} />
        </div>
      )}

      {/* Next to a component of its own it is on the same colour as that one. */}
      {matrix && (
        <div className="guide-tile guide-matrix" data-joined="" style={{ background: third.dark, '--ink': neutral } as CSSProperties}>
          {'pieces' in matrix ? <Pieces set={matrix} project={project} /> : <ComponentMatrix
            label={`The colour, type, corner and icon of ${project} next to components made with them, such as a button, a field, a menu and a chart`}
            matrix={matrix}
            paths={paths}
            look={{
              main: main.dark, onMain: labelOn(main.dark), card: (specimen && 'card' in specimen && specimen.card) || second.dark, ink: neutral, track: `color-mix(in srgb, ${neutral} 16%, ${third.dark})`,
              font: title.family, display: type.weights[largest.weight], weight: type.weights[type.styles[3].weight], corner: parseFloat(kit.style.corners.button),
              stroke: strokeWidth[traits.stroke], cap: traits.ends === 'round' ? 'round' : 'butt', join: traits.corners === 'round' ? 'round' : 'miter',
            }}
          />}
        </div>
      )}

      {drafts && specimen && ('states' in specimen ? <StateCard {...specimen} {...dress} action={spec(type.styles[5] ?? type.styles[4])} /> : <SpecimenCard {...specimen} {...dress} />)}
    </div>
    </DrawnFont.Provider>
  )
}
