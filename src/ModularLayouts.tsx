import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

/** The share a block takes of its row or column in each of the three layouts that a module goes through. */
type Shares = [number, number, number]

const shares = ([a, b, c]: Shares) => ({ '--a': a, '--b': b, '--c': c }) as CSSProperties
const even: Shares = [1, 1, 1]

function Block({ of = even, look = 'green', children }: { of?: Shares; look?: string; children?: ReactNode }) {
  return <div className={`module-block module-${look}`} style={shares(of)}>{children}</div>
}
const Row = ({ of = even, children }: { of?: Shares; children: ReactNode }) => <div className="module-row" style={shares(of)}>{children}</div>
const Column = ({ of = even, children }: { of?: Shares; children: ReactNode }) => <div className="module-row module-column" style={shares(of)}>{children}</div>
const Ad = ({ of }: { of?: Shares }) => <Block of={of} look="grey"><b>AD</b></Block>
const Chart = ({ of }: { of?: Shares }) => <Block of={of} look="grey"><b className="module-chart"><i /><i /><i /></b></Block>

/** Rows of a list, each with a value next to it. */
const list = (count: number, look: string, [text, value]: [number, number]) => Array.from({ length: count }, (_, index) => {
  const grown = value * [1.9, 1.3, 1.6, .8, 1.4, 1.1, 1.7][index]
  const shrunk = value * [.7, 1.5, .6, 1.8, .9, 1.6, .8][index]
  const total = text + value
  return <Row key={index}><Block of={[text, total - grown, total - shrunk]} look="white" /><Block of={[value, grown, shrunk]} look={look} /></Row>
})

/** A headline on bars of colour, before it is read, with its label and the lines of the text below it. */
const Headline = ({ lines = 2, text = 0 }: { lines?: number; text?: number }) => (
  <span className="module-headline"><i />{Array.from({ length: lines }, (_, index) => <i key={index} />)}{Array.from({ length: text }, (_, index) => <i key={`t${index}`} />)}</span>
)
/** The main story, on a picture with the rings of the symbol. */
const Story = ({ of, lines, text, children }: { of?: Shares; lines?: number; text?: number; children?: ReactNode }) => <Block of={of} look="dark"><span className="module-number">{children}</span><Headline lines={lines} text={text} /></Block>
const line = 'M0 34L9 29 18 31 27 20 36 24 45 14 54 18 63 9 72 15 81 6 90 10 100 2'
const Quote = ({ of }: { of?: Shares }) => <Block of={of} look="night"><svg viewBox="0 0 100 40" preserveAspectRatio="none" className="module-line"><path d={`${line}V40H0Z`} /><path d={line} /></svg></Block>

/** Every layout has its own shape and size on the sheet, from a front page to a phone (see index.css). */
const layouts: Record<string, ReactNode> = {
  front: <Row>
    <Column of={[300, 250, 336]}><Story of={[150, 118, 168]} lines={3} text={2}>1</Story><Row of={[62, 94, 44]}><Block of={[1, 1.5, 1]}>2</Block><Block of={[1, 1, 1.6]} look="deep">3</Block><Block of={[1, .8, 1]}>4</Block></Row></Column>
    <Column of={[130, 180, 94]}><Ad of={[90, 60, 120]} /><Quote of={[60, 90, 50]} /><Block of={[60, 60, 40]} look="deep">5</Block></Column>
  </Row>,
  article: <Row>
    <Column of={[298, 236, 330]}><Block of={[140, 196, 92]}>1</Block><Row of={[144, 88, 192]}><Block of={[1, 1.8, 1]} look="deep">2</Block><Block of={[1, 1, 1.9]} look="deep">3</Block></Row></Column>
    <Ad of={[149, 211, 117]} />
  </Row>,
  phone: <Column>
    <Story of={[150, 110, 180]} lines={2}>1</Story>
    <Row of={[70, 100, 54]}><Block of={[1, 1.7, 1]}>2</Block><Block of={[1, 1, 1.6]} look="deep">3</Block></Row>
    <Ad of={[34, 34, 60]} />
    <Block of={[62, 90, 40]}>4</Block>
    <Quote of={[70, 50, 60]} />
  </Column>,
  pair: <Column><Block of={[1, 1.9, .8]}>1</Block><Row><Block of={[1, 1, 1.9]} look="deep">2</Block><Block of={[1, 1.8, 1]} look="night">3</Block></Row></Column>,
  best: <div className="module-row module-panels">
    <Block of={[1, 1.4, .8]} look="best"><i /><div className="module-row module-column">{list(4, 'green', [78, 26])}</div></Block>
    <Block of={[1, .8, 1.4]} look="worst"><i /><div className="module-row module-column">{list(4, 'red', [78, 26])}</div></Block>
  </div>,
  chart: <Column><Quote of={[150, 110, 170]} /><Row of={[50, 90, 40]}><Block of={[1, .7, 1.6]}>1</Block><Chart of={[1, 1.4, .8]} /></Row></Column>,
  tall: <Row>
    <Column of={[110, 150, 84]}><Block of={[2, 1, 1.3]}>1</Block><Block of={[1, 1.9, 1]} look="deep">2</Block><Block of={[1, .8, 1.7]} look="night">3</Block></Column>
    <Column of={[150, 110, 176]}><Block of={[1, 1.8, 1]} look="deep">4</Block><Ad of={[1.6, 1, 1.2]} /><Block of={[1, .9, 1.9]}>5</Block><Chart of={[1, 1.2, .8]} /></Column>
  </Row>,
  topics: <div className="module-row module-cards">
    <Block of={[1, 1.5, .9]} look="card"><b>1</b></Block><Block of={[1, .9, 1.5]} look="card"><b>2</b></Block><Block of={[1, .9, .9]} look="card"><b>3</b></Block><Block of={[1, .9, .9]} look="card"><b>4</b></Block>
  </div>,
  strip: <Row><Block of={[1, 1.9, .8]}>1</Block><Block of={[1, .8, .8]} look="deep">2</Block><Block of={[1, .8, 1.9]} look="night">3</Block></Row>,
  live: <Row>
    <Column of={[96, 130, 78]}>{list(7, 'green', [70, 24])}</Column>
    <Column of={[250, 216, 268]}><Row of={[100, 130, 76]}><Block of={[1.6, 1, 1.9]}>1</Block><Block of={[1, 1.6, 1]} look="deep">2</Block></Row><Row of={[90, 60, 114]}><Block of={[1, 1.2, .7]} look="night">3</Block><Story of={[1.9, 1.5, 2.2]} lines={2}>4</Story></Row></Column>
  </Row>,
}

/** The page layouts of ECO, from the same blocks. The blocks grow and shrink from one layout to the next while they are on the screen (see index.css). */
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
      {Object.entries(layouts).map(([name, layout], index) => <div key={name} aria-hidden className="module" style={{ gridArea: name, '--module': index % 5 } as CSSProperties}>{layout}</div>)}
    </div>
  )
}
