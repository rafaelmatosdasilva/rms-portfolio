import { useId, type CSSProperties, type ReactNode } from 'react'
import ComponentKit, { type Kit } from './ComponentKit'
import { Characters, Outline, type Mosaic } from './TypeMosaic'

/** A colour of the brand, by its token in index.css. It has one value in Mode Light and one in Mode Dark, the one this portfolio uses. */
type Color = { token: string; light: string; dark: string; pantone?: string; cmyk?: string }

type Icon = { name: string; path: string; /** Asks for attention, so it takes the main colour. */ signal?: boolean }

/** Everything a project has to give to fill the sheet. The layout is the same on every project; only this changes. */
export type Guide = {
  /** The project, for screen readers. */
  project: string
  look: { /** The corner of the brand on a shape 48 high, for the squares under the icon and for the boxes of the sheet. */ radius: number }
  /** The primary, secondary and tertiary colours. */
  colors: [Color, Color, Color]
  type: {
    /** A letter and some characters of the typeface, among the colours. */
    mosaic: Mosaic
    /** The font for titles. The CSS family has to be in index.css. */
    title: { name: string; /** How wide the name is, in times its size, so that it can fill its box. */ width: number; family: string; credit: string }
    /** The colour behind the composition. */
    background: string
    /** The font for the rest of the text, when it is another one. */
    text?: { name: string; family: string }
    /** Sizes in pixels by step, from XXL to XS, and weights by name. */
    sizes: Record<string, number>
    weights: Record<string, number>
    /** The text styles, from the largest, each with words of the project. */
    styles: { size: string; weight: string; text: string; font?: 'text' }[]
  }
  /** The icon that is drawn large, over its construction. */
  icon: string
  /** The line around every icon, if there is one. */
  ring?: string
  /** The colour behind the icons. */
  iconBackground: string
  /** White or black by default, whichever reads better. */
  iconColor?: string
  /** What the icons are like. */
  traits: { stroke: keyof typeof traits.stroke; outline: keyof typeof traits.outline; ends: keyof typeof traits.ends; corners: keyof typeof traits.corners }
  /** Icons on a 48px grid. */
  icons: Icon[]
  /** The components, on one background. */
  components: {
    /** The most telling one, with three or four <Token> labels in it. */
    feature: ReactNode
    /** The corners and the shadows of the brand, by the names of their tokens. A corner with a path has the shape of that path, on 96 by 64. */
    corners: { name: string; radius?: string; path?: string }[]
    shadows: { name: string; shadow: string }[]
    /** The small ones, which are the same on every project and dressed by its kit. */
    kit: Kit
  }
}

/** The choices behind a set of icons, each drawn on 48 by 32. */
const traits = {
  stroke: { thin: <path d="M6 16H42" strokeWidth="1.5" />, regular: <path d="M6 16H42" strokeWidth="3.5" />, bold: <path d="M6 16H42" strokeWidth="7" /> },
  outline: { closed: <circle cx="24" cy="16" r="11" />, open: <path d="M32 8.4A11 11 0 1 0 35 16" />, solid: <circle cx="24" cy="16" r="11" fill="currentColor" /> },
  ends: { round: <path d="M10 16H38" strokeWidth="9" strokeLinecap="round" />, square: <path d="M8 16H40" strokeWidth="9" strokeLinecap="butt" /> },
  corners: { round: <path d="M12 28V14A10 10 0 0 1 22 4H38" />, square: <path d="M12 28V4H38" strokeLinejoin="miter" /> },
}

/** Names the token a part of the feature is made of, at the end of a line that starts at that part. The two dashes stay with the word after them. */
export const Token = ({ children }: { children: string }) => <span className="guide-token">{children.replace(/^--/, '-\u2060-\u2060')}</span>

const strokeWidth = { thin: 1.5, regular: 2.4, bold: 3.6 }

const dark = '#000000'
const light = '#ffffff'
/** How large the samples are drawn, the same on every project. The sizes of the project itself are in its tokens. */
const previews: Record<string, number> = { xxl: 84, xl: 58, l: 40, m: 28, s: 19, xs: 14 }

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

/** The label colour that reads best on a background. */
const labelOn = (background: string) => contrast(background, light) >= 4.5 || contrast(background, light) > contrast(background, dark) ? light : dark

