import { useEffect, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'

/** The colour tokens of each project in index.css, such as --osm-1 to --osm-3, and their values. */
const projects: Record<string, { token: string; colors: string[] }> = {
  '/eco-economia-online': { token: '--eco', colors: ['#18d818', '#0f150f', '#090c09'] },
  '/osm-the-art-of-engineering': { token: '--osm', colors: ['#ff4747', '#1d1616', '#120d0d'] },
  '/smartspanner': { token: '--smartspanner', colors: ['#ffb92e', '#171512', '#0e0d0b'] },
  '/nebulae-software': { token: '--nebulae', colors: ['#f02da1', '#131320', '#0a0b10'] },
  '/cpr-portuguese-resuscitation-council': { token: '--cpr', colors: ['#ff4747', '#1d1616', '#120d0d'] },
  '/slagen-and-zonen': { token: '--slagen-zonen', colors: ['#5295ff', '#131820', '#090c10'] },
}

type Box = { x: number; y: number; w: number; h: number }
type Text = Box & { label: string }
type Card = { host: HTMLElement; href: string; image: Box; title: Text; padding: number; frame: Box; left: number }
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
      padding: parseFloat(getComputedStyle(host).paddingRight),
      frame: boxOf(card.querySelector('[data-name="Card"]') ?? container, host),
      left: host.getBoundingClientRect().left,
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

/** The project colours as small squares next to the image, each with its token name. */
function ColorSwatches({ href, style }: { href: string; style: CSSProperties }) {
  const { token, colors } = projects[href]
  return (
    <div className="system-swatches" style={style}>
      {colors.map((color, i) => (
        <span key={color}>
          <i style={{ background: `var(${token}-${i + 1})` }} />
          <span>{i === 0 ? `${token}-1` : `-${i + 1}`}<span className="system-value"> {color}</span></span>
        </span>
      ))}
    </div>
  )
}

const count = (index: number, total: number) => `${String(index + 1).padStart(2, '0')}/${String(total).padStart(2, '0')}`

/** Cards on phones and tablets: lines through the gaps between them, their number and their colours. */
function SmallCardDetails({ card, index, total, width }: { card: Card; index: number; total: number; width: number }) {
  const { frame, image, left } = card
  return (
    <div aria-hidden className="system-small">
      {[frame.y, frame.y + frame.h].map(top => (
        <div key={top} className="system-rule" style={{ top, left: -left, width }}>
          <i style={{ left: left + frame.x }} />
          <i style={{ left: left + frame.x + frame.w }} />
        </div>
      ))}
      <span className="system-count" style={{ left: frame.x + frame.w / 2, top: frame.y - 24 }}>{count(index, total)}</span>
      <ColorSwatches href={card.href} style={{ left: image.x, width: image.w, bottom: `calc(100% - ${image.y}px)` }} />
    </div>
  )
}

function CardDetails({ card, index, total }: { card: Card; index: number; total: number }) {
  const { token, colors: [hex] } = projects[card.href]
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
          <span>{count(index, total)}</span>
        </div>
        <ColorSwatches href={card.href} style={{ left: image.x, width: image.w, top: image.y + image.h + 18 }} />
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
  const small = view.width < 1140
  const breakpoint = view.width < 720 ? 'mobile (max-width: 719px)'
    : small ? 'tablet (min-width: 720px)'
      : view.width < 1680 ? 'laptop (min-width: 1140px)' : 'desktop (min-width: 1680px)'
  if (!cards.length) return null

  return (
    <>
      {cards.map((card, index) => createPortal(
        small
          ? <SmallCardDetails card={card} index={index} total={cards.length} width={document.documentElement.clientWidth} />
          : <div aria-hidden className="system-layer"><CardDetails card={card} index={index} total={cards.length} /></div>, card.host, card.href))}
      {intro && createPortal(
        <div aria-hidden className="system-intro">
          <i className="system-line" style={{ top: intro.name.y }} />
          <i className="system-line" style={{ top: intro.name.y + intro.name.h }} />
          {view.width >= 720 && <span className="system-note" style={{ left: intro.name.x + intro.name.w + 24, top: intro.name.y + intro.name.h + 8 }}>{intro.name.label}</span>}
          <CropMarks box={intro.portrait} />
          <span className="system-note" style={{ left: intro.portrait.x + intro.portrait.w + 24, top: intro.portrait.y - 12 }}>{px(intro.portrait.w)} × {px(intro.portrait.h)}</span>
        </div>, intro.host)}
      <div aria-hidden className="system-edge system-edge-left"><span>{breakpoint}</span><span>{view.width} × {view.height}</span></div>
      <div aria-hidden className="system-edge system-edge-right"><span>font-family: Manrope</span><span>--background #050505</span></div>
    </>
  )
}
