import type { CSSProperties, ReactNode } from 'react'
import ComponentKit from './ComponentKit'
import CountUp from './CountUp'

type Color = { name: string; use: string; /** On light. */ light: string; /** On dark. Where this portfolio uses the colour, it is the value that is seen here. */ dark: string; /** Only for projects with print. */ print?: { cmyk: string; pantone: string } }

/** A word, a line or a figure of the project, set as large as it deserves. The size is a share of the width, 100 being all of it. */
type Phrase = { text: string; size: number; weight: number; color?: 'signal' | 'note'; font?: 'text'; /** Counts up when it comes into view. */ counts?: boolean }

type Icon = { name: string; path: string; /** Asks for attention, so it takes the main colour. */ signal?: boolean }

/** Everything a project has to give to fill the sheet. The layout is the same on every project; only this changes. */
export type Guide = {
  /** The project, for screen readers. */
  project: string
  /** The brand's own character, used by the panels themselves: how round and how far apart they are. */
  look: { corner: string; gap: string }
  /** Its four main colours, by importance. */
  colors: [Color, Color, Color, Color]
  /** Two scales of five colours. */
  scales: { name: string; values: string[] }[]
  type: {
    /** The font for titles. The CSS family has to be in index.css. */
    title: { name: string; family: string; credit: string }
    /** The colour behind the composition. */
    background: string
    /** The font for the rest of the text, when it is another one. */
    text?: { name: string; family: string }
    /** What the project says, line by line, as one composition. Lines drift sideways while the page scrolls, by a share of the width. */
    lines: { align: 'start' | 'center' | 'end' | 'between'; drift: number; phrases: Phrase[] }[]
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
  /** Twelve columns of shapes, such as the brand, its corners and its shadows. */
  shapes: (Tile & { span: 3 | 6 })[]
  /** The most telling component of the project, with three or four <Token> labels in it. It stands next to the basic components. Only for projects with a digital product. */
  feature?: { drawing: ReactNode; background: string }
}

type Tile = { /** Lets the drawing fill the tile to its edges. */ bleed?: boolean; drawing: ReactNode; names?: string[]; background: string }

/** The choices behind a set of icons, each drawn on 48 by 32. */
const traits = {
  stroke: { thin: <path d="M6 16H42" strokeWidth="1.5" />, regular: <path d="M6 16H42" strokeWidth="3.5" />, bold: <path d="M6 16H42" strokeWidth="7" /> },
  outline: { closed: <circle cx="24" cy="16" r="11" />, open: <path d="M32 8.4A11 11 0 1 0 35 16" />, solid: <circle cx="24" cy="16" r="11" fill="currentColor" /> },
  ends: { round: <path d="M10 16H38" strokeWidth="9" strokeLinecap="round" />, square: <path d="M8 16H40" strokeWidth="9" strokeLinecap="butt" /> },
  corners: { round: <path d="M12 28V14A10 10 0 0 1 22 4H38" />, square: <path d="M12 28V4H38" strokeLinejoin="miter" /> },
}

/** Names the token a part of the feature is made of, at the end of a line that starts at that part. */
export const Token = ({ children }: { children: ReactNode }) => <span className="guide-token">{children}</span>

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

const Names = ({ names }: { names?: string[] }) => names ? <p className="guide-names">{names.map(name => <span key={name}>{name}</span>)}</p> : null

const Shape = ({ drawing, names, background, bleed, span }: Tile & { span: number }) => (
  <div className="guide-tile guide-shape" data-span={span} data-bleed={bleed} style={{ background, color: labelOn(background) }}><div>{drawing}</div><Names names={names} /></div>
)

const rgb = (hex: string) => [1, 3, 5].map(start => parseInt(hex.slice(start, start + 2), 16)).join(' ')

/** The design system of a project as one continuous sheet, drawn from its tokens: colour, typography, iconography, shapes and components. It goes below the logo. */
export default function StyleGuide({ guide }: { guide: Guide }) {
  const { project, look, colors, scales, type, icon, ring = '', iconBackground, icons, shapes, feature } = guide
  const { title, text } = type
  const large = icons.find(({ name }) => name === icon)!
  const [main] = colors
  return (
    <div className="guide" role="group" aria-label={`${project} design system`} data-name="Style Guide" style={{ '--corner': look.corner, '--gap': look.gap } as CSSProperties}>
      <div className="guide-tile guide-wall">
        {colors.map(({ name, light, dark, use, print }) => {
          const modes = light === dark ? [{ mode: 'light and dark', value: light, print }] : [{ mode: 'light', value: light, print }, { mode: 'dark', value: dark, print: undefined }]
          return (
            <div key={name}>
              {modes.map(({ mode, value, print }, index) => (
                <div key={mode} style={{ background: value, color: labelOn(value) }}>
                  <p>{index === 0 && <b>{name}</b>}<span>{index === 0 && <>{use}<br /></>}{mode}</span></p>
                  <dl>
                    <div><dt>HEX</dt><dd>{value}</dd></div>
                    <div><dt>RGB</dt><dd>{rgb(value)}</dd></div>
                    {print && <div><dt>CMYK</dt><dd>{print.cmyk}</dd></div>}
                    {print && <div><dt>Pantone</dt><dd>{print.pantone}</dd></div>}
                  </dl>
                </div>
              ))}
            </div>
          )
        })}
        {scales.flatMap(({ name, values }) => values.map((value, index) => (
          <div key={name + index} style={{ background: value, color: labelOn(value) }}><b>{name}-{index + 1}</b><span>{value}</span></div>
        )))}
      </div>
      <div className="guide-tile guide-type" style={{ fontFamily: title.family, background: type.background, color: labelOn(type.background), '--signal': labelOn(type.background) === dark ? main.light : main.dark } as CSSProperties}>
        <p className="guide-fonts"><span>{title.name}, {title.credit}</span>{text && <span>{text.name}</span>}</p>
        {type.lines.map(({ align, drift, phrases }, index) => (
          <p key={index} className="guide-line" data-align={align} style={{ '--drift': `${drift}cqw` } as CSSProperties}>
            {phrases.map(({ text: words, size, weight, color, font, counts }) => (
              <span key={words} data-color={color} data-small={size < 6 || undefined} style={{ '--size': size, fontWeight: weight, fontFamily: font && text?.family } as CSSProperties}>{counts ? <CountUp>{words}</CountUp> : words}</span>
            ))}
          </p>
        ))}
      </div>

      <div className="guide-tile guide-iconography" style={{
        '--signal': main.dark, '--behind': iconBackground, background: iconBackground, color: labelOn(iconBackground), '--weight': strokeWidth[guide.traits.stroke],
        '--cap': guide.traits.ends === 'round' ? 'round' : 'butt', '--join': guide.traits.corners === 'round' ? 'round' : 'miter',
      } as CSSProperties}>
        <div className="guide-construction">
          <svg viewBox="-3 -3 54 54" role="img" aria-label={`The ${icon} icon over its construction, on a grid of 48 by 48`}>
            <path className="guide-fine" d={Array.from({ length: 25 }, (_, index) => `M${index * 2} 0V48M0 ${index * 2}H48`).join('')} />
            <path className="guide-keys" d="M0 0H48V48H0ZM0 0L48 48M48 0L0 48M24 -3V51M-3 24H51M8 8H40V40H8Z" />
            {[4, 8, 12, 16, 20].map(radius => <circle key={radius} className="guide-keys" cx="24" cy="24" r={radius} />)}
            <path d={ring + large.path} />
            <path className="guide-center" d={ring + large.path} />
          </svg>
          <dl>
            {Object.entries(guide.traits).map(([trait, choice]) => (
              <div key={trait}>
                <dt>{trait}</dt>
                {Object.entries(traits[trait as keyof typeof traits]).map(([name, drawing]) => (
                  <dd key={name} aria-hidden={name !== choice} data-chosen={name === choice || undefined}><svg viewBox="0 0 48 32" aria-hidden>{drawing}</svg>{name}</dd>
                ))}
              </div>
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

      {shapes.map((shape, index) => <Shape key={index} {...shape} />)}

      {feature && (
        <>
          <div className="guide-tile guide-feature" style={{ background: feature.background, color: labelOn(feature.background) }}>{feature.drawing}</div>
          <div className="guide-tile guide-kit"><ComponentKit /></div>
        </>
      )}
    </div>
  )
}
