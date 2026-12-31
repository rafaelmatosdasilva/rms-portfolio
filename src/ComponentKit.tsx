import type { CSSProperties, ReactNode } from 'react'

/** How a brand dresses the components. The components and their places are the same on every project. */
export type KitStyle = {
  /** The font of buttons, tabs and values, and the font of everything else. */
  title: string
  text: string
  /** The strongest weight of the text font. */
  strong: 500 | 700
  uppercase?: boolean
  background: string
  /** Cards, fields and round buttons. */
  surface: string
  ink: string
  muted: string
  /** Thin lines and everything that is off. */
  line: string
  main: string
  onMain: string
  /** The main colour where it is text, dark enough to read. */
  mainText: string
  /** Corners of buttons, of fields and boxes, and of cards. */
  corners: { button: string; field: string; card: string }
  shadow: string
  /** Fields with a line all around, or only below. */
  field: 'box' | 'line'
  /** Arrows and tabs with an outline, or filled. */
  arrows: 'outline' | 'filled'
  tabs: 'outline' | 'filled'
  menu: { background: string; ink: string; on: string; onInk: string }
  /** How thick the icons are, on their 48px grid, and how their lines end. */
  icon: { weight: number; cap: 'round' | 'butt' }
}

type Named = { name: string; icon: string }

/** What the components say, taken from the project. An icon is the name of one in its set. */
export type KitWords = {
  primary: string
  secondary: string
  link: Named
  select: { label: string; value: string }
  search: { label: string; value: string }
  stepper: { label: string; value: string }
  tabs: [string, string, string]
  tag: string
  count: string
  tip: { title: string; note: string }
  menu: [Named, Named, Named, Named]
  reading: { name: string; value: string; color: string; scale: string[]; at: number; action: string }
  rows: { name: string; note: string; color: string }[]
}

export type Kit = { style: KitStyle; words: KitWords; /** The component of its business, from BusinessKit. It takes the whole last row. */ business: ReactNode }

const Line = ({ path }: { path: string }) => <svg viewBox="0 0 24 24" aria-hidden><path d={path} /></svg>

const right = 'M10 7L15 12L10 17'
const check = 'M6 12.5L10.5 17L18 8'

/** Three equal columns. The component of the business takes a whole row. */
const Cell = ({ wide, children }: { wide?: boolean; children: ReactNode }) => <div data-wide={wide || undefined}>{children}</div>

/** The components that every project shares, in the style of one of them, without the ones that ComponentMatrix has. They are drawings, not controls. */
export default function ComponentKit({ kit: { style, words, business }, label, icon }: { kit: Kit; label: string; /** The path of an icon of the project. */ icon: (name: string) => string }) {
  const Drawn = ({ name }: { name: string }) => <svg className="kit-icon" viewBox="0 0 48 48" aria-hidden><path d={icon(name)} /></svg>
  const { reading } = words
  const step = 160 / reading.scale.length
  const look = {
    '--title': style.title, '--text': style.text, '--strong': style.strong, '--case': style.uppercase ? 'uppercase' : 'none',
    '--surface': style.surface, '--ink': style.ink, '--muted': style.muted, '--off': style.line, '--main': style.main, '--on-main': style.onMain, '--main-text': style.mainText,
    '--button': style.corners.button, '--field': style.corners.field, '--card': style.corners.card, '--shadow': style.shadow,
    '--weight': style.icon.weight, '--cap': style.icon.cap, '--join': style.icon.cap === 'round' ? 'round' : 'miter',
    '--menu': style.menu.background, '--menu-ink': style.menu.ink, '--menu-on': style.menu.on, '--menu-on-ink': style.menu.onInk,
  } as CSSProperties
  return (
    <div className="kit" role="img" aria-label={label} style={look}>
      <Cell><span className="kit-box" data-on><Line path={check} /></span><span className="kit-box" /><span className="kit-box" data-kind="radio" data-on><i /></span><span className="kit-switch" data-on><i /></span></Cell>
      <Cell><span className="kit-tag">{words.tag}</span><span className="kit-count">{words.count}</span></Cell>
      <Cell><span className="kit-tip"><b>{words.tip.title}</b><span>{words.tip.note}</span></span></Cell>

      <Cell><span className="kit-menu">{words.menu.map(({ name, icon: drawing }, index) => <span key={name} data-on={index === 2 || undefined}><Drawn name={drawing} />{name}</span>)}</span></Cell>
      <Cell>
        <span className="kit-card kit-reading">
          <b>{reading.name}</b>
          <span style={{ color: reading.color }}>{reading.value}</span>
          <svg viewBox="0 0 160 26" aria-hidden>
            {reading.scale.map((tone, index) => <rect key={tone} x={index * step} width={step} height="12" fill={tone} />)}
            <path d={`M${(reading.at + .5) * step} 16l8 8h-16Z`} fill={style.ink} />
          </svg>
          <span className="kit-button" data-kind="small">{reading.action}</span>
        </span>
      </Cell>
      <Cell><span className="kit-card kit-rows">{words.rows.map(({ name, note, color }) => <span key={name}><i style={{ background: color }} /><span><b>{name}</b><span>{note}</span></span><Line path={right} /></span>)}</span></Cell>

      <Cell wide>{business}</Cell>
    </div>
  )
}
