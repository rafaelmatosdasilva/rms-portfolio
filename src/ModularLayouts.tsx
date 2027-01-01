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
/** A share over one day, up to now. It keeps its size, and a block shows more or less of it. */
const line = 'M0.0 166.1L3.7 168.1L7.4 165.3L11.1 163.7L14.8 164.9L18.5 166.0L22.2 169.0L25.9 163.1L29.6 160.3L33.3 158.7L37.0 159.4L40.7 159.9L44.4 160.3L48.1 158.6L51.8 156.6L55.5 160.6L59.2 159.9L62.9 148.9L66.6 148.9L70.3 148.3L74.0 150.4L77.7 156.3L81.4 155.5L85.1 151.5L88.8 155.5L92.5 156.0L96.2 153.1L99.9 150.7L103.6 150.3L107.3 155.2L111.0 155.5L114.7 159.6L118.4 166.6L122.1 166.0L125.8 165.4L129.5 167.8L133.2 172.0L136.9 163.9L140.6 165.6L144.4 158.0L148.1 156.8L151.8 158.9L155.5 156.4L159.2 155.6L162.9 157.1L166.6 158.2L170.3 158.6L174.0 156.4L177.7 160.3L181.4 156.5L185.1 153.5L188.8 154.1L192.5 148.8L196.2 146.8L199.9 147.9L203.6 144.7L207.3 141.7L211.0 140.1L214.7 136.0L218.4 133.4L222.1 132.1L225.8 136.1L229.5 132.7L233.2 132.6L236.9 131.5L240.6 128.4L244.3 128.5L248.0 127.3L251.7 126.1L255.4 121.4L259.1 123.8L262.8 129.1L266.5 131.6L270.2 133.3L273.9 133.2L277.6 129.1L281.3 129.7L285.0 120.0'
const Quote = ({ of }: Part) => <Block of={of} look="night"><svg viewBox="0 0 300 600" className="module-line"><path d="M0 90H300M0 120H300M0 150H300M0 180H300" /><path d={`${line}V600H0Z`} /><path d={line} /><circle cx="285" cy="120" r="4" /></svg></Block>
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
    <Ad of={[2, 0, 3]} />
    <Column of={[4, 6, 3]}><Block of={[2, 2, 4]}>1</Block><Row of={[2, 2, 0]}><Block of={[2, 6, 2]} look="deep">2</Block><Block of={[2, 0, 2]} look="deep">3</Block></Row></Column>
  </Row>,
  phone: <Column of={whole}>
    <Story of={[3, 3, 3]}>1</Story>
    <Row of={[2, 1, 2]}><Block of={[2, 2, 4]}>2</Block><Block of={[2, 2, 0]} look="deep">3</Block></Row>
    <Ad of={[1, 0, 0]} /><Block of={[2, 1, 0]}>4</Block><Block of={[0, 1, 0]} look="deep">5</Block><Quote of={[0, 2, 3]} />
  </Column>,
  pair: <Column of={whole}><Block of={[2, 4, 1]}>1</Block><Row of={[2, 0, 1]}><Block of={whole} look="deep">2</Block><Block of={whole} look="night">3</Block></Row><Block of={[0, 0, 2]}>4</Block></Column>,
  best: <Row of={whole}><Market of={[3, 6, 0]} look="best" value="green" /><Market of={[3, 0, 6]} look="worst" value="red" /></Row>,
  chart: <Column of={whole}><Row of={[2, 0, 1]}><Block of={whole}>1</Block><Chart of={whole} /></Row><Quote of={[2, 4, 3]} /></Column>,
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
    <Column of={[4, 0, 4]}>{[1, 2, 3, 4, 5, 6, 7].map(row => <Block key={row} of={[1, row > 4 ? 0 : 1, row > 5 ? 0 : 1]} look="item"><Item /></Block>)}<Ad of={[1, 4, 3]} /></Column>
    <Column of={[8, 12, 8]}><Row of={[4, 3, 4]}><Block of={[4, 4, 6]}>1</Block><Block of={[4, 4, 2]} look="deep">2</Block></Row><Row of={[4, 5, 4]}><Story of={[6, 8, 4]} text>3</Story><Block of={[2, 0, 4]} look="night">4</Block></Row></Column>
  </Row>,
}

/** The page layouts of ECO. Columns and rows open and close from one layout to the next while they are on the screen,
    every module at its own time and some of them the other way round (see index.css). */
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
      {Object.entries(layouts).map(([name, layout], index) => <div key={name} aria-hidden className="module" style={{ gridArea: name, '--turn': `${-[0, 2.3, 7.1, 9.6, 4.9, 6.2, 1.1, 3.7, 10.4, 8.3][index]}s` } as CSSProperties}><div>{layout}</div></div>)}
    </div>
  )
}
