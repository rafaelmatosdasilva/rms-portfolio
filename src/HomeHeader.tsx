import ButtonArrow from './ButtonArrow'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import Highlight from './Highlight'
import { useOffscreen } from './offscreen'
import { homepagePortrait, homepagePortraitSet, homepagePortraitSizes } from '../homepage-images'

/** Colour tokens from index.css. The first variant keeps the colours changing by themselves. */
const variants = [undefined, '--eco-primary', '--osm-vital-red', '--smartspanner-primary', '--nebulae-electric-pink', '--slagen-zonen-primary'] as const


/**
 * Notes that describe the photo as if it were a component. x is where the line ends, on the photo, in % of its width.
 * angle is where the label sits around the circle, always at the same distance from it. Phones use the short value.
 */
const notes: { name: string; value: string; x: number; angle: number; left?: boolean; short?: string }[] = [
  { name: 'hair', value: 'z-index: 999', x: 60, angle: -60 },
  { name: 'glasses', value: 'required', x: 35, angle: -29, left: true },
  { name: 'shirt', value: 'dark mode', x: 71, angle: 17 },
]

/**
 * How strong each bar behind the photo is, from top to bottom. A bar is an eighth of the circle, so one of their edges is on its middle line.
 * The construction lines do the opposite, and fade out as the colour gets stronger.
 */
const tones = [.14, .32, .56, .82, 1, 1]

/* The label, arrow and sizes of Button/Primary, as used on the project cards and pages. */
function ButtonLabel({ children }: { children: string }) {
  return <span className="font-['Manrope:Bold',sans-serif] font-bold leading-[22px] text-[15px] whitespace-nowrap min-[1140px]:leading-[26px] min-[1140px]:text-[18px]">{children}</span>
}

declare global {
  interface Window {
    /** When the photo of the header started to fade in. */
    portraitShown?: number
  }
}

/** Fades the photo in once it has loaded. The static page may have started this already, so it carries on from there. */
function fadeIn(photo: HTMLImageElement | null) {
  const frame = photo?.closest('button')
  if (!photo || !frame || frame.dataset.shown !== undefined) return
  const show = () => {
    window.portraitShown ??= performance.now()
    frame.style.animationDelay = `${Math.round(window.portraitShown - performance.now())}ms`
    frame.dataset.shown = ''
  }
  if (photo.complete) show()
  else for (const event of ['load', 'error']) photo.addEventListener(event, show, { once: true })
}

/** The compact Home button (Button/Secondary with only its icon), for the profiles beside the primary button. */
function IconButton({ href, label, path }: { href: string; label: string; path: string }) {
  return (
    <a className="backdrop-blur-[12px] bg-[#242424cc] flex items-center justify-center relative rounded-button-secondary size-[48px] text-[#ffffffe0]" href={href} target="_blank" rel="noopener noreferrer" aria-label={label} data-name="Button/Secondary">
      <svg aria-hidden className="relative size-[16px] min-[1140px]:size-[18px]" fill="currentColor" viewBox="0 0 16 16" data-name="Icon">
        <path d={path} />
      </svg>
    </a>
  )
}

const linkedInIcon = 'M2.1 .3a1.8 1.8 0 1 1 0 3.6a1.8 1.8 0 0 1 0-3.6ZM.6 5.3H3.6V15.5H.6ZM6 5.3H8.9V6.7C9.5 5.65 10.65 5 12 5C14.6 5 15.7 6.65 15.7 9.4V15.5H12.7V10.1C12.7 8.5 12.2 7.7 11 7.7C9.7 7.7 9 8.6 9 10.2V15.5H6Z'
const gitHubIcon = 'M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z'

/**
 * The home page header. One colour, --header-color, runs through the background, the bars
 * behind the portrait, and the button. Pressing the portrait switches it
 * to a project colour and shows the notes. After the last colour both go back to how they were.
 */
export default function HomeHeader() {
  const header = useRef<HTMLElement>(null)
  const colorBefore = useRef('')
  const [variant, setVariant] = useState(0)
  const color = variants[variant]
  useOffscreen(header)

  useEffect(() => {
    const element = header.current
    if (!element || !colorBefore.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Blend from the colour on screen, which may be halfway through its own animation.
    const after = color ? getComputedStyle(element).getPropertyValue('--header-color') : '#f24341'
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
      <i aria-hidden className="home-header-line" />
      <i aria-hidden className="home-header-line" />
      <div className="home-header-copy">
        <h1>Designing <Highlight color="var(--brand-500)">systems</Highlight> that keep <Highlight color="var(--brand-500)">brands</Highlight> alive.</h1>
        <div className="home-header-name">
          <p>Rafael Matos da Silva</p>
          <p>Freelance Design Systems and Brand Lead</p>
        </div>
        <div className="home-header-actions">
          <IconButton href="https://www.linkedin.com/in/rafaelmatosdasilva" label="LinkedIn" path={linkedInIcon} />
          <a className="bg-[var(--header-color)] flex gap-[8px] h-[48px] items-center justify-center px-[32px] rounded-button text-[#050505] min-[1140px]:gap-[12px]" href="/book-a-session" data-name="Button/Primary">
            <ButtonLabel>Book a Meeting</ButtonLabel>
            <ButtonArrow />
          </a>
          <IconButton href="https://github.com/rafaelmatosdasilva" label="GitHub" path={gitHubIcon} />
        </div>
      </div>
      <div className="portrait">
        <button type="button" aria-label="Rafael Matos da Silva. Change the header color" onClick={press}>
        <span aria-hidden className="portrait-tones">
          {tones.map((opacity, index) => <i key={index} style={{ opacity }} />)}
        </span>
        <svg aria-hidden className="portrait-lines" viewBox="0 0 294 294">
          <path d="M45 147a102 102 0 0 1 204 0a102 102 0 0 1-204 0M70.5 147a76.5 76.5 0 0 1 153 0a76.5 76.5 0 0 1-153 0M18 147H276M75 75L147 147M219 75L147 147" />
        </svg>
        <span className="portrait-photo">
          <img ref={fadeIn} alt="" data-name="Picture" src={homepagePortrait} srcSet={homepagePortraitSet} sizes={homepagePortraitSizes} width="720" height="720" />
        </span>
        {/* The notes come after the photo, so their lines reach what they name. */}
        {notes.map(({ name, value, short, x, angle, left }) => (
          <span
            key={name}
            aria-hidden
            className="portrait-note"
            data-note={name}
            data-side={left ? 'left' : 'right'}
            style={{ left: `${x}%`, '--from': `${left ? 100 - x : x}%`, '--angle': `${angle}deg` } as CSSProperties}
          >
            <span className="portrait-note-line">
              <svg viewBox="-400 0 400 26"><path d="M0 1H-9a4 4 0 0 0-4 4V13a4 4 0 0 1-4 4H-400" /></svg>
              <svg viewBox="-400 0 400 26"><path d="M0 1H-17a4 4 0 0 0-4 4V21a4 4 0 0 1-4 4H-400" /></svg>
            </span>
            <span>
              <strong>{name}</strong>
              {short ? <><span className="portrait-note-long">{value}</span><span className="portrait-note-short">{short}</span></> : value}
            </span>
          </span>
        ))}
        </button>
      </div>
    </header>
  )
}