/** The design system of a project as one continuous sheet, drawn from its tokens: colour, typography, iconography and components. It goes below the logo. */
export default function StyleGuide({ guide }: { guide: Guide }) {
  const { project, look, colors, type, icon, ring = '', iconBackground, iconColor, icons, components: { feature, corners, shadows, kit } } = guide
  const { title, text } = type
  const chosen = guide.traits
  const frame = useId()
  const large = icons.find(({ name }) => name === icon)!
  const [main] = colors
  const prefix = main.token.split('-').slice(0, 3).join('-')
  const { arrangement } = type.mosaic
  /** The name of a token with its values in one of the modes. */
  const info = ({ token, light, dark, pantone, cmyk }: Color, mode: 'light' | 'dark') => <>
    <b>{token}</b>
    {mode === 'light'
      ? <p><span>Mode Light</span>{pantone && <span>Pantone {pantone}</span>}{cmyk && <span>CMYK {cmyk}</span>}<span>{light}</span></p>
      : <p><span>Mode Dark</span><span>{dark}</span></p>}
  </>
  const box = (color: Color, mode: 'light' | 'dark') => ({
    'data-mode': mode === 'light' ? 'light' : undefined,
    style: { background: `var(${color.token})`, color: labelOn(color[mode]), '--main': color[mode] } as CSSProperties,
  })
  return (
    <div className="guide" role="group" aria-label={`${project} design system`} data-name="Style Guide" data-round={look.radius ? '' : undefined} style={{ '--ratio': look.radius / 48, '--sheet': kit.style.background } as CSSProperties}>
      {/* The colours and the typography together: the main colour carries the name and a letter of the typeface. */}
      <div className="guide-tile guide-identity" data-arrangement={arrangement} style={{ background: type.background, color: labelOn(type.background), '--signal': main.dark, '--on-signal': labelOn(main.dark), '--light': colors[2].light, '--low': colors[2].dark } as CSSProperties}>
        <div className="guide-box guide-name" {...box(main, 'light')}>
          <p className="guide-title" style={{ '--name': title.width, fontFamily: title.family, fontWeight: type.mosaic.weights[0] } as CSSProperties}>{title.name}</p>
          <div>{info(main, 'light')}</div>
        </div>
        <div className="guide-pairs">
          {colors.slice(1).map(color => (
            <div key={color.token}>
              <div className="guide-box" {...box(color, 'light')}>{info(color, 'light')}</div>
              <div className="guide-box" data-same={color.dark === kit.style.background ? '' : undefined} {...box(color, 'dark')}>{info(color, 'dark')}</div>
            </div>
          ))}
        </div>
        <div className="guide-letter">
          <div className="guide-box" {...box(main, 'dark')}>
            <Outline outline={type.mosaic.outline} />
            <div className="guide-foot">
              <div>{info(main, 'dark')}</div>
              <p className="guide-credit"><span>Design by</span><span>{title.credit}</span></p>
            </div>
          </div>
          <div style={{ fontFamily: title.family }}><Characters mosaic={type.mosaic} name={title.name} /></div>
        </div>
        <div className="guide-scale">
          {type.styles.map(({ size, weight, text: words, font }) => (
            <div key={size}>
              <b>{size.toUpperCase()}</b>
              <p><span>{prefix}-font-size-{size} {type.sizes[size]}px</span><span>{prefix}-font-weight-{size} {type.weights[weight]}</span></p>
              <p className="guide-sample" style={{ '--step': previews[size], fontFamily: font === 'text' && text ? text.family : title.family, fontWeight: type.weights[weight] } as CSSProperties}>{words}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="guide-tile guide-iconography" style={{
        '--signal': main.dark, '--behind': iconBackground, background: iconBackground, color: labelOn(iconBackground), '--icon': iconColor, '--grid': colors[2].light, '--weight': strokeWidth[guide.traits.stroke],
        '--cap': guide.traits.ends === 'round' ? 'round' : 'butt', '--join': guide.traits.corners === 'round' ? 'round' : 'miter',
      } as CSSProperties}>
        <div className="guide-construction">
          <svg viewBox="-3 -3 54 54" role="img" aria-label={`The ${icon} icon over its construction, on a grid of 48 by 48`}>
            <clipPath id={frame}><rect width="48" height="48" rx={look.radius} /></clipPath>
            <path className="guide-fine" clipPath={`url(#${frame})`} d={Array.from({ length: 25 }, (_, index) => `M${index * 2} 0V48M0 ${index * 2}H48`).join('')} />
            <path className="guide-keys" d="M24 -3V51M-3 24H51" />
            <path className="guide-keys" clipPath={`url(#${frame})`} d="M0 0L48 48M48 0L0 48" />
            {[48, 32].map(size => <rect key={size} className="guide-keys" x={24 - size / 2} y={24 - size / 2} width={size} height={size} rx={look.radius * size / 48} />)}
            {[4, 8, 12, 16, 20].map(radius => <circle key={radius} className="guide-keys" cx="24" cy="24" r={radius} />)}
            <path d={ring + large.path} />
            <path className="guide-center" d={ring + large.path} />
          </svg>
          <dl>
            {([['stroke', traits.stroke[chosen.stroke], chosen.stroke], ['outline', traits.outline[chosen.outline], chosen.outline], ['ends', traits.ends[chosen.ends], chosen.ends], ['corners', traits.corners[chosen.corners], chosen.corners]] as const).map(([trait, drawing, choice]) => (
              <div key={trait}><dt><svg viewBox="0 0 48 32" aria-hidden>{drawing}</svg>{trait}</dt><dd>{choice}</dd></div>
            ))}
          </dl>
        </div>
        <ul className="guide-icons">
          {icons.map(({ name, path, signal }) => (
            <li key={name}>
              <svg viewBox="0 0 48 48" aria-hidden data-signal={signal}><path d={ring + path} /></svg>
              <span>{name}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="guide-tile guide-components" style={{ background: kit.style.background, color: labelOn(kit.style.background), '--surface': kit.style.surface, '--note': kit.style.muted } as CSSProperties}>
        <div className="guide-looks">
          {feature}
          <ul>
            {corners.map(({ name, radius, path }) => (
              <li key={name}>{path ? <svg viewBox="-1 -1 98 66" aria-hidden><path d={path} /></svg> : <i style={{ borderRadius: radius }} />}<span>{name}</span></li>
            ))}
            {shadows.map(({ name, shadow }) => <li key={name} data-shadow><i style={{ boxShadow: shadow }} /><span>{name}</span></li>)}
          </ul>
        </div>
        <ComponentKit kit={kit} label={`Components in the style of ${project}, such as buttons, fields, tabs and menus`} icon={name => ring + icons.find(drawing => drawing.name === name)!.path} />
      </div>
    </div>
  )
}
