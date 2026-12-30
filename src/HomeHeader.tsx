import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { homepagePortrait } from '../homepage-images'

/** Colour tokens from index.css. The first variant keeps the colours changing by themselves. */
const variants = [undefined, '--eco-1', '--osm-1', '--smartspanner-1', '--nebulae-1', '--slagen-zonen-1'] as const

const tones = [100, 200, 300, 400, 500, 600, 700, 800, 900]

/** Space above each column, in % of the tallest one. */
const insets = [27, 12.5, 5, 1.5, 0, 1.5, 5, 12.5, 27]

/** Bars on each side of the portrait, from the inside out: height in % of the photo, and opacity. */
const echoes = [[25, .5], [12, .36], [19, .26], [8, .18], [13, .13], [6, .1], [9, .07], [4, .05], [6, .04], [3, .03]]

/** Colours sampled from the photo, at a point given in % of its size. */
const samples = [
  { name: 'hair', color: '#5c3b39', x: 31.7, y: 28.2, left: true },
  { name: 'glasses', color: '#1d0d0a', x: 67.7, y: 37.2, left: false },
]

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
          {tones.map((tone, index) => (
            <span
              key={tone}
              style={{
                background: `var(--brand-${tone})`,
                '--top': `calc(var(--scale-height) * ${insets[index] / 100})`,
              } as CSSProperties}
            >
              {/* The hair covers the numbers in between. */}
              {tone < 300 || tone > 700 ? tone : null}
            </span>
          ))}
        </span>
        {['left', 'right'].map(side => (
          <span key={side} aria-hidden className="portrait-echo" data-side={side}>
            {echoes.map(([size, opacity], index) => (
              <i key={index} style={{ '--size': size / 100, opacity } as CSSProperties} />
            ))}
          </span>
        ))}
        <span className="portrait-photo">
          <img alt="" data-name="Picture" src={homepagePortrait} width="372" height="372" />
        </span>
        {samples.map(({ name, color, x, y, left }) => (
          <span key={name} aria-hidden className="portrait-sample" data-side={left ? 'left' : 'right'} style={{ left: `${x}%`, top: `${y}%` }}>
            <span><i style={{ background: color }} />{name}<span>{color}</span></span>
          </span>
        ))}
      </button>
    </header>
  )
}
