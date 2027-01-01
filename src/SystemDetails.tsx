import { useEffect, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import DeviceOutline, { deviceOf, type Device } from './DeviceOutline'

/** The two main colour tokens of each project in index.css, and their values, in the order of the home page. */
const projects: Record<string, [token: string, value: string][]> = {
  '/eco-economia-online': [['--eco-primary', '#18d818'], ['--eco-secondary', '#0f150f']],
  '/osm-the-art-of-engineering': [['--osm-vital-red', '#ff4747'], ['--osm-metal-black', '#1d1616']],
  '/smartspanner': [['--smartspanner-primary', '#ffb92e'], ['--smartspanner-secondary', '#171512']],
  '/nebulae-software': [['--nebulae-electric-pink', '#f02da1'], ['--nebulae-deep-black', '#131320']],
  '/cpr-portuguese-resuscitation-council': [['--cpr-circulation-red', '#ff4747'], ['--cpr-oxygen-blue', '#00a0ff']],
  '/slagen-and-zonen': [['--slagen-zonen-primary', '#5295ff'], ['--slagen-zonen-secondary', '#131820']],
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
/** One line of text, by the edges of its drawn letters. */
type Line = { left: number; right: number; top: number; baseline: number; bottom: number }
type Text = Box & { host: HTMLElement; size: number; lines: Line[] }
type Card = { host: HTMLElement; href: string; image: Box; title: Text }

function boxOf(element: Element, host: HTMLElement): Box {
  const box = element.getBoundingClientRect()
  const origin = host.getBoundingClientRect()
  return { x: box.left - origin.left, y: box.top - origin.top, w: box.width, h: box.height }
}

/** The largest text in an element, line by line. Its lines are counted from the corner of the element that holds the text, and the box from the card. */
function mainText(root: Element, card: HTMLElement): Text {
  const size = (element: Element) => parseFloat(getComputedStyle(element).fontSize)
  const text = Array.from(root.querySelectorAll('*'))
    .filter(element => Array.from(element.childNodes).some(node => node.nodeType === Node.TEXT_NODE && node.textContent!.trim()))
    .reduce((a, b) => (size(b) > size(a) ? b : a))
  const host = text.parentElement!
  const origin = host.getBoundingClientRect()
  const node = Array.from(text.childNodes).find(child => child.textContent!.trim())!
  const range = document.createRange()
  const rows: { words: string; x: number; y: number }[] = []
  // Browsers may also break a line after a hyphen, so both sides of it count as words.
  for (const { 0: word, index } of node.textContent!.matchAll(/[^\s-]+-*|-+/g)) {
    range.setStart(node, index)
    range.setEnd(node, index + word.length)
    const box = range.getBoundingClientRect()
    const row = rows.at(-1)
    if (row && Math.abs(row.y - box.top) < box.height / 2) row.words += /\s/.test(node.textContent![index - 1]) ? ` ${word}` : word
    else rows.push({ words: word, x: box.left, y: box.top })
  }
  const style = getComputedStyle(text)
  const pen = document.createElement('canvas').getContext('2d')!
  pen.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
  pen.letterSpacing = style.letterSpacing === 'normal' ? '0px' : style.letterSpacing
  const lines = rows.map(({ words, x, y }) => {
    const ink = pen.measureText(words)
    const left = x - origin.left
    const baseline = y - origin.top + ink.fontBoundingBoxAscent
    return { left: left - ink.actualBoundingBoxLeft, right: left + ink.actualBoundingBoxRight, top: baseline - ink.actualBoundingBoxAscent, baseline, bottom: baseline + ink.actualBoundingBoxDescent }
  })
  range.selectNodeContents(node)
  const { left, width } = range.getBoundingClientRect()
  return { ...boxOf(text, card), x: left - card.getBoundingClientRect().left, w: width, host, size: size(text), lines }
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

/** The project colours as small squares next to the image. On hover each one opens to show its token name. */
function ColorSwatches({ href, style }: { href: string; style?: CSSProperties }) {
  return (
    <div className="system-swatches" data-long={projects[href].map(([token]) => token).join('').length > 50 || undefined} style={style}>
      {projects[href].map(([token, value]) => (
        <span key={token}>
          <i style={{ background: `var(${token})` }} />
          <span className="system-name"><span>{token}<span className="system-value"> {value}</span></span></span>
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

/** Cards on phones and tablets: a row with the number and the colours, below the image or at the top of the card on phones. */
function SmallCardDetails({ card }: { card: Card }) {
  const { image } = card
  return (
    <div aria-hidden className="system-small">
      <div className="system-row" style={{ left: image.x, width: image.w, top: `var(--row-top, ${image.y + image.h + 12}px)` }}>
        <span>{count(card.href)}</span>
        <ColorSwatches href={card.href} />
      </div>
    </div>
  )
}

/** A dashed box around each line of a title, with the same margin to the letters on every side. Lines share the edge between them. */
function LineBoxes({ title, token }: { title: Text; token: string }) {
  const { size, lines } = title
  const margin = 12
  const left = Math.round(Math.min(...lines.map(line => line.left))) - margin
  const rights = lines.map(line => Math.round(line.right) + margin)
  // Lines of almost the same length end together, so no step is smaller than its corners.
  for (let i = 1; i < rights.length; i++) if (Math.abs(rights[i] - rights[i - 1]) < 10) rights[i] = rights[i - 1]
  // Between two lines, the edge runs halfway from the descenders of one to the ascenders of the next.
  const edges = [
    Math.round(lines[0].top) - margin,
    ...lines.slice(1).map((line, i) => Math.round((lines[i].baseline + line.baseline - size * 0.53) / 2)),
    Math.round(lines[lines.length - 1].bottom) + margin,
  ]
  return (
    <div aria-hidden className="system-type" style={{ '--project': `var(${token})` } as CSSProperties}>
      {rights.map((right, i) => {
        const [top, bottom] = [edges[i], edges[i + 1]]
        const last = i === rights.length - 1
        // The first box draws its own top. The others start from the bottom of the one above, and only add what sticks out of it.
        const start = i === 0 ? `V${top + 4}q0-4 4-4H${right - 4}q4 0 4 4`
          : right > rights[i - 1] ? `V${top}M${rights[i - 1]} ${top}H${right - 4}q4 0 4 4`
          : `V${top}M${right} ${top}`
        const end = last ? `V${bottom - 4}q0 4-4 4H${left + 4}q-4 0-4-4`
          : rights[i + 1] < right ? `V${bottom - 4}q0 4-4 4H${left}`
          : `V${bottom}H${left}`
        const box = { left: left - 1, top: top - 1, width: right - left + 2, height: bottom - top + 2 }
        return (
          <svg key={i} style={{ ...box, '--line-index': i } as CSSProperties} viewBox={`${box.left} ${box.top} ${box.width} ${box.height}`}>
            <path d={`M${left} ${last ? bottom - 4 : bottom}${start}${end}`} />
          </svg>
        )
      })}
    </div>
  )
}

function CardDetails({ card }: { card: Card }) {
  const [[token]] = projects[card.href]
  const { image, title } = card
  // The number sits on the outer side and the colours on the side of the title, so both alternate with the image.
  const [number, colors] = image.x < title.x ? ['flex-start', 'flex-end'] : ['flex-end', 'flex-start']
  return (
    <>
      <div className="system-back">
        <i className="system-guide" style={{ left: image.x }} />
        <i className="system-guide" style={{ left: image.x + image.w }} />
        <i className="system-guide" style={{ left: title.x }} />
      </div>
      <div className="system-front">
        <div className="system-crop system-card-crop" style={{ ...place(image), '--project': `var(${token})` } as CSSProperties}><i /><i /><i /><i /></div>
        <div className="system-row" style={{ left: image.x, width: image.w, top: image.y - 34, justifyContent: number }}>
          <span>{count(card.href)}</span>
        </div>
        <ColorSwatches href={card.href} style={{ left: image.x, width: image.w, top: image.y + image.h + 18, justifyContent: colors }} />
        {createPortal(<LineBoxes title={title} token={token} />, title.host)}
      </div>
    </>
  )
}

type Page = { header?: HTMLElement; column: number; sections: HTMLElement[]; frames: { host: HTMLElement; box: Box; radius: number; device: Device }[]; quotes: { host: HTMLElement; text: Box; photo: Box }[] }

/** The parts of a project page that carry details. Only videos with their own rounded frame show a device. */
function measurePage(): Page {
  const all = (selector: string) => Array.from(document.querySelectorAll<HTMLElement>(selector)).filter(element => element.offsetParent !== null)
  const sections = all('#main-content > :not([data-name="Detail Header"], [data-name="Case Study Card"])').filter(section => getComputedStyle(section).position !== 'static')
  const frames = sections.flatMap(host => Array.from(host.querySelectorAll('video')).flatMap(video => {
    const frame = video.parentElement!
    const box = boxOf(frame, host)
    const radius = parseFloat(getComputedStyle(frame).borderRadius)
    const device = deviceOf(box.w, box.h)
    const framed = radius > 0 && box.w > 120 && box.x > 14 && box.x + box.w < host.clientWidth - 14
    return framed && !frame.closest('[data-name="Marquee"]') ? [{ host, box, radius, device }] : []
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
      {frames.map(({ host, box, radius, device }, index) => createPortal(<div aria-hidden className="system-small"><DeviceOutline device={device} width={box.w} height={box.h} radius={radius} style={place(box)} /></div>, host, String(index)))}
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
    // Sections can change height after loading, for example when a font or the partner labels settle.
    let frame = 0
    const sizes = new ResizeObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    })
    document.querySelectorAll('#main-content > *').forEach(section => sizes.observe(section))
    return () => {
      removeEventListener('resize', update)
      sizes.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [path])

  const small = view.width < 1140
  // A tablet on its side is as wide as a laptop, so a touch screen decides the name. The layout still follows the width.
  const touch = matchMedia('(pointer: coarse)').matches
  const breakpoint = view.width < 720 || touch && view.height < 500 ? 'mobile' : small || touch ? 'tablet' : view.width < 1680 ? 'laptop' : 'desktop'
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
