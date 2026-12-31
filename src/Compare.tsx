import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

type CompareProps = {
  /** What it starts from. The drawing of a logo has two steps in it, first the grid and then the outline. */
  before: ReactNode
  /** What it ends as. */
  after: ReactNode
  /** The name of each step. With three, `before` is a drawing from LogoArtwork.tsx. With two, both sides can be anything that fills the frame. */
  steps?: [string, string] | [string, string, string]
  /** What the handle does, read out by screen readers. */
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

/** Only calls `draw` when its value changes. A drag redraws many times a second, and most lines stay as they were. */
function changing<Value>(draw: (value: Value) => void) {
  let last: Value | undefined
  return (value: Value) => {
    if (value === last) return
    last = value
    draw(value)
  }
}

/** Draws the construction of a logo by hand. The grid comes in line by line, and then the outline is traced as with a pen. */
function plotter(grid: Element, outline: Element) {
  const lines = [...grid.querySelectorAll<SVGElement>('.logo-grid :is(path, circle, ellipse)')].map(line => {
    const d = line.getAttribute('d') ?? ''
    const x = d.match(/^M(\S+) 0V1200$/)?.[1]
    const y = d.match(/^M-1920 (\S+)H3840$/)?.[1]
    return changing((part: number) => {
      if (x) line.setAttribute('d', `M${x} 0V${part < 1 ? 60 + 980 * part : 1200}`)
      if (y) line.setAttribute('d', `M-1920 ${y}H${part < 1 ? 2720 * part - 400 : 3840}`)
      line.style.opacity = String(x || y ? Math.ceil(part) : part)
    })
  })
  // One pen goes through the parts of the logo in the order they are written, each line in proportion to its length.
  // It is measured on the first stroke, as that needs the drawing to be on the page.
  let pen: ((traced: number) => void)[] | undefined
  const pick = () => {
    const paths = [...outline.querySelectorAll('[data-trace]')].flatMap(part => {
      const [lines, holes] = [part, part.previousElementSibling].map(element => [...element?.querySelectorAll<SVGGeometryElement>('path, circle') ?? []])
      // Lines with an open middle have a mask with the same lines, which goes along.
      return lines.map((line, index) => ({ length: line.getTotalLength(), shapes: part.hasAttribute('mask') ? [line, holes[index]] : [line] }))
    })
    const total = paths.reduce((sum, { length }) => sum + length, 0)
    const overlap = total * .06
    let start = 0
    return paths.map(({ length, shapes }) => {
      const from = start
      start += length
      const trace = changing((part: number) => {
        for (const shape of shapes) {
          shape.style.strokeDashoffset = String(1 - part)
          // Round ends would leave a dot where a line starts.
          shape.style.visibility = part ? '' : 'hidden'
        }
      })
      for (const shape of shapes) {
        shape.setAttribute('pathLength', '1')
        shape.style.strokeDasharray = '1 1'
      }
      return (traced: number) => trace(clamp((traced * (total + overlap) - from) / (length + overlap)))
    })
  }
  return (drawn: number, traced: number) => {
    lines.forEach((line, index) => line(clamp((drawn * (lines.length + 3) - index) / 4)))
    ;(outline as HTMLElement).style.opacity = traced ? '1' : '0'
    if (traced) (pen ??= pick()).forEach(line => line(traced))
  }
}

/** The same thing from its construction to its finished form. A logo has a ruler below it to drag through the steps, and two pictures
    have a handle on the line between them. Both move with the scroll until someone takes them. */
export default function Compare({ before, after, steps = ['grid', 'outline', 'colour'], action, label, zoom, className = '' }: CompareProps) {
  const frame = useRef<HTMLDivElement>(null)
  const drawing = steps.length === 3
  const names = steps.join()

  useEffect(() => {
    const element = frame.current!
    const find = (name: string) => element.querySelector<HTMLElement>(`.compare-${name}`)!
    const [layers, grid, finished, slider, handle] = [find('layers'), find('before'), find('after'), find('slider'), find('handle')]
    const outline = drawing ? find('outline') : undefined
    const plot = outline && plotter(grid, outline)
    const maskOf = (layer?: HTMLElement) => changing((mask: string) => { if (layer) layer.style.mask = `linear-gradient(${mask})` })
    const [maskFinished, maskGrid, maskOutline] = [finished, grid, outline].map(maskOf)
    const labels = [...element.querySelectorAll<HTMLElement>('.compare-steps span')]
    const list = names.split(',')
    const events = new AbortController()
    const { signal } = events
    let value = -1
    let taken = false
    /** Where the finished version starts and ends in the frame, in %, so every bit of the ruler shows something. */
    let [top, bottom] = [0, 100]

    const colour = () => {
      const part = value / 100 * 3
      plot?.(clamp(part), clamp(part - 1))
      const filled = clamp(part - 2)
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
      maskFinished(`${shown},#0000 0`)
      finished.style.visibility = filled ? '' : 'hidden'
      maskGrid(hidden)
      maskOutline(`${traced},#000 0`)
    }

    const draw = (next: number) => {
      value = clamp(next, 100)
      const read = Math.round(value)
      // Two pictures are cut at the line, so there the frame has to know. With a ruler only the ruler does.
      ;(drawing ? slider : element).style.setProperty('--at', String(value))
      slider.setAttribute('aria-valuenow', String(read))
      if (!drawing) return slider.setAttribute('aria-valuetext', `${read}% ${list[0]}, ${100 - read}% ${list[1]}`)
      colour()
      const step = Math.min(Math.floor(value / 100 * list.length + .001), list.length - 1)
      labels.forEach((name, index) => name.toggleAttribute('data-current', index === step))
      slider.setAttribute('aria-valuetext', `${list[step]}, ${read}`)
    }

    const measure = () => {
      if (!drawing) return
      const box = layers.getBoundingClientRect()
      if (!box.height) return
      layers.style.setProperty('--unit', String(Math.min(layers.clientWidth / 1920, layers.clientHeight / 1080) * Number(getComputedStyle(finished.firstElementChild!).scale)))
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

    // Until someone takes the handle, it moves with the scroll. The grid starts as soon as the frame comes in, so it is never empty.
    // The outline starts at the top of the logo, once that is on the screen, and the colour ends a little above the middle of the screen.
    // On an upright phone it already ends in the middle, as the screen is tall and the frame would be nearly gone.
    // The line between two pictures comes in from the right and stops in the middle.
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const scroll = () => {
      if (taken || !layers.clientHeight) return
      const box = element.getBoundingClientRect()
      const enter = innerHeight * .95
      const upright = innerWidth < 720 && innerHeight > innerWidth
      const end = (innerHeight - box.height) / 2 - (upright ? 0 : innerHeight * .15)
      const seen = innerHeight * .9 - layers.clientHeight * .35
      const traced = seen + (end - seen) * .75
      const passed = (from: number, to: number) => clamp((from - box.top) / (from - to))
      const next = !drawing ? 90 - 40 * (still ? 1 : passed(innerHeight * .75, (innerHeight - box.height) / 2)) : still ? 100 : (passed(enter, seen) + passed(seen, traced) + passed(traced, end)) / 3 * 100
      if (next !== value) draw(next)
    }

    // The handle follows the hand while it is held. A press anywhere else, on the picture too, makes it
    // glide to the point of the ruler above or below the press, and the drawing with it.
    let target = 0
    let held = false
    let offset = 0
    let frameId = 0
    let last = 0
    const glide = (now: number) => {
      const next = value + (target - value) * (1 - Math.exp((last - now) / 120))
      last = now
      const arrived = Math.abs(target - next) < .3
      draw(arrived ? target : next)
      if (arrived) held = start !== null
      frameId = arrived ? 0 : requestAnimationFrame(glide)
    }
    const stop = () => {
      cancelAnimationFrame(frameId)
      frameId = 0
    }
    const follow = (event: PointerEvent) => {
      const { left, width } = (drawing ? slider : element).getBoundingClientRect()
      taken = true
      target = clamp((event.clientX + offset - left) / width * 100, 100)
      if (held || still) return draw(target)
      if (frameId) return
      last = performance.now()
      frameId = requestAnimationFrame(glide)
    }

    let start: number | null = null
    let dragging = false
    element.addEventListener('pointerdown', event => {
      if (event.button) return
      stop()
      start = event.clientX
      held = handle.contains(event.target as Node)
      const box = handle.getBoundingClientRect()
      offset = held ? box.left + box.width / 2 - event.clientX : 0
      // A finger may be about to scroll the page, so it only counts once it goes sideways or lets go.
      dragging = event.pointerType === 'mouse'
      if (!dragging) return
      element.setPointerCapture(event.pointerId)
      follow(event)
    }, { signal })
    element.addEventListener('pointermove', event => {
      if (start === null) return
      if (!dragging && Math.abs(event.clientX - start) > 6) {
        dragging = true
        element.setPointerCapture(event.pointerId)
      }
      if (!dragging) return
      // From the first move on there is no glide, the handle is right under the hand.
      if (!held && Math.abs(event.clientX - start) > 2) {
        held = true
        stop()
      }
      follow(event)
    }, { signal })
    element.addEventListener('pointerup', event => {
      if (start !== null) follow(event)
      start = null
    }, { signal })
    element.addEventListener('pointercancel', () => { start = null }, { signal })
    slider.addEventListener('keydown', event => {
      const change = { ArrowLeft: -2, ArrowDown: -2, ArrowRight: 2, ArrowUp: 2, PageDown: -10, PageUp: 10, Home: -100, End: 100 }[event.key]
      if (!change) return
      event.preventDefault()
      taken = true
      stop()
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
      stop()
      size.disconnect()
    }
  }, [drawing, names])

  const enlarged = { '--zoom': zoom } as CSSProperties

  return (
    <div ref={frame} className={`compare ${drawing ? '' : 'compare-pictures'} ${className}`} data-name="Compare">
      <div className="compare-layers" role={label && 'img'} aria-label={label}>
        <div className="compare-before"><div style={enlarged}>{before}</div></div>
        {drawing && <div className="compare-outline"><div style={enlarged}>{before}</div></div>}
        <div className="compare-after"><div style={enlarged}>{after}</div></div>
      </div>
      <div className={`compare-slider ${drawing ? 'compare-ruler' : 'compare-divider'}`} role="slider" tabIndex={0} aria-label={action} aria-valuemin={0} aria-valuemax={100} aria-valuenow={drawing ? 100 : 50} style={{ '--steps': steps.length } as CSSProperties}>
        <span className="compare-handle" data-name="Button/Secondary">
          <svg aria-hidden width="11" height="16" stroke="currentColor" style={{ strokeWidth: 'var(--line)' }}><path d="M3 0V16M8 0V16" /></svg>
        </span>
        {drawing && <div className="compare-steps" aria-hidden>{steps.map(name => <span key={name}>{name}</span>)}</div>}
      </div>
    </div>
  )
}
