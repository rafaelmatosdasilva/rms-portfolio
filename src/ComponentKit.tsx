import type { ReactNode } from 'react'

const Icon = ({ path }: { path: string }) => <svg viewBox="0 0 24 24" aria-hidden><path d={path} /></svg>

const down = 'M7 10L12 15L17 10'
const next = 'M10 7L15 12L10 17'
const check = 'M6 12.5L10.5 17L18 8'
const plus = 'M12 6V18M6 12H18'
const cross = 'M7 7L17 17M17 7L7 17'

/** Each cell takes some of the 12 columns. A row always adds up to 12, so the grid holds on every project. */
const Cell = ({ columns, children }: { columns: 2 | 3 | 4 | 6; children: ReactNode }) => <div data-columns={columns}>{children}</div>

/** The smallest parts that every digital product shares, plain on purpose and the same on every project. They are drawings, not controls. */
export default function ComponentKit() {
  return (
    <div className="kit" role="img" aria-label="Basic components, such as buttons, inputs, menus, switches and cards">
      <Cell columns={3}><span className="kit-button" data-kind="primary">Button</span></Cell>
      <Cell columns={3}><span className="kit-button" data-kind="secondary">Button</span></Cell>
      <Cell columns={3}><span className="kit-button">Button</span></Cell>
      <Cell columns={3}><span className="kit-button" data-kind="icon"><Icon path={plus} /></span><span className="kit-button" data-kind="icon"><Icon path={cross} /></span></Cell>

      <Cell columns={4}><span className="kit-field">Input</span></Cell>
      <Cell columns={4}><span className="kit-field">Select<Icon path={down} /></span></Cell>
      <Cell columns={4}><span className="kit-field" data-kind="stepper"><Icon path="M6 12H18" />1<Icon path={plus} /></span></Cell>

      <Cell columns={2}><span className="kit-box" data-on><Icon path={check} /></span><span className="kit-box" /></Cell>
      <Cell columns={2}><span className="kit-box" data-kind="radio" data-on><i /></span><span className="kit-box" data-kind="radio" /></Cell>
      <Cell columns={2}><span className="kit-switch" data-on><i /></span></Cell>
      <Cell columns={2}><span className="kit-switch"><i /></span></Cell>
      <Cell columns={2}><span className="kit-tag">Tag</span></Cell>
      <Cell columns={2}><span className="kit-badge">3</span></Cell>

      <Cell columns={6}><span className="kit-tabs"><b>Tab</b><span>Tab</span><span>Tab</span></span></Cell>
      <Cell columns={6}><span className="kit-pages"><Icon path="M14 7L9 12L14 17" /><b>1</b><span>2</span><span>3</span><Icon path={next} /></span></Cell>

      <Cell columns={6}><span className="kit-line"><i /><b /></span></Cell>
      <Cell columns={6}><span className="kit-line"><i /></span></Cell>

      <Cell columns={4}><span className="kit-card"><i /><b>Card</b><span>Text</span></span></Cell>
      <Cell columns={4}><span className="kit-menu"><b>Option<Icon path={check} /></b><span>Option</span><span>Option</span><span>Option</span></span></Cell>
      <Cell columns={4}>
        <span className="kit-stack">
          <span className="kit-tip">Tooltip</span>
          <span className="kit-field" data-kind="message"><i />Message<Icon path={cross} /></span>
          <span className="kit-person"><i /><span><b>Name</b><span>Text</span></span></span>
        </span>
      </Cell>
    </div>
  )
}
