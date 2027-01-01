import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

const looks: Record<string, string> = { a: 'green', b: 'green', c: 'green', d: 'deep', e: 'deep', f: 'deep', n: 'night' }
const line = 'M0 34L9 29 18 31 27 20 36 24 45 14 54 18 63 9 72 15 81 6 90 10 100 2'

/** Rows of a list, each with a value next to it. */
const List = ({ rows, look }: { rows: number; look: string }) => (
  <div className="module-list">{Array.from({ length: rows }, (_, row) => <div key={row}><i className="module-white" /><i className={`module-${look}`} /></div>)}</div>
)

/** One block by its letter: a story, an advert, a quote, a chart, a list, a panel of the market, or a numbered block. */
function Block({ letter, number, rows, style }: { letter: string; number: number; rows: number; style: CSSProperties }) {
  const block = (look: string, children: ReactNode) => <div className={`module-block module-${look}`} style={style}>{children}</div>
  switch (letter) {
    case 'L': return <div className="module-block" style={style}><List rows={rows} look="green" /></div>
    case 'S': return block('dark', <><span className="module-number">{number}</span><span className="module-headline"><i /><i /><i />{rows > 3 && <><i /><i /></>}</span></>)
    case 'A': return block('grey', <b>AD</b>)
    case 'C': return block('grey', <b className="module-chart"><i /><i /><i /></b>)
    case 'Q': return block('night', <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="module-line"><path d={`${line}V40H0Z`} /><path d={line} /></svg>)
    case 'G': return block('best', <><i className="module-tag" /><List rows={4} look="green" /></>)
    case 'R': return block('worst', <><i className="module-tag" /><List rows={4} look="red" /></>)
    default: return block(looks[letter], number)
  }
}

/** Every layout on the sheet (see index.css) goes through three compositions. A letter is a block and the cells it takes, and a number repeats its row.
    Blocks never stretch: there are more or fewer of them, each on whole cells. */
const layouts: Record<string, string[]> = {
  front: ['3SSSSSSAAAA 2SSSSSSQQQQ 1aaddbbQQQQ 2aaddbbeeee', '4SSSSSSSSSS 4aaaaaddddd', '4QQQQSSSSSS 2aaddbbeecc 2AAAAAAAAAA'],
  article: ['2aaaaAA 2ddeeAA', '4aaaddd', '2aaaaaa 2dddAAA'],
  phone: ['3SSSS 2aadd 1AAAA 2bbbb', '3SSSS 1aaaa 1dddd 1bbbb 1eeee 1QQQQ', '2aaaa 3SSSS 3QQQQ'],
  pair: ['2aaaa 2ddnn', '4aaaa', '2aadd 2nnbb'],
  best: ['4GGGRRR', '4GGGGGG', '4RRRGGG'],
  chart: ['2QQQQ 2aaCC', '4QQQQ', '2aaCC 2QQQQ'],
  tall: ['2aaaddd 2aaaAAA 2eeebbb 2nnnCCC', '4aaaaaa 2ddnnbb 2AAAAAA', '2aaddbb 2eennCC 2AAAAAA 2cccfff'],
  topics: ['4', '2', '3'],
  strip: ['4aaddnn', '4aaaddd', '4aaaaaa'],
  live: ['4LLLLaaaadddd 3LLLLnnSSSSSS 1AAAAnnSSSSSS', '4LLLLSSSSSSSS 1QQQQSSSSSSSS 3QQQQaaddbbnn', '4LLLLbbbbbbbb 1LLLLnnnnSSSS 3CCCCnnnnSSSS'],
}

function Composition({ cells, state }: { cells: string; state: number }) {
  const at = (index: number) => ({ '--state': state, '--block': index }) as CSSProperties
  if (/^\d$/.test(cells)) return <div className="module-state module-cards">{Array.from({ length: Number(cells) }, (_, index) => <div key={index} className="module-block module-card" style={at(index)}><b>{index + 1}</b></div>)}</div>

  const rows = cells.split(' ').flatMap(row => Array<string>(Number(row[0])).fill(row.slice(1)))
  const letters = [...new Set(rows.join(''))]
  const numbered = letters.filter(letter => letter in looks || letter === 'S')
  return (
    <div className="module-state" style={{ gridTemplateAreas: rows.map(row => `"${[...row].join(' ')}"`).join(' ') }}>
      {letters.map((letter, index) => <Block key={letter} letter={letter} number={numbered.indexOf(letter) + 1} rows={rows.filter(row => row.includes(letter)).length} style={{ gridArea: letter, ...at(index) }} />)}
    </div>
  )
}

/** The page layouts of ECO, from the same blocks on the same grid. They change while they are on the screen (see index.css). */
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
      {Object.entries(layouts).map(([name, states], index) => (
        <div key={name} aria-hidden className="module" style={{ gridArea: name, '--module': index % 5 } as CSSProperties}>
          {states.map((cells, state) => <Composition key={state} cells={cells} state={state} />)}
        </div>
      ))}
    </div>
  )
}
