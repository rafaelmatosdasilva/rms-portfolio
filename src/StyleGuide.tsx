import { useId, type CSSProperties, type ReactNode } from 'react'
import ComponentKit, { type Kit } from './ComponentKit'
import TypeMosaic, { type Mosaic } from './TypeMosaic'
import CountUp from './CountUp'

/** A colour of the brand, by its token in index.css. It has one value in Mode Light and one in Mode Dark, the one this portfolio uses. */
type Color = { token: string; light: string; dark: string; pantone?: string; cmyk?: string }

/** A word, a line or a figure of the project, set as large as it deserves. The size is a share of the width, 100 being all of it. */
type Phrase = { text: string; size: number; weight: number; color?: 'signal' | 'note'; font?: 'text'; /** Counts up when it comes into view. */ counts?: boolean }

type Icon = { name: string; path: string; /** Asks for attention, so it takes the main colour. */ signal?: boolean }

/** Everything a project has to give to fill the sheet. The layout is the same on every project; only this changes. */
export type Guide = {
  /** The project, for screen readers. */
  project: string
  look: { /** The corner of the brand on a shape 48 high, for the squares under the icon. */ radius: number }
  /** The primary, secondary and tertiary colours. */
  colors: [Color, Color, Color]
  /** The other colours, in the order of the spectrum. */
  others: string[]
  type: {
    /** Letters of every size from edge to edge, in place of the lines. */
    mosaic?: Mosaic
    /** The font for titles. The CSS family has to be in index.css. */
    title: { name: string; family: string; credit: string }
    /** The colour behind the composition. */
    background: string
    /** The font for the rest of the text, when it is another one. */
    text?: { name: string; family: string }
    /** What the project says, line by line, as one composition. Lines drift sideways while the page scrolls, by a share of the width. */
    lines?: { align: 'start' | 'center' | 'end' | 'between'; drift: number; phrases: Phrase[] }[]
  }
  /** The icon that is drawn large, over its construction. */
  icon: string
  /** The line around every icon, if there is one. */
  ring?: string
  /** The colour behind the icons. */
  iconBackground: string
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

const dark = '#120d0d'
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

/** The label colour that reads best on a background. */
const labelOn = (background: string) => contrast(background, light) >= 4.5 || contrast(background, light) > contrast(background, dark) ? light : dark

/** The design system of a project as one continuous sheet, drawn from its tokens: colour, typography, iconography and components. It goes below the logo. */
export default function StyleGuide({ guide }: { guide: Guide }) {
  const { project, look, colors, others, type, icon, ring = '', iconBackground, icons, components: { feature, corners, shadows, kit } } = guide
  const { title, text } = type
  const chosen = guide.traits
  const frame = useId()
  const large = icons.find(({ name }) => name === icon)!
  const [main] = colors
  return (
    <div className="guide" role="group" aria-label={`${project} design system`} data-name="Style Guide">
      <div className="guide-tile guide-wall">
        {colors.map(({ token, light, dark, pantone, cmyk }) => (
          <div key={token}>
            <div data-mode="light" style={{ background: `var(${token})`, color: labelOn(light) }}>
              <b>{token}</b>
              <p><span>Mode Light</span>{pantone && <span>Pantone {pantone}</span>}{cmyk && <span>CMYK {cmyk}</span>}<span>{light}</span></p>
            </div>
            <div style={{ background: `var(${token})`, color: labelOn(dark) }}><b>{token}</b><p><span>Mode Dark</span><span>{dark}</span></p></div>
          </div>
        ))}
        <div className="guide-others">{others.map(value => <div key={value} style={{ background: value }} />)}</div>
      </div>
      {type.mosaic && (
        <div className="guide-tile guide-mosaic" style={{ fontFamily: title.family, background: type.background, color: labelOn(type.background), '--main': main.light, '--on-main': contrast(main.light, light) >= 3 ? light : dark, '--signal': main.dark, '--behind': type.background, '--opposite': labelOn(type.background) } as CSSProperties}>
          {(['wide', 'phone'] as const).map(layout => <TypeMosaic key={layout} mosaic={type.mosaic!} layout={layout} label={`${title.name}, ${title.credit}, mostly in ${type.mosaic!.weights[0][0]} and ${type.mosaic!.weights[1][0]}`} />)}
        </div>
      )}
      {type.lines && <div className="guide-tile guide-type" style={{ fontFamily: title.family, background: type.background, color: labelOn(type.background), '--signal': labelOn(type.background) === dark ? main.light : main.dark } as CSSProperties}>
        <p className="guide-fonts"><span>{title.name}, {title.credit}</span>{text && <span>{text.name}</span>}</p>
        {type.lines.map(({ align, drift, phrases }, index) => (
          <p key={index} className="guide-line" data-align={align} style={{ '--drift': `${drift}cqw` } as CSSProperties}>
            {phrases.map(({ text: words, size, weight, color, font, counts }) => (
              <span key={words} data-color={color} data-small={size < 6 || undefined} style={{ '--size': size, fontWeight: weight, fontFamily: font && text?.family } as CSSProperties}>{counts ? <CountUp>{words}</CountUp> : words}</span>
            ))}
          </p>
        ))}
      </div>}

      <div className="guide-tile guide-iconography" style={{
        '--signal': main.dark, '--behind': iconBackground, background: iconBackground, color: labelOn(iconBackground), '--weight': strokeWidth[guide.traits.stroke],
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

      <div className="guide-tile guide-components" style={{ background: kit.style.background, color: labelOn(kit.style.background) }}>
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
