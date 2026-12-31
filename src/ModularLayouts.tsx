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
  const grown = value * [1.9, 1.3, 1.6, .8, 1.4, 1.1][index]
  const shrunk = value * [.7, 1.5, .6, 1.8, .9, 1.6][index]
  const total = text + value
  return <Row key={index}><Block of={[text, total - grown, total - shrunk]} look="white" /><Block of={[value, grown, shrunk]} look={look} /></Row>
})

const layouts = {
  'big-1': [
    <Row key="a">
      <Column of={[298, 236, 330]}><Block of={[140, 196, 92]}>1</Block><Row of={[144, 88, 192]}><Block of={[1, 1.8, 1]}>2</Block><Block of={[1, 1, 1.9]}>3</Block></Row></Column>
      <Ad of={[149, 211, 117]} />
    </Row>,
    <Row key="b">
      <Block of={[298, 224, 340]} look="dark">1<span className="module-text"><i /><i /><i /></span></Block>
      <Column of={[149, 223, 107]}><Block of={[1, 1, 1.4]}>2</Block><Block of={[1, 2.1, 1]}>3</Block><Block of={[1, .9, .8]}>4</Block><Block of={[1, .9, 1.7]}>5</Block></Column>
    </Row>,
    <Row key="c">
      <Column of={[193, 132, 236]}><Block of={[189, 110, 150]}>1</Block><Block of={[94, 173, 133]}>2</Block></Column>
      <Block of={[96, 188, 72]}>3</Block>
      <Column of={[149, 118, 130]}><Ad of={[1, 1.7, .8]} /><Chart of={[1, .8, 1.6]} /></Column>
    </Row>,
  ],
  small: [
    <Row key="a">
      <Column of={[67, 48, 92]}><Block of={[2, 1, 1.3]}>1</Block><Block of={[1, 1.9, 1]}>2</Block></Column>
      <Column of={[67, 100, 52]}><Block of={[1, 1.8, 1]}>3</Block><Block of={[1, 1, 1.4]}>4</Block><Block of={[1, .9, 1.9]}>5</Block><Block of={[1, 1.2, 1]}>6</Block></Column>
      <Column of={[112, 98, 102]}><Ad of={[80, 128, 64]} /><Chart of={[120, 72, 136]} /></Column>
    </Row>,
    <Row key="b">
      <Column of={[51, 70, 42]}>{list(6, 'green', [36, 12])}</Column>
      <Column of={[198, 179, 207]}><Row of={[1, 1.5, .7]}><Block of={[1, 1.8, 1]}>1</Block><Block of={[1, 1, 1.7]}>2</Block></Row><Block of={[1, .8, 1.4]}>3</Block></Column>
    </Row>,
    <div key="c" className="module-row module-panels">
      <Block of={[1, 1.4, .8]} look="best"><i /><div className="module-row module-column">{list(4, 'green', [78, 26])}</div></Block>
      <Block of={[1, .8, 1.4]} look="worst"><i /><div className="module-row module-column">{list(4, 'red', [78, 26])}</div></Block>
    </div>,
    <Column key="d">
      <Ad of={[21, 21, 42]} />
      <Row of={[88, 62, 96]}><Block of={[1, 1.7, 1]}>1</Block><Block of={[1, 1, 1.6]}>2</Block></Row>
      <Row of={[88, 114, 59]}><Block of={[1, .8, 1.6]}>3</Block><Block of={[1, 1.7, 1]}>4</Block><Chart of={[2.1, 1.6, 1.5]} /></Row>
    </Column>,
  ],
  'big-2': [
    <Row key="a"><Block of={[1, 1.9, .8]}>1</Block><Block of={[1, .8, .8]}>2</Block><Block of={[1, .8, 1.9]}>3</Block></Row>,
    <div key="b" className="module-row module-cards">
      <Block of={[1, 1.5, .9]} look="card"><b>1</b></Block><Block of={[1, .9, 1.5]} look="card"><b>2</b></Block><Block of={[1, .9, .9]} look="card"><b>3</b></Block><Block of={[1, .9, .9]} look="card"><b>4</b></Block>
    </div>,
    <Row key="c">
      <Block of={[219, 150, 252]}>1</Block>
      <Column of={[109, 164, 92]}><Block of={[1, 1.6, .8]}>2</Block><Block of={[1, .8, 1.5]}>4</Block></Column>
      <Column of={[109, 123, 93]}><Block of={[1, .8, 1.5]}>3</Block><Block of={[1, 1.7, .8]}>5</Block></Column>
    </Row>,
  ],
}

/** The page layouts of ECO, from the same blocks. The blocks grow and shrink from one layout to the next while they are on the screen (see index.css). */
export default function ModularLayouts({ set, label }: { set: keyof typeof layouts; label: string }) {
  const modules = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = modules.current!
    const observer = new IntersectionObserver(([entry]) => { element.toggleAttribute('data-moving', entry.isIntersecting) })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={modules} role="img" aria-label={label} className={`modules modules-${set}`}>
      <div aria-hidden>{layouts[set].map((layout, index) => <div key={index} className="module" style={{ '--module': index } as CSSProperties}>{layout}</div>)}</div>
    </div>
  )
}
