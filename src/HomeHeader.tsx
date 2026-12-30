import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { homepagePortrait } from '../homepage-images'

/** Colour tokens from index.css. The first variant keeps the colours changing by themselves. */
const variants = [undefined, '--eco-1', '--osm-1', '--smartspanner-1', '--nebulae-1', '--slagen-zonen-1'] as const

/**
 * The home page header. One colour, --header-color, runs through the background, the portrait,
 * the button and the highlighted words. Pressing the portrait switches it to a project colour.
 */
export default function HomeHeader() {
  const header = useRef<HTMLElement>(null)
  const colorBefore = useRef('')
  const [variant, setVariant] = useState(0)
  const [state, setState] = useState<'default' | 'hover' | 'focus'>('default')
  const color = variants[variant]

  useEffect(() => {
    const element = header.current
    if (!element || !colorBefore.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Blend from the colour on screen, which may be halfway through its own animation.
    const after = color ? getComputedStyle(element).getPropertyValue('--header-color') : '#ff4747'
    element.animate({ '--header-color': [colorBefore.current, after] } as PropertyIndexedKeyframes, { duration: 400, easing: 'ease-out' })
    element.querySelector('[data-name="Picture"]')?.animate([{ scale: .97, offset: .3 }, { scale: 1.05, offset: .7 }], { duration: 420, easing: 'ease-out' })
  }, [color])

  const press = () => {
    colorBefore.current = getComputedStyle(header.current!).getPropertyValue('--header-color')
    setVariant(current => (current + 1) % variants.length)
  }

  // The face leans a few pixels towards the mouse.
  const look = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    const lean = (at: number, start: number, size: number) => `${(((at - start) / size - .5) * 10).toFixed(1)}px`
    event.currentTarget.style.setProperty('--look-x', lean(event.clientX, box.left, box.width))
    event.currentTarget.style.setProperty('--look-y', lean(event.clientY, box.top, box.height))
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
          <a className="home-header-book" href="/book-a-session">
            Book a Session
            <svg aria-hidden width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M1.5 10.5 10 2M3 2h7v7" /></svg>
          </a>
          <a href="https://www.linkedin.com/in/rafaelmatosdasilva" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://github.com/rafaelmatosdasilva" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
      <div className="portrait" data-active={state === 'default' ? undefined : ''}>
        <button
          type="button"
          aria-label="Change the header color"
          onClick={press}
          onPointerMove={look}
          onPointerEnter={event => event.pointerType === 'mouse' && setState('hover')}
          onPointerLeave={() => setState('default')}
          onFocus={event => event.currentTarget.matches(':focus-visible') && setState('focus')}
          onBlur={() => setState('default')}
        >
          <img alt="Rafael Matos da Silva" data-name="Picture" src={homepagePortrait} width="372" height="372" />
        </button>
        <div aria-hidden className="system-crop"><i /><i /><i /><i /></div>
        <span aria-hidden className="portrait-label">
          {color ? <><i />color={color}</> : `state=${state}`}
        </span>
      </div>
    </header>
  )
}
