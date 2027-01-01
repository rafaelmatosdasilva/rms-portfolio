import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

/** The cells of the grid that something takes along its row or column, in each of the three layouts that a module goes through. With 0 it is closed. */
type Cells = [number, number, number]
type Part = { of: Cells; children?: ReactNode }

const cells = ([a, b, c]: Cells) => ({ '--a': a, '--b': b, '--c': c }) as CSSProperties
const Row = ({ of, children }: Part) => <div className="module-cell module-row" style={cells(of)}>{children}</div>
const Column = ({ of, children }: Part) => <div className="module-cell module-column" style={cells(of)}>{children}</div>
const Block = ({ of, look = 'green', children }: Part & { look?: string }) => <div className="module-cell" style={cells(of)}><div className={`module-block module-${look}`}>{children}</div></div>

const Ad = ({ of }: Part) => <Block of={of} look="grey"><b>AD</b></Block>
const Chart = ({ of }: Part) => <Block of={of} look="grey"><b className="module-chart"><i /><i /><i /></b></Block>
/** The main story, on a picture with the rings of the symbol, with its label and the lines of its headline and text. */
const Story = ({ of, text, children }: Part & { text?: boolean }) => <Block of={of} look="dark"><span className="module-number">{children}</span><span className="module-headline"><i /><i /><i />{text && <><i /><i /></>}</span></Block>
const line = 'M0 34L9 29 18 31 27 20 36 24 45 14 54 18 63 9 72 15 81 6 90 10 100 2'
const Quote = ({ of }: Part) => <Block of={of} look="night"><svg viewBox="0 0 100 40" preserveAspectRatio="none" className="module-line"><path d={`${line}V40H0Z`} /><path d={line} /></svg></Block>
/** A row of a list, with a value next to its text. */
const Item = ({ look = 'green' }: { look?: string }) => <><i className="module-white" /><i className={`module-${look}`} /></>
const Market = ({ of, look, value }: Part & { look: string; value: string }) => <Block of={of} look={look}><i className="module-tag" /><div className="module-list">{[1, 2, 3, 4].map(row => <div key={row} className="module-item"><Item look={value} /></div>)}</div></Block>

const whole: Cells = [1, 1, 1]
/** Every layout on the sheet (see index.css), from the same blocks on the same grid. */
const layouts: Record<string, ReactNode> = {
  front: <Row of={whole}>
    <Column of={[6, 10, 6]}><Story of={[5, 4, 4]} text>1</Story><Row of={[3, 4, 4]}><Block of={[2, 5, 3]}>2</Block><Block of={[2, 5, 3]} look="deep">3</Block><Block of={[2, 0, 0]}>4</Block></Row></Column>
    <Column of={[4, 0, 4]}><Ad of={[3, 3, 2]} /><Quote of={[3, 3, 6]} /><Block of={[2, 2, 0]} look="deep">5</Block></Column>
  </Row>,
  article: <Row of={whole}>
    <Column of={[4, 6, 3]}><Block of={[2, 2, 4]}>1</Block><Row of={[2, 2, 0]}><Block of={[2, 6, 2]} look="deep">2</Block><Block of={[2, 0, 2]} look="deep">3</Block></Row></Column>
    <Ad of={[2, 0, 3]} />
  </Row>,
  phone: <Column of={whole}>
    <Story of={[3, 3, 3]}>1</Story>
    <Row of={[2, 1, 2]}><Block of={[2, 2, 4]}>2</Block><Block of={[2, 2, 0]} look="deep">3</Block></Row>
    <Ad of={[1, 0, 0]} /><Block of={[2, 1, 0]}>4</Block><Block of={[0, 1, 0]} look="deep">5</Block><Block of={[0, 1, 0]}>6</Block><Quote of={[0, 1, 3]} />
  </Column>,
  pair: <Column of={whole}><Block of={[2, 4, 1]}>1</Block><Row of={[2, 0, 1]}><Block of={whole} look="deep">2</Block><Block of={whole} look="night">3</Block></Row><Block of={[0, 0, 2]}>4</Block></Column>,
  best: <Row of={whole}><Market of={[3, 6, 2]} look="best" value="green" /><Market of={[3, 0, 4]} look="worst" value="red" /></Row>,
  chart: <Column of={whole}><Quote of={[2, 4, 3]} /><Row of={[2, 0, 1]}><Block of={whole}>1</Block><Chart of={whole} /></Row></Column>,
  tall: <Row of={whole}>
    <Column of={[3, 6, 3]}><Block of={[4, 4, 2]}>1</Block><Block of={[2, 2, 2]} look="deep">2</Block><Block of={[2, 2, 4]} look="night">3</Block></Column>
    <Column of={[3, 0, 3]}><Block of={[2, 2, 2]} look="deep">4</Block><Ad of={[2, 2, 4]} /><Block of={[2, 2, 2]}>5</Block><Chart of={[2, 2, 0]} /></Column>
  </Row>,
  topics: <div className="module-cell module-row module-cards" style={cells(whole)}>
    <div className="module-cell" style={cells([1, 3, 2])} />
    {([[2, 2, 2], [2, 2, 2], [2, 0, 2], [2, 0, 0]] as Cells[]).map((of, index) => <Block key={index} of={of} look="card"><b>{index + 1}</b></Block>)}
    <div className="module-cell" style={cells([1, 3, 2])} />
  </div>,
  strip: <Row of={whole}><Block of={[2, 3, 6]}>1</Block><Block of={[2, 3, 0]} look="deep">2</Block><Block of={[2, 0, 0]} look="night">3</Block></Row>,
  live: <Row of={whole}>
    <Column of={[4, 4, 4]}>{[1, 2, 3, 4, 5, 6, 7].map(row => <Block key={row} of={[1, row > 4 ? 0 : 1, row > 5 ? 0 : 1]} look="item"><Item /></Block>)}<Ad of={[1, 0, 3]} /><Quote of={[0, 4, 0]} /></Column>
    <Column of={[8, 8, 8]}><Row of={[4, 3, 4]}><Block of={[4, 4, 6]}>1</Block><Block of={[4, 4, 2]} look="deep">2</Block></Row><Row of={[4, 5, 4]}><Story of={[6, 8, 4]} text>3</Story><Block of={[2, 0, 4]} look="night">4</Block></Row></Column>
  </Row>,
}

/** The page layouts of ECO. Columns and rows open and close from one layout to the next while they are on the screen (see index.css). */
export default function ModularLayouts({ label }: { label: string }) {
  const modules = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = modules.current!
    const observer = new IntersectionObserver(([entry]) => { element.toggleAttribute('data-moving', entry.isIntersecting) })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={modules} role="img" aria-label={label} className="modules">
      {Object.entries(layouts).map(([name, layout], index) => <div key={name} aria-hidden className="module" style={{ gridArea: name, '--module': index % 5 } as CSSProperties}><div>{layout}</div></div>)}
    </div>
  )
}
