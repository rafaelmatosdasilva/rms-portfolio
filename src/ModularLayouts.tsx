import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

/** Whether something is there in each of the three layouts that a page goes through. */
type Turns = [0 | 1, 0 | 1, 0 | 1]
/** The size in cells of the grid, which never changes. `x` opens and closes it along a row, and `y` along a column. */
type Size = { w: number; h: number; x?: Turns; y?: Turns; children?: ReactNode }

const size = ({ w, h, x, y }: Size) => {
  const [a, b, c] = x ?? y ?? [1, 1, 1]
  return { className: `module-cell ${x ? 'module-x' : y ? 'module-y' : ''}`, style: { '--w': w, '--h': h, '--a': a, '--b': b, '--c': c } as CSSProperties }
}
function Block({ look = 'green', children, ...cells }: Size & { look?: string }) {
  const { className, style } = size(cells)
  return <div className={`${className} module-window`} style={style}><div className={`module-block module-${look}`}>{children}</div></div>
}
function Column({ children, ...cells }: Size) {
  const { className, style } = size(cells)
  return <div className={`${className} module-column`} style={style}><div>{children}</div></div>
}
const Row = ({ children, turn, back }: { children: ReactNode; turn?: number; back?: boolean }) => <div className="module-row" data-back={back ? '' : undefined} style={turn === undefined ? undefined : { '--turn': `${-turn}s` } as CSSProperties}>{children}</div>
const Module = ({ children }: { children: ReactNode }) => <div className="module">{children}</div>

const Ad = (cells: Size) => <Block {...cells} look="grey"><b>AD</b></Block>
const Chart = (cells: Size) => <Block {...cells} look="grey"><b className="module-chart"><i /><i /><i /></b></Block>
/** The main story, on a picture with the rings of the symbol, with its label and the lines of its headline and text. */
const Story = ({ text, children, ...cells }: Size & { text?: boolean }) => <Block {...cells} look="dark"><span className="module-number">{children}</span><span className="module-headline"><i /><i /><i />{text && <><i /><i /></>}</span></Block>
const Quote = (cells: Size) => <Block {...cells} look="night"><svg viewBox="0 0 100 100" preserveAspectRatio="none" className="module-line"><path d="M0 82L46 44 60 58 100 18" /></svg></Block>
/** A row of a list, with a value next to its text. */
const Item = ({ look = 'green' }: { look?: string }) => <><i className="module-white" /><i className={`module-${look}`} /></>
const Market = ({ look, value, ...cells }: Size & { look: string; value: string }) => <Block {...cells} look={look}><i className="module-tag" /><div className="module-list">{[1, 2, 3, 4].map(row => <div key={row} className="module-item"><Item look={value} /></div>)}</div></Block>

/** Rows that come and go together. They keep their size, and are covered one after the other. */
const List = ({ rows, y }: { rows: number; y?: Turns }) => <Column w={4} h={rows} y={y}>{Array.from({ length: rows }, (_, row) => <Block key={row} w={4} h={1} look="item"><Item /></Block>)}</Column>

/** One screen of a phone. Half of its list makes room for a chart. */
const Phone = ({ x, first }: { x?: Turns; first?: Turns }) => (
  <Column w={2} h={8} x={x}>
    <Story w={2} h={4}>1</Story><Block w={2} h={1} look="deep">2</Block><Block w={2} h={1}>3</Block>
    <Column w={2} h={2} y={first}><Block w={2} h={1} look="deep">4</Block><Block w={2} h={1}>5</Block></Column><Quote w={2} h={2} y={first?.map(on => 1 - on) as Turns} />
  </Column>
)

