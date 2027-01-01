import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { atoms, type Brand } from './atoms'

/** What the components say, in words of the project. The list goes with the first three icons of the brand. */
export type ReelWords = { title: string; value: string; action: string; option: string; count: number; list: [string, string, string]; /** The chart of the business, around or below the value. */ chart: ReactNode }

const reels = ['colour', 'typeface', 'corner', 'icons']
const turns = 4

/** The variables and drawings that one foundation sets on a component. */
function dress(tile: HTMLElement, foundation: number, brand: 'plain' | Brand) {
  const { colors, type, corner, icons, stroke, cap } = atoms[brand]
  const set = (name: string, value: string | number) => tile.style.setProperty(name, String(value))
  if (foundation === 0) ['--main', '--behind', '--front', '--on', '--light-behind', '--light-main', '--light-on'].forEach((name, index) => set(name, colors[index]))
  if (foundation === 1) ['--family', '--text', '--display'].forEach((name, index) => set(name, type[index]))
  if (foundation === 2) {
    set('--corner', corner)
    set('--ends', corner > 50 ? 'round' : 'butt')
  }
  if (foundation === 3) {
    set('--stroke', stroke)
    set('--cap', cap)
    tile.querySelectorAll<SVGElement>('[data-icon]').forEach(icon => icon.firstElementChild!.setAttribute('d', icons[Number(icon.dataset.icon)]))
  }
}

/** One stop of a reel. */
function stop(foundation: number, brand: 'plain' | Brand) {
  const { colors, type, corner, icons, stroke, cap } = atoms[brand]
  const radius = Math.min(36, corner)
  if (foundation === 0) return `<span style="background:${colors[0]}"></span>`
  if (foundation === 1) return `<span><b style="font-family:${type[0].replaceAll('"', "'")};font-weight:${type[2]}">Aa</b></span>`
  if (foundation === 2) return `<span><svg viewBox="0 0 48 48" stroke-width="3"><path d="M5 46V${5 + radius}${radius ? `A${radius} ${radius} 0 0 1 ${5 + radius} 5` : ''}H46"/></svg></span>`
  return `<span><svg viewBox="0 0 48 48" stroke-width="${stroke}" stroke-linecap="${cap}"><path d="${icons[0]}"/></svg></span>`
}

/** The foundations on four reels, next to the components they make. The reels start plain and stop on the brand one by one, and every stop
    runs through the components. After that, every reel can be turned on to the foundations of the other brands. */
