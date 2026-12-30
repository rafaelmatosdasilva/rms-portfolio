import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { homepagePortrait } from '../homepage-images'

/** Colour tokens from index.css. The first variant keeps the colours changing by themselves. */
const variants = [undefined, '--eco-1', '--osm-1', '--smartspanner-1', '--nebulae-1', '--slagen-zonen-1'] as const

const tones = [100, 200, 300, 400, 500, 600, 700, 800, 900]

/** Where the number of each outer tone sits inside the circle, in % of its height. The hair covers the ones in between. */
const numbers: Record<number, number> = { 100: 35, 200: 19, 800: 19, 900: 35 }

/**
 * Notes that describe the photo as if it were a component, at a point given in % of its size.
 * The lines on the right end at the same place. Colours are sampled from the photo. Phones leave out the wide ones.
 */
const notes: { name: string; value: string; x: number; y: number; left?: boolean; color?: string; wide?: boolean }[] = [
  { name: 'hair', value: 'z-index: 999', x: 36, y: 15, left: true },
  { name: 'skin', value: 'on-brand', color: '#d9b3a0', x: 61, y: 23, wide: true },
  { name: 'glasses', value: 'required', x: 67.7, y: 37.2 },
  { name: 'state', value: '"happy"', x: 59.5, y: 54 },
  { name: 'beard', value: 'v4.2 stable', x: 63, y: 67, wide: true },
  { name: 'shirt', value: 'dark mode', color: '#151515', x: 29, y: 85, left: true },
]
const rightEnd = 97

/**
 * The home page header. One colour, --header-color, runs through the background, the tonal scale
 * behind the portrait, the button and the highlighted words. Pressing the portrait switches it
 * to a project colour.
 */
export default function HomeHeader() {
  const header = useRef<HTMLElement>(null)
  const colorBefore = useRef('')
  const [variant, setVariant] = useState(0)
  const color = variants[variant]

  useEffect(() => {
    const element = header.current
    if (!element || !colorBefore.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Blend from the colour on screen, which may be halfway through its own animation.
    const after = color ? getComputedStyle(element).getPropertyValue('--header-color') : '#ff4747'
    element.animate({ '--header-color': [colorBefore.current, after] } as PropertyIndexedKeyframes, { duration: 400, easing: 'ease-out' })
  }, [color])

  const press = () => {
    colorBefore.current = getComputedStyle(header.current!).getPropertyValue('--header-color')
    setVariant(current => (current + 1) % variants.length)
  }

  return (
    <header
      ref={header}
      className="home-header"
      data-name="Card About"
      data-portrait-color={color}
      style={{ '--header-color': color && `var(${color})` } as CSSProperties}
    >
      <div className="home-header-copy">
        <h1>I design <em>brands</em> and the <em>systems</em> that keep them alive.</h1>
        <div className="home-header-name">
          <p>Rafael Matos da Silva</p>
          <p>Freelance Design Systems Architect and Brand Identity Lead</p>
        </div>
        <div className="home-header-actions">
          <a href="https://www.linkedin.com/in/rafaelmatosdasilva" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="home-header-book" href="/book-a-session">
            Book a Session
            <svg aria-hidden width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M1.5 10.5 10 2M3 2h7v7" /></svg>
          </a>
          <a href="https://github.com/rafaelmatosdasilva" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
      <button className="portrait" type="button" aria-label="Rafael Matos da Silva. Change the header color" onClick={press}>
        <span aria-hidden className="portrait-scale">
          {tones.map(tone => (
            <span
              key={tone}
              style={{
                background: `var(--brand-${tone})`,
                '--top': `calc(var(--scale-width) * ${(numbers[tone] ?? 0) / 100})`,
              } as CSSProperties}
            >
              {tone in numbers ? tone : null}
            </span>
          ))}
        </span>
        <span className="portrait-photo">
          <img alt="" data-name="Picture" src={homepagePortrait} width="372" height="372" />
        </span>
        {notes.map(({ name, value, x, y, left, color, wide }) => (
          <span
            key={name}
            aria-hidden
            className="portrait-note"
            data-side={left ? 'left' : 'right'}
            data-wide={wide}
            style={{ left: `${x}%`, top: `${y}%`, width: left ? undefined : `${rightEnd - x}%` }}
          >
            <span>
              <b>{color && <i style={{ background: color }} />}{name}{color && <small>{color}</small>}</b>
              {value}
            </span>
          </span>
        ))}
      </button>
    </header>
  )
}
