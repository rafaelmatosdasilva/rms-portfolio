import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { homepagePortrait, homepagePortraitSet, homepagePortraitSizes } from '../homepage-images'

/** Colour tokens from index.css. The first variant keeps the colours changing by themselves. */
const variants = [undefined, '--eco-1', '--osm-1', '--smartspanner-1', '--nebulae-1', '--slagen-zonen-1'] as const

const tones = [200, 300, 400, 500, 600, 700, 800]

/** How wide a bar has to be, in % of the circle, for the bars together to draw its outline. The head stands in for the first bar. */
const chord = (index: number) => Math.round(1000 * Math.sqrt(1 - ((2 * index + 3) / (tones.length + 1) - 1) ** 2)) / 10

/**
 * Notes that describe the photo as if it were a component, at a point given in % of its size.
 * edge is where the line leaves the circle or the hair, so every line reaches equally far out. Phones use the short value.
 */
const notes: { name: string; value: string; x: number; y: number; edge: number; left?: boolean; short?: string }[] = [
  { name: 'hair', value: 'z-index: 999', x: 36, y: 15, edge: 32, left: true },
  { name: 'glasses', value: 'required', x: 67.7, y: 37.2, edge: 89 },
  { name: 'smile', value: 'aria-expanded: true', short: 'expanded', x: 59.5, y: 54, edge: 93.4 },
  { name: 'shirt', value: 'dark mode', x: 29, y: 85, edge: 17.1, left: true },
]

/* The label, arrow and sizes of Button/Primary, as used on the project cards and pages. */
function ButtonLabel({ children }: { children: string }) {
  return <span className="font-['Manrope:Bold',sans-serif] font-bold leading-[22px] text-[15px] whitespace-nowrap min-[1140px]:leading-[26px] min-[1140px]:text-[18px]">{children}</span>
}

function ButtonArrow() {
  return (
    <span aria-hidden className="relative shrink-0 size-[12px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" viewBox="0 0 15.7797 15.7807">
        <path d="M15.7787 0L15.7797 13.6221H12.9167L12.9177 4.88614L2.02321 15.7807L0 13.7574L10.8965 2.86095L2.15658 2.86194L2.15757 0H15.7787Z" fill="currentColor" />
      </svg>
    </span>
  )
}

declare global {
  interface Window {
    /** When the photo of the header started to fade in. */
    portraitShown?: number
  }
}

/** Fades the photo in once it has loaded. The static page may have started this already, so it carries on from there. */
function fadeIn(photo: HTMLImageElement | null) {
  const frame = photo?.parentElement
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
    <a className="backdrop-blur-[12px] bg-[#242424cc] flex items-center justify-center relative rounded-full size-[40px] text-[#ffffffe0] min-[1140px]:size-[48px]" href={href} target="_blank" rel="noopener noreferrer" aria-label={label} data-name="Button/Secondary">
      <span aria-hidden="true" className="absolute border-(length:--line) border-[#242424cc] border-solid inset-0 pointer-events-none rounded-[inherit]" />
      <svg aria-hidden className="relative size-[16px] min-[1140px]:size-[18px]" fill="currentColor" viewBox="0 0 16 16" data-name="Icon">
        <path d={path} />
      </svg>
    </a>
  )
}

const linkedInIcon = 'M2.1 .3a1.8 1.8 0 1 1 0 3.6a1.8 1.8 0 0 1 0-3.6ZM.6 5.3H3.6V15.5H.6ZM6 5.3H8.9V6.7C9.5 5.65 10.65 5 12 5C14.6 5 15.7 6.65 15.7 9.4V15.5H12.7V10.1C12.7 8.5 12.2 7.7 11 7.7C9.7 7.7 9 8.6 9 10.2V15.5H6Z'
const gitHubIcon = 'M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z'

/** A word in the running colour, with the same crop marks as the project images. */
function Marked({ children }: { children: string }) {
  return <em>{children}<i aria-hidden /><i aria-hidden /><i aria-hidden /><i aria-hidden /></em>
}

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
      <i aria-hidden className="home-header-line" />
      <i aria-hidden className="home-header-line" />
      <div className="home-header-copy">
        <h1>Designing <Marked>systems</Marked> that keep <Marked>brands</Marked> alive.</h1>
        <div className="home-header-name">
          <p>Rafael Matos da Silva</p>
          <p>Freelance Design Systems and Brand Lead</p>
        </div>
        <div className="home-header-actions">
          <IconButton href="https://www.linkedin.com/in/rafaelmatosdasilva" label="LinkedIn" path={linkedInIcon} />
          <a className="bg-[var(--header-color)] flex gap-[8px] h-[40px] items-center justify-center px-[40px] rounded-xl text-[#050505] min-[1140px]:gap-[12px] min-[1140px]:h-[48px] min-[1140px]:rounded-xl" href="/book-a-session" data-name="Button/Primary">
            <ButtonLabel>Book a Session</ButtonLabel>
            <ButtonArrow />
          </a>
          <IconButton href="https://github.com/rafaelmatosdasilva" label="GitHub" path={gitHubIcon} />
        </div>
      </div>
      <div className="portrait">
        <button type="button" aria-label="Rafael Matos da Silva. Change the header color" onClick={press}>
        <span aria-hidden className="portrait-scale">
          {tones.map((tone, index) => (
            <span key={tone} style={{ background: `var(--brand-${tone})`, width: `${chord(index)}%` }} />
          ))}
        </span>
        <span className="portrait-photo">
          <img ref={fadeIn} alt="" data-name="Picture" src={homepagePortrait} srcSet={homepagePortraitSet} sizes={homepagePortraitSizes} width="720" height="720" />
        </span>
        </button>
        {notes.map(({ name, value, short, x, y, edge, left }) => (
          <span
            key={name}
            aria-hidden
            className="portrait-note"
            data-note={name}
            data-side={left ? 'left' : 'right'}
            style={{ left: `${x}%`, top: `${y}%`, width: `calc(${Math.abs(edge - x).toFixed(1)}% + var(--note-reach))` }}
          >
            <span>
              <strong>{name}</strong>
              {short ? <><span className="portrait-note-long">{value}</span><span className="portrait-note-short">{short}</span></> : value}
            </span>
          </span>
        ))}
      </div>
    </header>
  )
}
