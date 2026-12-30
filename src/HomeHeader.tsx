import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { homepagePortrait } from '../homepage-images'

/** Colour tokens from index.css. The first variant keeps the colours changing by themselves. */
const variants = [undefined, '--eco-1', '--osm-1', '--smartspanner-1', '--nebulae-1', '--slagen-zonen-1'] as const

const tones = [100, 200, 300, 400, 500, 600, 700, 800, 900]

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

/* The label, arrow and sizes of Button/Primary and Button/Tertiary, as used on the project cards and pages. */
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

/** Without its icon the button is also quieter, for secondary links beside a primary button. */
function LineButton({ href, icon = true, children }: { href: string; icon?: boolean; children: string }) {
  return (
    <a className={`flex min-h-[40px] items-center min-[1140px]:min-h-[48px] ${icon ? 'text-[#ffffffe0]' : 'text-[var(--text-muted)] transition-colors duration-300 hover:text-[#ffffffe0]'}`} href={href} target="_blank" rel="noopener noreferrer" data-name="Button/Tertiary">
      <span className="flex flex-col gap-[4px] mt-[7px]">
        <span className="flex gap-[8px] items-center min-[1140px]:gap-[12px]">
          <ButtonLabel>{children}</ButtonLabel>
          {icon && <ButtonArrow />}
        </span>
        <span aria-hidden className="bg-[#ffffffe0] h-[3px] opacity-0" data-name="Line" />
      </span>
    </a>
  )
}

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
          <LineButton icon={false} href="https://www.linkedin.com/in/rafaelmatosdasilva">LinkedIn</LineButton>
          <a className="bg-[var(--header-color)] flex gap-[8px] h-[40px] items-center justify-center px-[16px] rounded-[24px] text-[#050505] min-[1140px]:gap-[12px] min-[1140px]:h-[48px] min-[1140px]:rounded-[32px]" href="/book-a-session" data-name="Button/Primary">
            <ButtonLabel>Book a Session</ButtonLabel>
            <ButtonArrow />
          </a>
          <LineButton icon={false} href="https://github.com/rafaelmatosdasilva">GitHub</LineButton>
        </div>
      </div>
      <div className="portrait">
        <button type="button" aria-label="Rafael Matos da Silva. Change the header color" onClick={press}>
        <span aria-hidden className="portrait-scale">
          {tones.map(tone => (
            <span key={tone} style={{ background: `var(--brand-${tone})` }} />
          ))}
        </span>
        <span className="portrait-photo">
          <img alt="" data-name="Picture" src={homepagePortrait} width="720" height="720" />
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
