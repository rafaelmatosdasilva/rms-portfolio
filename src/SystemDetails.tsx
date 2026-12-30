import { useEffect, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { ProjectRuler } from './ProjectFacts'

/** The colour tokens of each project in index.css, such as --osm-1 and --osm-2, and their values, in the order of the home page. */
const projects: Record<string, { token: string; colors: string[] }> = {
  '/eco-economia-online': { token: '--eco', colors: ['#18d818', '#0f150f'] },
  '/osm-the-art-of-engineering': { token: '--osm', colors: ['#ff4747', '#1d1616'] },
  '/smartspanner': { token: '--smartspanner', colors: ['#ffb92e', '#171512'] },
  '/nebulae-software': { token: '--nebulae', colors: ['#f02da1', '#131320'] },
  '/cpr-portuguese-resuscitation-council': { token: '--cpr', colors: ['#ff4747', '#1d1616'] },
  '/slagen-and-zonen': { token: '--slagen-zonen', colors: ['#5295ff', '#131820'] },
}

/** The full name shown in the corner of each project page. */
const pageNames: Record<string, string> = {
  '/eco-economia-online': 'ECO - Economia Online',
  '/osm-the-art-of-engineering': 'OSM - The Art of Engineering',
  '/smartspanner': 'Smartspanner',
  '/nebulae-software': 'Nebulae Software',
  '/cpr-portuguese-resuscitation-council': 'Portuguese Resuscitation Council',
  '/slagen-and-zonen': 'Slägen & Zonen',
  '/wisecrop': 'Wisecrop',
  '/design-system-toolkit': 'Design System Toolkit',
}

type Box = { x: number; y: number; w: number; h: number }
type Text = Box & { label: string }
type Card = { host: HTMLElement; href: string; image: Box; title: Text }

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

function measure(): Card[] {
  const visible = (element: HTMLElement) => element.offsetParent !== null
  return Array.from(document.querySelectorAll<HTMLAnchorElement>('a[data-name="Case Study Card"]')).filter(visible).map(card => {
    const container = card.querySelector('[data-name="Container"]') ?? card
    const host = innerWidth < 1140 ? card : container.parentElement!
    return {
      host,
      href: card.getAttribute('href')!,
      image: boxOf(card.querySelector('[data-name="Image Container"]')!, host),
      title: mainText(card.querySelector('[data-name="Header"]')!, host),
    }
  })
}

const place = ({ x, y, w, h }: Box): CSSProperties => ({ left: x, top: y, width: w, height: h })
const px = (value: number) => Math.round(value)

function CropMarks({ box, middle = false }: { box: Box; middle?: boolean }) {
  return <div className="system-crop" style={place(box)}><i /><i /><i /><i />{middle && <><span /><span /><span /><span /></>}</div>
}

/** The project colours as small squares next to the image, each with its token name. */
function ColorSwatches({ href, style }: { href: string; style?: CSSProperties }) {
  const { token, colors } = projects[href]
  return (
    <div className="system-swatches" style={style}>
      {colors.map((color, i) => (
        <span key={color}>
          <i style={{ background: `var(${token}-${i + 1})` }} />
          <span>{`${token}-${i + 1}`}<span className="system-value"> {color}</span></span>
        </span>
      ))}
    </div>
  )
}

/** The place of a project on the home page, such as 02/06. */
const count = (href: string) => {
  const paths = Object.keys(projects)
  return [paths.indexOf(href) + 1, paths.length].map(number => String(number).padStart(2, '0')).join('/')
}

/** Shown on one strip first, before the others follow. */
const hasRuler = (href: string) => href === '/osm-the-art-of-engineering'

/** Cards on phones and tablets: a row with the number and the colours above the image, and the same crop marks. */
function SmallCardDetails({ card }: { card: Card }) {
  const { image } = card
  return (
    <div aria-hidden className="system-small">
      <CropMarks box={image} />
      <div className="system-row" style={{ left: image.x, width: image.w, top: image.y - 32 }}>
        <span>{count(card.href)}</span>
        {!hasRuler(card.href) && <ColorSwatches href={card.href} />}
      </div>
      {hasRuler(card.href) && <ProjectRuler project="osm" style={{ position: 'absolute', left: image.x, width: image.w, top: image.y + image.h + 14 }} />}
    </div>
  )
}

function CardDetails({ card }: { card: Card }) {
  const { token } = projects[card.href]
  const { image, title } = card
  return (
    <>
      <div className="system-back">
        <i className="system-guide" style={{ left: image.x }} />
        <i className="system-guide" style={{ left: image.x + image.w }} />
        <i className="system-guide" style={{ left: title.x }} />
      </div>
      <div className="system-front">
        <CropMarks box={image} />
        <div className="system-row" style={{ left: image.x, width: image.w, top: image.y - 34 }}>
          <span>{count(card.href)}</span>
        </div>
        {hasRuler(card.href)
          ? <ProjectRuler project="osm" style={{ position: 'absolute', left: image.x, width: image.w, top: image.y + image.h + 22 }} />
          : <ColorSwatches href={card.href} style={{ left: image.x, width: image.w, top: image.y + image.h + 18 }} />}
        <div className="system-type" style={{ ...place(title), '--project': `var(${token}-1)` } as CSSProperties} />
      </div>
    </>
  )
}

type Page = { header?: HTMLElement; column: number; sections: HTMLElement[]; frames: { host: HTMLElement; box: Box }[]; quotes: { host: HTMLElement; text: Box; photo: Box }[] }

/** The parts of a project page that carry details. Only media with its own rounded frame gets crop marks. */
function measurePage(): Page {
  const all = (selector: string) => Array.from(document.querySelectorAll<HTMLElement>(selector)).filter(element => element.offsetParent !== null)
  const sections = all('#main-content > :not([data-name="Detail Header"], [data-name="Case Study Card"])').filter(section => getComputedStyle(section).position !== 'static')
  const frames = sections.flatMap(host => Array.from(host.querySelectorAll<HTMLElement>('video')).flatMap(video => {
    const frame = video.parentElement!
    const box = boxOf(frame, host)
    const framed = parseFloat(getComputedStyle(frame).borderRadius) > 0 && box.w > 120 && box.x > 14 && box.x + box.w < host.clientWidth - 14
    return framed && !frame.closest('[data-name="Marquee"]') ? [{ host, box }] : []
  }))
  const header = all('[data-name="Detail Header"]')[0]
  const column = header?.querySelector('[data-name="List"]')?.getBoundingClientRect().width ?? 640
  const quotes = all('[data-name="Citation"]').flatMap(host => {
    const photo = host.querySelector('[data-name="Author Picture"]')
    return photo ? [{ host, text: mainText(host, host), photo: boxOf(photo, host) }] : []
  })
  // On phones the text fills the page, so the loose lines stay next to the title.
  const lines = innerWidth < 720 ? header?.querySelector<HTMLElement>('[data-name="Top"]') ?? undefined : header
  return { header: lines, column, sections, frames, quotes }
}

/** Construction lines behind a quote: above and below its text, and circles around the photo. */
function QuoteDetails({ text, photo }: { text: Box; photo: Box }) {
  return (
    <div aria-hidden className="system-quote">
      <div style={place(text)}><i /><i /></div>
      <div className="system-arcs" style={{ ...place(photo), '--size': `${photo.w}px` } as CSSProperties}><i /><i /><i /><i /></div>
    </div>
  )
}

function PageDetails({ page, path }: { page: Page; path: string }) {
  const { header, column, sections, frames, quotes } = page
  const width = { '--column-width': `${column}px` } as CSSProperties
  return (
    <>
      {header && createPortal(<><i aria-hidden className="home-header-line" /><i aria-hidden className="home-header-line" /></>, header)}
      {sections.map((section, index) => createPortal(<div aria-hidden className="system-section" style={width}><i>+</i><i>+</i></div>, section, String(index)))}
      {frames.map(({ host, box }, index) => createPortal(<div aria-hidden className="system-small system-frame"><CropMarks box={box} middle /></div>, host, String(index)))}
      {quotes.map(({ host, text, photo }, index) => createPortal(<QuoteDetails text={text} photo={photo} />, host, String(index)))}
    </>
  )
}

/** Reveals the design system behind the home page and, given its path, a project page. Every value is a real token or a live measurement. */
export default function SystemDetails({ path }: { path?: string }) {
  const [page, setPage] = useState<Page>()
  const [cards, setCards] = useState<Card[]>([])
  const [view, setView] = useState({ width: 0, height: 0 })

  useEffect(() => {
    const update = () => {
      setCards(measure())
      if (path) setPage(measurePage())
      setView({ width: innerWidth, height: innerHeight })
    }
    update()
    void document.fonts.ready.then(update)
    addEventListener('resize', update)
    return () => removeEventListener('resize', update)
  }, [path])

  const small = view.width < 1140
  const breakpoint = view.width < 720 ? 'mobile' : small ? 'tablet' : view.width < 1680 ? 'laptop' : 'desktop'
  if (!view.width) return null

  return (
    <>
      {cards.map(card => createPortal(
        small
          ? <SmallCardDetails card={card} />
          : <div aria-hidden className="system-layer"><CardDetails card={card} /></div>, card.host, card.href))}
      {page && path && <PageDetails page={page} path={path} />}
      <div aria-hidden className="system-edge system-edge-right">{breakpoint} {view.width} × {view.height}</div>
      <div aria-hidden className="system-edge system-edge-left">{path ? pageNames[path] : 'Homepage'}</div>
    </>
  )
}
