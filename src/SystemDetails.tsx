import { useEffect, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'

/** Colour variables of each project, named as in the Figma file. */
const projects: Record<string, { name: string; colors: string[] }> = {
  '/eco-economia-online': { name: 'ECO', colors: ['#18d818', '#0f150f', '#090c09'] },
  '/osm-the-art-of-engineering': { name: 'OSM', colors: ['#ff4747', '#1d1616', '#120d0d'] },
  '/smartspanner': { name: 'Smartspanner', colors: ['#ffb92e', '#171512', '#0e0d0b'] },
  '/nebulae-software': { name: 'Nebulae', colors: ['#f02da1', '#131320', '#0a0b10'] },
  '/cpr-portuguese-resuscitation-council': { name: 'CPR', colors: ['#ff4747', '#1d1616', '#120d0d'] },
  '/slagen-and-zonen': { name: 'Slagen Zonen', colors: ['#5295ff', '#131820', '#090c10'] },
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
  const { name, colors } = projects[card.href]
  const { image, title, padding } = card
  const room = image.x < title.x ? card.host.offsetWidth - title.x - padding : image.x - title.x - 40
  return (
    <>
      <div className="system-back" style={{ '--project': colors[0] } as CSSProperties}>
        <b className="system-hex" style={{ left: title.x, fontSize: Math.min(220, room / 3.4) }}>{colors[0].slice(1).toUpperCase()}</b>
        <i className="system-guide" style={{ left: image.x }} />
        <i className="system-guide" style={{ left: image.x + image.w }} />
        <i className="system-guide" style={{ left: title.x }} />
      </div>
      <div className="system-front" style={{ '--project': colors[0] } as CSSProperties}>
        <CropMarks box={image} />
        <div className="system-row" style={{ left: image.x, width: image.w, top: image.y - 34 }}>
          <span>{String(index + 1).padStart(2, '0')}/{String(total).padStart(2, '0')}</span>
          <span>Grid 4 × 462, gap 24, Radius 16</span>
        </div>
        <div className="system-row" style={{ left: image.x, width: image.w, top: image.y + image.h + 18 }}>
          {colors.map((color, i) => (
            <span key={i}><i className="system-swatch" style={{ background: color }} />{i === 0 ? `${name}/1 ${color.toUpperCase()}` : `/${i + 1}`}</span>
          ))}
        </div>
        <div className="system-spec">
          <div className="system-type" style={place(title)}><span>{title.label}</span></div>
          <div className="system-height" style={{ left: image.x < title.x ? image.x - 28 : image.x + image.w + 28, top: image.y, height: image.h }}><span>{px(image.h)}</span></div>
          <div className="system-pad" style={{ left: image.x + image.w / 2, height: padding }}><span>{padding}</span></div>
        </div>
      </div>
    </>
  )
}

/** Reveals the design system behind the home page. Every value is a real variable or a live measurement. */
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
  const breakpoint = view.width < 720 ? 'Phone' : view.width < 1140 ? 'Tablet' : view.width < 1680 ? 'Laptop' : 'Desktop'
  if (!cards.length) return null

  if (view.width < 1140) {
    return cards.map((card, index) => createPortal(
      <div aria-hidden className="system-compact" style={{ '--project': projects[card.href].colors[0] } as CSSProperties}>
        <span>{String(index + 1).padStart(2, '0')}</span>
        <span>{projects[card.href].colors[0].toUpperCase()}</span>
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
          <span className="system-note" style={{ left: intro.portrait.x + intro.portrait.w + 24, top: intro.portrait.y - 12 }}>Picture Size {px(intro.portrait.w)}</span>
        </div>, intro.host)}
      <div aria-hidden className="system-edge system-edge-left"><span>Breakpoint/{breakpoint}</span><span>{view.width} × {view.height}</span></div>
      <div aria-hidden className="system-edge system-edge-right"><span>Mode/Dark</span><span>Semantic/Background #050505</span></div>
    </>
  )
}
