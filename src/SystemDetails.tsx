import { useEffect, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'

/** The colour tokens of each project in index.css, such as --osm-1, and their main colour. */
const projects: Record<string, { token: string; hex: string }> = {
  '/eco-economia-online': { token: '--eco', hex: '#18d818' },
  '/osm-the-art-of-engineering': { token: '--osm', hex: '#ff4747' },
  '/smartspanner': { token: '--smartspanner', hex: '#ffb92e' },
  '/nebulae-software': { token: '--nebulae', hex: '#f02da1' },
  '/cpr-portuguese-resuscitation-council': { token: '--cpr', hex: '#ff4747' },
  '/slagen-and-zonen': { token: '--slagen-zonen', hex: '#5295ff' },
}

type Box = { x: number; y: number; w: number; h: number }
type Text = Box & { label: string }
type Card = { host: HTMLElement; href: string; image: Box; title: Text; padding: number }
type Page = { cards: Card[]; intro?: { host: HTMLElement; name: Text; portrait: Box } }

function boxOf(element: Element, host: HTMLElement): Box {
  const box = element.getBoundingClientRect()
  const origin = host.getBoundingClientRect()
  return { x: box.left - origin.left, y: box.top - origin.top, w: box.width, h: box.height }
}

/** The largest text in an element, with its real type settings. */
function mainText(root: Element, host: HTMLElement): Text {
  const size = (element: Element) => parseFloat(getComputedStyle(element).fontSize)
  const text = Array.from(root.querySelectorAll('*'))
    .filter(element => Array.from(element.childNodes).some(node => node.nodeType === Node.TEXT_NODE && node.textContent!.trim()))
    .reduce((a, b) => (size(b) > size(a) ? b : a))
  const { fontSize, fontWeight, lineHeight } = getComputedStyle(text)
  const range = document.createRange()
  range.selectNodeContents(text)
  const lines = range.getBoundingClientRect()
  return { ...boxOf(text, host), w: lines.width, x: lines.left - host.getBoundingClientRect().left, label: `Manrope ${fontWeight} ${parseFloat(fontSize)}/${parseFloat(lineHeight)}` }
}

function measure(): Page {
  const visible = (element: HTMLElement) => element.offsetParent !== null
  const cards = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[data-name="Case Study Card"]')).filter(visible).map(card => {
    const container = card.querySelector('[data-name="Container"]') ?? card
    const host = innerWidth < 1140 ? card : container.parentElement!
    return {
      host,
      href: card.getAttribute('href')!,
      image: boxOf(card.querySelector('[data-name="Image Container"]')!, host),
      title: mainText(card.querySelector('[data-name="Header"]')!, host),
      padding: parseFloat(getComputedStyle(host).paddingTop),
    }
  })
  const host = Array.from(document.querySelectorAll<HTMLElement>('[data-name="Card About"]')).find(visible)
  const portrait = host && Array.from(host.querySelectorAll('img')).find(image => image.offsetParent)
  return { cards, intro: host && portrait ? { host, name: mainText(host, host), portrait: boxOf(portrait, host) } : undefined }
}

const place = ({ x, y, w, h }: Box): CSSProperties => ({ left: x, top: y, width: w, height: h })
const px = (value: number) => Math.round(value)

function CropMarks({ box }: { box: Box }) {
  return <div className="system-crop" style={place(box)}><i /><i /><i /><i /></div>
}

function CardDetails({ card, index, total }: { card: Card; index: number; total: number }) {
  const { token, hex } = projects[card.href]
  const { image, title, padding } = card
  const room = image.x < title.x ? card.host.offsetWidth - title.x - padding : image.x - title.x - 40
  return (
    <>
      <div className="system-back">
        <b className="system-hex" style={{ left: title.x, fontSize: Math.min(220, room / 3.4) }}>{hex.slice(1).toUpperCase()}</b>
        <i className="system-guide" style={{ left: image.x }} />
        <i className="system-guide" style={{ left: image.x + image.w }} />
        <i className="system-guide" style={{ left: title.x }} />
      </div>
      <div className="system-front">
        <CropMarks box={image} />
        <div className="system-row" style={{ left: image.x, width: image.w, top: image.y - 34 }}>
          <span>{String(index + 1).padStart(2, '0')}/{String(total).padStart(2, '0')}</span>
        </div>
        <div className="system-row" style={{ left: image.x, width: image.w, top: image.y + image.h + 18 }}>
          {[1, 2, 3].map(step => (
            <span key={step}><i className="system-swatch" style={{ background: `var(${token}-${step})` }} />{step === 1 ? `${token}-1 ${hex}` : `-${step}`}</span>
          ))}
        </div>
        <div className="system-type" style={{ ...place(title), '--project': `var(${token}-1)` } as CSSProperties} />
      </div>
    </>
  )
}

/** Reveals the design system behind the home page. Every value is a real token or a live measurement. */
export default function SystemDetails() {
  const [page, setPage] = useState<Page>({ cards: [] })
  const [view, setView] = useState({ width: 0, height: 0 })

  useEffect(() => {
    const update = () => {
      setPage(measure())
      setView({ width: innerWidth, height: innerHeight })
    }
    update()
    void document.fonts.ready.then(update)
    addEventListener('resize', update)
    return () => removeEventListener('resize', update)
  }, [])

  const { cards, intro } = page
  const breakpoint = view.width < 1680 ? 1140 : 1680
  if (!cards.length) return null

  if (view.width < 1140) {
    return cards.map((card, index) => createPortal(
      <div aria-hidden className="system-compact">
        <span>{String(index + 1).padStart(2, '0')}</span>
        <span>{projects[card.href].hex}</span>
      </div>, card.host, card.href))
  }

  return (
    <>
      {cards.map((card, index) => createPortal(
        <div aria-hidden className="system-layer"><CardDetails card={card} index={index} total={cards.length} /></div>, card.host, card.href))}
      {intro && createPortal(
        <div aria-hidden className="system-intro">
          <i className="system-line" style={{ top: intro.name.y }} />
          <i className="system-line" style={{ top: intro.name.y + intro.name.h }} />
          <span className="system-note" style={{ left: intro.name.x + intro.name.w + 24, top: intro.name.y + intro.name.h + 8 }}>{intro.name.label}</span>
          <CropMarks box={intro.portrait} />
          <span className="system-note" style={{ left: intro.portrait.x + intro.portrait.w + 24, top: intro.portrait.y - 12 }}>{px(intro.portrait.w)} × {px(intro.portrait.h)}</span>
        </div>, intro.host)}
      <div aria-hidden className="system-edge system-edge-left"><span>@media (min-width: {breakpoint}px)</span><span>{view.width} × {view.height}</span></div>
      <div aria-hidden className="system-edge system-edge-right"><span>font-family: Manrope</span><span>--background #050505</span></div>
    </>
  )
}
