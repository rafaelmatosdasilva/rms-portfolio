import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

type CompareProps = {
  /** What it starts from. The drawing of a logo has two steps in it, first the grid and then the outline. */
  before: ReactNode
  /** What it ends as. */
  after: ReactNode
  /** The name of each step. With three, `before` is a drawing from LogoArtwork.tsx. With two, both sides can be anything that fills the frame. */
  steps?: [string, string] | [string, string, string]
  /** What the ruler does, read out by screen readers. */
  action: string
  /** One description for all steps together. Leave it out when the content has its own, such as an image with alt text. */
  label?: string
  /** How much larger to show the content, from the centre of the frame. */
  zoom?: number
  /** The size and look of the frame, for example `aspect-video w-full`. */
  className?: string
}

const clamp = (value: number, max = 1) => Math.min(Math.max(value, 0), max)

/** How many strips the finished version comes in with, and how many of them are fading in at the same time. */
const strips = 10
const soft = 3

/** Draws the construction of a logo by hand. The grid comes in line by line, and then the outline is traced as with a pen. */
function plotter(grid: Element, outline: Element) {
  const lines = [...grid.querySelectorAll<SVGElement>('.logo-grid :is(path, circle, ellipse)')].map(line => {
    const d = line.getAttribute('d') ?? ''
    const x = d.match(/^M(\S+) 0V1200$/)?.[1]
    const y = d.match(/^M-1920 (\S+)H3840$/)?.[1]
    return (part: number) => {
      if (x) line.setAttribute('d', `M${x} 0V${part < 1 ? 60 + 980 * part : 1200}`)
      if (y) line.setAttribute('d', `M-1920 ${y}H${part < 1 ? 2720 * part - 400 : 3840}`)
      line.style.opacity = String(x || y ? Math.ceil(part) : part)
    }
  })
  const shapes = [...outline.querySelectorAll<SVGElement>(':is(path, circle, ellipse, line):not(clipPath *, .logo-grid *)')].map(shape => {
    if (getComputedStyle(shape).stroke === 'none') return (part: number) => { shape.style.opacity = String(part) }
    shape.setAttribute('pathLength', '1')
    shape.style.strokeDasharray = '1 1'
    return (part: number) => { shape.style.strokeDashoffset = String(1 - part) }
  })
  return (drawn: number, traced: number) => {
    lines.forEach((line, index) => line(clamp((drawn * (lines.length + 3) - index) / 4)))
    // Round ends would leave a dot where a line starts.
    ;(outline as HTMLElement).style.opacity = traced ? '1' : '0'
    shapes.forEach(shape => shape(traced))
  }
}

