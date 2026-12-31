import type { CSSProperties, ReactNode } from 'react'

type Color = { name: string; value: string; use: string; /** Only for projects with print. */ print?: { cmyk: string; pantone: string } }

type Icon = { name: string; path: string; solid?: boolean }

/** A part of a digital product, drawn as it is on screen, and the tokens it is made of. */
type Component = { name: string; drawing: ReactNode; background: string; tokens: string[]; span: 4 | 6 | 8 }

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
  /** Four ways to put text on a colour. */
  pairs: { name: string; surface: string; ink: string }[]
  /** Its fonts, the one for titles first. The CSS family has to be in index.css. */
  fonts: { name: string; family: string; details: string[] }[]
  /** One line of text for each style. */
  samples: { name: string; font: string; text: string }[]
  /** Two letters that show the character of the font for titles. */
  letters: string
  /** The line and curves that the icons are drawn with. */
  strokes: Tile
  /** Icons on a 48px grid. */
  icons: Icon[]
  /** Twelve columns of shapes, such as the brand, its corners and its shadows. */
  shapes: (Tile & { span: 3 | 4 | 6 | 8 })[]
  /** Rows of twelve columns. Only for projects with a digital product. */
  components?: Component[]
}

type Tile = { /** Lets the drawing fill the tile to its edges. */ bleed?: boolean; drawing: ReactNode; names?: string[]; background: string }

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
  const { project, look, colors, scales, pairs, fonts, samples, letters, strokes, icons, shapes, components } = guide
  const [main] = colors
  const values: Record<string, string | undefined> = Object.fromEntries([
    ...colors.map(({ name, value }) => [name, value]),
    ...scales.flatMap(({ name, values }) => values.map((value, index) => [`${name}-${index + 1}`, value])),
  ])
  return (
    <div className="guide" role="group" aria-label={`${project} design system`} data-name="Style Guide" style={{ '--corner': look.corner, '--gap': look.gap } as CSSProperties}>
      <div className="guide-tile guide-wall">
        {colors.map(({ name, value, use, print }) => (
          <div key={name} style={{ background: value, color: labelOn(value) }}>
            <p><b>{name}</b><span>{use}</span></p>
            <dl>
              <div><dt>HEX</dt><dd>{value}</dd></div>
              <div><dt>RGB</dt><dd>{rgb(value)}</dd></div>
              {print && <div><dt>CMYK</dt><dd>{print.cmyk}</dd></div>}
              {print && <div><dt>Pantone</dt><dd>{print.pantone}</dd></div>}
            </dl>
          </div>
        ))}
        {scales.flatMap(({ name, values }) => values.map((value, index) => (
          <div key={name + index} style={{ background: value, color: labelOn(value) }}><b>{name}-{index + 1}</b><span>{value}</span></div>
        )))}
      </div>
      {pairs.map(({ name, surface, ink }) => (
        <div key={name} className="guide-tile guide-pair" style={{ background: surface, color: ink }}>
          <b style={{ fontFamily: fonts[0].family }} aria-hidden>Aa</b>
          <p style={{ color: labelOn(surface) }}><span>{name}</span><span>{contrast(surface, ink).toFixed(1)} to 1</span></p>
        </div>
      ))}

      <div className="guide-tile guide-type">
        {fonts.map(({ name, family, details }) => (
          <div key={name}>
            <p><b style={{ fontFamily: family }}>{name}</b>{details.map(detail => <span key={detail}>{detail}</span>)}</p>
            <p aria-hidden style={{ fontFamily: family }}>ABCDEFGHIJKLM NOPQRSTUVWXYZ 0123456789</p>
          </div>
        ))}
        <ul>{samples.map(({ name, font, text }) => <li key={name}><span>{name}</span><p style={{ font }}>{text}</p></li>)}</ul>
      </div>
      <div className="guide-tile guide-letters" aria-hidden style={{ background: main.value, color: labelOn(main.value) }}>
        <p style={{ fontFamily: fonts[0].family }}><i /><i /><i /><i />{letters}</p>
      </div>

      <Shape {...strokes} span={4} />
      <ul className="guide-tile guide-icons" style={{ '--signal': main.value } as CSSProperties}>
        {icons.map(({ name, path, solid }) => (
          <li key={name}>
            <svg viewBox="0 0 48 48" aria-hidden data-solid={solid}>
              <path className="guide-grid" d="M0 24H48M24 0V48" />
              {[4, 8, 12].map(radius => <circle key={radius} className="guide-grid" cx="24" cy="24" r={radius} />)}
              <circle cx="24" cy="24" r="20" />
              <path d={path} />
            </svg>
            <span>{name}</span>
          </li>
        ))}
      </ul>

      {shapes.map((shape, index) => <Shape key={index} {...shape} />)}

      {components?.map(({ name, drawing, background, tokens, span }) => (
        <div key={name} className="guide-tile guide-shape guide-component" data-span={span} style={{ background, color: labelOn(background) }}>
          <div>{drawing}</div>
          <div className="guide-tokens">
            <b>{name}</b>
            <ul>{tokens.map(token => <li key={token}>{values[token] && <i style={{ background: values[token] }} />}{token}</li>)}</ul>
          </div>
        </div>
      ))}
    </div>
  )
}
