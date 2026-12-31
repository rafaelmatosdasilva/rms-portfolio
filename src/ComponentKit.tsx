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

const down = 'M7 10L12 15L17 10'
const left = 'M14 7L9 12L14 17'
const right = 'M10 7L15 12L10 17'
const minus = 'M6 12H18'
const plus = 'M12 6V18M6 12H18'
const check = 'M6 12.5L10.5 17L18 8'
const glass = 'M10.5 5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11M14.5 14.5L19 19'

/** Each cell takes some of the 12 columns. A row always adds up to 12, so the grid holds on every project. */
const Cell = ({ columns, children }: { columns: 3 | 4 | 6 | 12; children: ReactNode }) => <div data-columns={columns}>{children}</div>

/** The small components that every project shares, in the style of one of them. They are drawings, not controls. */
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
    <div className="kit" role="img" aria-label={label} data-field={style.field} data-arrows={style.arrows} data-tabs={style.tabs} style={look}>
      <Cell columns={3}><span className="kit-button" data-kind="primary">{words.primary}</span></Cell>
      <Cell columns={3}><span className="kit-button">{words.secondary}</span></Cell>
      <Cell columns={3}><span className="kit-link"><Drawn name={words.link.icon} />{words.link.name}</span></Cell>
      <Cell columns={3}><span className="kit-arrow"><Line path={left} /></span><span className="kit-arrow"><Line path={right} /></span></Cell>

      <Cell columns={4}><span className="kit-field"><b>{words.select.label}</b><span>{words.select.value}<Line path={down} /></span></span></Cell>
      <Cell columns={4}><span className="kit-field"><b>{words.search.label}</b><span data-empty>{words.search.value}<Line path={glass} /></span></span></Cell>
      <Cell columns={4}><span className="kit-field"><b>{words.stepper.label}</b><span className="kit-stepper"><i><Line path={minus} /></i><b>{words.stepper.value}</b><i><Line path={plus} /></i></span></span></Cell>

      <Cell columns={6}><span className="kit-tabs"><b>{words.tabs[0]}</b><span>{words.tabs[1]}</span><span>{words.tabs[2]}</span></span></Cell>
      <Cell columns={3}><span className="kit-box" data-on><Line path={check} /></span><span className="kit-box" /><span className="kit-box" data-kind="radio" data-on><i /></span></Cell>
      <Cell columns={3}><span className="kit-switch" data-on><i /></span><span className="kit-switch"><i /></span></Cell>

      <Cell columns={3}><span className="kit-tag">{words.tag}</span><span className="kit-count">{words.count}</span></Cell>
      <Cell columns={3}><span className="kit-tip"><b>{words.tip.title}</b><span>{words.tip.note}</span></span></Cell>
      <Cell columns={6}><span className="kit-dots"><i /><i /><i data-on /><i /><i /></span></Cell>

      <Cell columns={4}><span className="kit-menu">{words.menu.map(({ name, icon: drawing }, index) => <span key={name} data-on={index === 2 || undefined}><Drawn name={drawing} />{name}</span>)}</span></Cell>
      <Cell columns={4}>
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
      <Cell columns={4}><span className="kit-card kit-rows">{words.rows.map(({ name, note, color }) => <span key={name}><i style={{ background: color }} /><span><b>{name}</b><span>{note}</span></span><Line path={right} /></span>)}</span></Cell>

      <Cell columns={12}>{business}</Cell>
    </div>
  )
}