/** The four parts of the sheet, of 12 by 8 cells. The rows of a part are always full: where one page closes a column, the page next to it opens one. */
const parts: ReactNode[] = [
  <Row key="front" turn={0}>
    <Module><Row>
      <Column w={6} h={8}><Story w={6} h={5} text>1</Story><Row><Block w={2} h={3}>2</Block><Block w={2} h={3} look="deep">3</Block><Block w={2} h={3}>4</Block></Row></Column>
      <Column w={2} h={8} x={[1, 1, 0]}><Ad w={2} h={3} /><Quote w={2} h={3} /><Block w={2} h={2} look="deep">5</Block></Column>
      <Column w={2} h={8} x={[1, 0, 0]}><Block w={2} h={3} look="deep">6</Block><Block w={2} h={3} look="night">7</Block><Chart w={2} h={2} /></Column>
    </Row></Module>
    <Module><Row><Phone first={[1, 0, 1]} /><Phone x={[0, 1, 1]} first={[0, 1, 0]} /><Phone x={[0, 0, 1]} first={[1, 1, 1]} /></Row></Module>
  </Row>,
  <Row key="list">
    <Module><Row turn={7.1}><Column w={4} h={8}>
      <List rows={4} /><List rows={1} y={[1, 1, 0]} /><List rows={3} y={[1, 0, 0]} />
      <Ad w={4} h={3} y={[0, 1, 0]} /><Quote w={4} h={4} y={[0, 0, 1]} />
    </Column></Row></Module>
    <Module>
      <Row turn={2.6} back><Block w={2} h={4}>1</Block><Block w={2} h={4} look="deep">2</Block><Block w={2} h={4} x={[1, 1, 0]}>5</Block><Block w={2} h={4} x={[1, 0, 0]} look="deep">6</Block><Ad w={2} h={4} x={[0, 1, 1]} /><Chart w={2} h={4} x={[0, 0, 1]} /></Row>
      <Row turn={9.4}><Block w={2} h={4} look="night">3</Block><Story w={6} h={4} x={[1, 1, 0]} text>4</Story><Block w={2} h={4} x={[0, 0, 1]}>4</Block><Block w={2} h={4} x={[0, 0, 1]} look="deep">5</Block><Ad w={2} h={4} x={[0, 0, 1]} /></Row>
    </Module>
  </Row>,
  <div key="market" className="module-halves">
    <Row turn={4.4} back>
      <Module><Row><Market w={3} h={4} look="best" value="green" x={[1, 1, 0]} /><Market w={3} h={4} look="worst" value="red" x={[1, 0, 1]} /></Row></Module>
      <Module><Row>
        <Column w={3} h={4}><Block w={3} h={2}>1</Block><Block w={3} h={2} look="deep">2</Block></Column><Column w={3} h={4}><Block w={3} h={2} look="night">3</Block><Block w={3} h={2}>4</Block></Column>
        <Column w={3} h={4} x={[0, 1, 1]}><Block w={3} h={2} look="deep">5</Block><Ad w={3} h={2} /></Column>
      </Row></Module>
    </Row>
    <Row turn={10.8}>
      <Module><div className="module-cards"><Row><Block w={2} h={4} look="card"><b>1</b></Block><Block w={2} h={4} look="card"><b>2</b></Block><Block w={2} h={4} x={[1, 1, 0]} look="card"><b>3</b></Block><Block w={2} h={4} x={[1, 0, 0]} look="card"><b>4</b></Block></Row></div></Module>
      <Module><Row><Block w={2} h={4} x={[0, 1, 1]}>1</Block><Block w={2} h={4} x={[0, 0, 1]} look="deep">2</Block><Quote w={4} h={4} /></Row></Module>
    </Row>
  </div>,
  <Row key="topics" turn={5.7} back>
    <Module><Row>
      <Column w={2} h={8}><Block w={2} h={4}>1</Block><Block w={2} h={2} look="deep">2</Block><Block w={2} h={2} look="night">3</Block></Column>
      <Column w={2} h={8} x={[1, 1, 0]}><Block w={2} h={2} look="deep">4</Block><Ad w={2} h={2} /><Block w={2} h={2}>5</Block><Chart w={2} h={2} /></Column>
      <Column w={2} h={8} x={[1, 0, 0]}><Block w={2} h={2}>6</Block><Block w={2} h={2} look="deep">7</Block><Quote w={2} h={4} /></Column>
    </Row></Module>
    <Module><Row>
      <Column w={2} h={8} x={[0, 0, 1]}><Ad w={2} h={4} /><Block w={2} h={4} look="night">6</Block></Column>
      <Column w={6} h={8}><Story w={6} h={4} text>1</Story><Row><Block w={2} h={4}>2</Block><Block w={2} h={4} look="deep">3</Block><Block w={2} h={4}>4</Block></Row></Column>
      <Column w={2} h={8} x={[0, 1, 1]}><Quote w={2} h={4} /><Block w={2} h={4} look="deep">5</Block></Column>
    </Row></Module>
  </Row>,
]

/** The page layouts of ECO. Blocks never change their size. There are more or fewer of them from one layout to the next, while they are on the screen (see index.css). */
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
      <div aria-hidden className="module-sheet">{parts.map((part, index) => <div key={index} className="module-part">{part}</div>)}</div>
    </div>
  )
}