export default function AtomReels({ brand, project, words }: { brand: Brand; project: string; words: ReelWords }) {
  const container = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = container.current!
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const ring = ['plain', ...(Object.keys(atoms) as ('plain' | Brand)[]).filter(name => name !== 'plain' && name !== brand), brand] as ('plain' | Brand)[]
    const count = ring.length
    const buttons = [...element.querySelectorAll<HTMLButtonElement>('.reel')]
    const tiles = [...element.querySelectorAll<HTMLElement>('.reel-tile')]
    const positions = buttons.map(() => count)
    const timers = new Set<number>()
    let built = false
    let played = false

    const later = (action: () => void, delay: number) => {
      const timer = window.setTimeout(() => { timers.delete(timer); action() }, delay)
      timers.add(timer)
    }
    const turn = (reel: number, to: number, duration: number) => {
      const strip = buttons[reel].firstElementChild as HTMLElement
      positions[reel] = to
      strip.style.transition = duration ? `transform ${duration}ms cubic-bezier(.5, 0, .1, 1)` : 'none'
      strip.style.transform = `translateY(${-(to + .5) / strip.children.length * 100}%)`
      ;[...strip.children].forEach((cell, index) => cell.toggleAttribute('data-on', index === to))
    }
    const wave = (foundation: number, name: 'plain' | Brand) => {
      const frame = element.getBoundingClientRect()
      for (const tile of tiles) {
        const { left, top } = tile.getBoundingClientRect()
        later(() => dress(tile, foundation, name), ((left - frame.left) / frame.width * .7 + (top - frame.top) / frame.height * .5) * 620)
      }
    }
    const show = (name: 'plain' | Brand) => {
      timers.forEach(clearTimeout)
      timers.clear()
      buttons.forEach((_, reel) => {
        turn(reel, name === 'plain' ? count : 2 * count - 1, 0)
        tiles.forEach(tile => dress(tile, reel, name))
      })
    }
    const play = () => {
      played = true
      buttons.forEach((_, reel) => later(() => {
        turn(reel, 2 * count - 1, 1100)
        later(() => wave(reel, brand), 760)
      }, 500 + reel * 1150))
    }
    const press = buttons.map((button, reel) => () => {
      if (!built) return
      if (!played) play()
      const strip = button.firstElementChild as HTMLElement
      if (positions[reel] >= 2 * count + 2) {
        turn(reel, positions[reel] - count, 0)
        strip.getBoundingClientRect()
      }
      // The plain stop is only for the beginning.
      const next = positions[reel] + (ring[(positions[reel] + 1) % count] === 'plain' ? 2 : 1)
      turn(reel, next, 520)
      later(() => wave(reel, ring[next % count]), 240)
    })
    buttons.forEach((button, reel) => button.addEventListener('click', press[reel]))

    // The stops use the typefaces of every project, so they are only there from just before the section is on screen.
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      near.disconnect()
      built = true
      buttons.forEach((button, reel) => { button.firstElementChild!.innerHTML = Array.from({ length: count * turns }, (_, index) => stop(reel, ring[index % count])).join('') })
      show(still ? brand : 'plain')
      if (!still) inside.observe(element)
    }, { rootMargin: '100% 0px' })
    const inside = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio > .4 && !played) play()
      else if (!entry.isIntersecting && played) {
        played = false
        show('plain')
      }
    }, { threshold: [0, .4] })
    near.observe(element)
    return () => {
      near.disconnect()
      inside.disconnect()
      timers.forEach(clearTimeout)
      buttons.forEach((button, reel) => button.removeEventListener('click', press[reel]))
    }
  }, [brand])

  const { colors, type, corner, icons, stroke, cap } = atoms[brand]
  const style = {
    '--main': colors[0], '--behind': colors[1], '--front': colors[2], '--on': colors[3], '--light-behind': colors[4], '--light-main': colors[5], '--light-on': colors[6],
    '--family': type[0], '--text': type[1], '--display': type[2], '--corner': corner, '--ends': corner > 50 ? 'round' : 'butt', '--stroke': stroke, '--cap': cap,
  } as CSSProperties
  const icon = (index: number) => <svg viewBox="0 0 48 48" data-icon={index}><path d={icons[index]} /></svg>
  const tile = (look: string, content: ReactNode) => <div className="reel-tile" data-look={look} style={style}>{content}</div>

  return (
    <div className="reels" ref={container}>
      <div className="reels-strip">{reels.map(name => <button key={name} type="button" className="reel" aria-label={`Try the ${name} of another project`}><span /></button>)}</div>
      <div className="reels-sheet" role="img" aria-label={`Components of ${project}, all made from the same colour, typeface, corner and icons`}>
        {tile('card large', <><p>{icon(0)}{words.title}</p><div>{words.chart}<b>{words.value}</b></div><span className="reel-button">{words.action}</span></>)}
        {tile('main icon', icon(0))}
        {tile('dark', <span className="reel-button">{words.action}</span>)}
        {tile('light', <span className="reel-box reel-select">{words.option}<i><svg viewBox="0 0 16 10"><path d="M2 2L8 8L14 2" /></svg></i></span>)}
        {tile('card', <span className="reel-box reel-tabs"><i>{icon(1)}</i><i>{icon(0)}</i><i>{icon(2)}</i></span>)}
        {tile('dark', <span className="reel-box reel-stepper"><i>−</i>{words.count}<i>+</i></span>)}
        {tile('light', <span className="reel-list">{words.list.map((item, index) => <span key={item}>{icon(index)}{item}</span>)}</span>)}
        {tile('card', <span className="reel-box reel-switch"><i /></span>)}
        {tile('main', <span className="reel-range"><i /></span>)}
      </div>
    </div>
  )
}

/** Half a dial around a reading. */
export const Dial = () => (
  <svg className="reel-dial" viewBox="-111 -111 222 122"><path d="M-100 0A100 100 0 0 1 100 0" /><path pathLength="100" strokeDasharray="70 200" d="M-100 0A100 100 0 0 1 100 0" /></svg>
)