/** The same thing from its construction to its finished form, with a ruler below it to drag through the steps. It moves with the scroll until someone takes it. */
export default function Compare({ before, after, steps = ['grid', 'outline', 'colour'], action, label, zoom, className = '' }: CompareProps) {
  const frame = useRef<HTMLDivElement>(null)
  const drawing = steps.length === 3
  const names = steps.join()

  useEffect(() => {
    const element = frame.current!
    const find = (name: string) => element.querySelector<HTMLElement>(`.compare-${name}`)!
    const [layers, grid, finished, ruler, output] = [find('layers'), find('before'), find('after'), find('ruler'), element.querySelector('output')!]
    const outline = drawing ? find('outline') : undefined
    const plot = outline && plotter(grid, outline)
    const labels = [...element.querySelectorAll<HTMLElement>('.compare-steps span')]
    const list = names.split(',')
    const events = new AbortController()
    const { signal } = events
    let value = -1
    let taken = false
    /** Where the finished version starts and ends in the frame, in %, so every bit of the ruler shows something. */
    let [top, bottom] = [0, 100]

    const draw = (next: number) => {
      value = clamp(next, 100)
      const part = value / 100 * (drawing ? 3 : 1)
      plot?.(clamp(part), clamp(part - 1))
      const filled = clamp(drawing ? part - 2 : part)
      let shown = `#0000 0 ${top}%`
      let hidden = `#000 0 ${top}%`
      let traced = hidden
      for (let strip = 0; strip < strips; strip++) {
        const strength = clamp((filled * (strips + soft - 1) - (strips - 1 - strip)) / soft)
        const place = `${top + (bottom - top) * strip / strips}% ${top + (bottom - top) * (strip + 1) / strips}%`
        shown += `,rgb(0 0 0/${strength.toFixed(2)}) ${place}`
        hidden += `,rgb(0 0 0/${(1 - strength).toFixed(2)}) ${place}`
        // The outline goes once the colour covers it, or it would show as a light edge around it.
        traced += `,${strength < 1 ? '#000' : '#0000'} ${place}`
      }
      // Above and below the logo there is only the grid. Below, it goes with the first strip, and above with the last.
      hidden = hidden.replace('#000', `rgb(0 0 0/${clamp((1 - filled) * strips / 2).toFixed(2)})`) + `,rgb(0 0 0/${clamp(1 - filled * strips / 2).toFixed(2)}) 0`
      finished.style.mask = `linear-gradient(${shown},#0000 0)`
      finished.style.visibility = filled ? '' : 'hidden'
      if (outline) {
        grid.style.mask = `linear-gradient(${hidden})`
        outline.style.mask = `linear-gradient(${traced},#000 0)`
      }
      const step = Math.min(Math.floor(value / 100 * list.length + .001), list.length - 1)
      labels.forEach((name, index) => name.toggleAttribute('data-current', index === step))
      output.value = String(Math.round(value))
      output.toggleAttribute('data-start', value === 0)
      output.toggleAttribute('data-end', value === 100)
      ruler.style.setProperty('--at', String(value))
      ruler.setAttribute('aria-valuenow', output.value)
      ruler.setAttribute('aria-valuetext', `${list[step]}, ${output.value}`)
    }

    const measure = () => {
      if (!drawing) return
      const box = layers.getBoundingClientRect()
      if (!box.height) return
      const shapes = [...finished.querySelectorAll(':is(path, circle, ellipse, line):not(clipPath *, mask *)')].map(shape => {
        const { top, bottom } = shape.getBoundingClientRect()
        // The box leaves out the thickness of the line.
        const { stroke, strokeWidth } = getComputedStyle(shape)
        const line = stroke === 'none' ? 0 : parseFloat(strokeWidth) / 2 * ((shape as SVGGraphicsElement).getScreenCTM()?.d ?? 1)
        return { top: top - line, bottom: bottom + line }
      })
      top = clamp((Math.min(...shapes.map(shape => shape.top)) - box.top) / box.height * 100 - 2, 100)
      bottom = clamp((Math.max(...shapes.map(shape => shape.bottom)) - box.top) / box.height * 100 + 2, 100)
      if (value >= 0) draw(value)
    }

    // Until someone takes the ruler, it moves with the scroll. The grid starts as soon as the frame comes in, so it is never empty.
    // The outline waits until the middle of the logo is on the screen, and the colour ends a little above the middle of the screen.
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const scroll = () => {
      if (taken) return
      const box = element.getBoundingClientRect()
      const enter = innerHeight * .95
      const end = (innerHeight - box.height) / 2 - innerHeight * .15
      const seen = innerHeight * .8 - layers.clientHeight / 2
      const traced = seen + (end - seen) * .7
      const passed = (from: number, to: number) => clamp((from - box.top) / (from - to))
      const next = still ? 100 : drawing ? (passed(enter, seen) + passed(seen, traced) + passed(traced, end)) / 3 * 100 : passed(seen, end) * 100
      if (next !== value) draw(next)
    }

    const take = () => {
      taken = true
      element.dataset.taken = ''
    }
    const follow = (event: PointerEvent) => {
      const { left, width } = ruler.getBoundingClientRect()
      take()
      draw((event.clientX - left) / width * 100)
    }

    let start: number | null = null
    let dragging = false
    ruler.addEventListener('pointerdown', event => {
      if (event.button) return
      start = event.clientX
      // A finger may be about to scroll the page, so it only counts once it goes sideways or lets go.
      dragging = event.pointerType === 'mouse'
      if (!dragging) return
      ruler.setPointerCapture(event.pointerId)
      follow(event)
    }, { signal })
    ruler.addEventListener('pointermove', event => {
      if (start === null) return
      if (!dragging && Math.abs(event.clientX - start) > 6) {
        dragging = true
        ruler.setPointerCapture(event.pointerId)
      }
      if (dragging) follow(event)
    }, { signal })
    ruler.addEventListener('pointerup', event => {
      if (start !== null) follow(event)
      start = null
    }, { signal })
    ruler.addEventListener('pointercancel', () => { start = null }, { signal })
    ruler.addEventListener('keydown', event => {
      const change = { ArrowLeft: -2, ArrowDown: -2, ArrowRight: 2, ArrowUp: 2, PageDown: -10, PageUp: 10, Home: -100, End: 100 }[event.key]
      if (!change) return
      event.preventDefault()
      take()
      draw(value + change)
    }, { signal })
    addEventListener('scroll', scroll, { signal, passive: true })

    const size = new ResizeObserver(() => {
      measure()
      scroll()
    })
    size.observe(layers)
    element.dataset.ready = ''
    return () => {
      events.abort()
      size.disconnect()
    }
  }, [drawing, names])

  const enlarged = { '--zoom': zoom } as CSSProperties

  return (
    <div ref={frame} className={`compare ${className}`} data-name="Compare">
      <div className="compare-layers" role={label && 'img'} aria-label={label}>
        <div className="compare-before"><div style={enlarged}>{before}</div></div>
        {drawing && <div className="compare-outline"><div style={enlarged}>{before}</div></div>}
        <div className="compare-after"><div style={enlarged}>{after}</div></div>
      </div>
      <div className="compare-ruler" role="slider" tabIndex={0} aria-label={action} aria-valuemin={0} aria-valuemax={100} aria-valuenow={100} style={{ '--steps': steps.length } as CSSProperties}>
        <div className="compare-marker"><output>100</output></div>
        <div className="compare-steps" aria-hidden>{steps.map(name => <span key={name}>{name}</span>)}</div>
      </div>
    </div>
  )
}
