import { useEffect, useState, type ComponentType } from 'react'
import { flushSync } from 'react-dom'
import { headerPalette, type Palette } from './session-color'
import { portfolioPageFor, type portfolioPages } from '../portfolio-seo'

type Path = keyof typeof portfolioPages
type View = { path: Path | null; Page: ComponentType | null }
type Pages = Record<Path, () => Promise<{ default: ComponentType }>>
type Entry = { page?: Path; from?: Path | null; scrollY?: number; /** The project in the header of the home page, for the booking page. */ palette?: Palette } | null

const heroSelector = '[data-name="Hero Image"]'
const gradientSelector = ':scope > [data-name="gradient"]'
const flight = { duration: 650, easing: 'cubic-bezier(.5, 0, .1, 1)', fill: 'both' } as const
/** The gradient melts the lower edge from the first moment, and has settled when the grid lands. */
const melt = { ...flight, easing: 'cubic-bezier(.25, .1, .4, 1)' } as const
/** The light changes more slowly than the grid travels, and carries on after it has landed. */
const fade = { duration: 1050, easing: 'cubic-bezier(.35, 0, .45, 1)', fill: 'backwards' } as const
const steps = 40

function firstOnScreen(selector: string) {
  return Array.from(document.querySelectorAll<HTMLElement>(selector)).find(element => {
    const { top, bottom, width } = element.getBoundingClientRect()
    return width > 0 && bottom > 0 && top < innerHeight
  })
}

const headerHero = () => firstOnScreen(`[data-name="Background Image"] ${heroSelector}`)
const cardHero = (path: Path) => firstOnScreen(`a[data-name="Case Study Card"][href="${path}"] ${heroSelector}`)

/** Where a project grid is on screen: its visible frame, and the full grid behind it. */
function measure(hero: HTMLElement) {
  const container = hero.closest<HTMLElement>('[data-name="Image Container"]')
  const frame = (container ?? hero).getBoundingClientRect()
  const tiles = Array.from(hero.querySelectorAll<HTMLElement>('[data-grid-slide]'))
  const grid = tiles[0].parentElement!
  const { left, top, width } = grid.getBoundingClientRect()
  const scale = width / grid.offsetWidth
  let radius = 0
  for (let node = container; node && !radius && node.id !== 'site-content'; node = node.parentElement) {
    radius = parseFloat(getComputedStyle(node).borderTopLeftRadius) || 0
  }
  return {
    frame: { x: frame.left + scrollX, y: frame.top + scrollY, width: frame.width, height: frame.height },
    grid: { x: left + scrollX, y: top + scrollY, width },
    // How far each half of the columns has slid, in parts of the grid width.
    slides: tiles.map(tile => {
      const { translate, transform } = getComputedStyle(tile)
      return ((parseFloat(translate.split(' ')[1]) || 0) + new DOMMatrix(transform).f) * scale / width
    }),
    radius,
    opacity: Number(getComputedStyle(hero).opacity),
  }
}

const between = (from: number, to: number, progress: number) => from + (to - from) * progress

/**
 * Copies a project grid, so that it can travel from the old page to the new one.
 * It only moves with transforms, which stay smooth while the page is busy.
 */
function liftGrid(hero: HTMLElement) {
  const start = measure(hero)
  const grid = hero.querySelector<HTMLElement>('[data-grid-slide]')!.parentElement!
  const layer = document.createElement('div')
  const copy = grid.cloneNode(true) as HTMLElement
  const tiles = Array.from(copy.querySelectorAll<HTMLElement>('[data-grid-slide]'))
  layer.setAttribute('aria-hidden', 'true')
  Object.assign(layer.style, {
    position: 'absolute', left: '0', top: '0', zIndex: '40', overflow: 'hidden', pointerEvents: 'none',
    transformOrigin: '0 0', willChange: 'transform, opacity', background: grid.parentElement!.style.background,
  })
  copy.className = ''
  copy.style.cssText = 'position:absolute;left:0;top:0;aspect-ratio:16/9;transform-origin:0 0;will-change:transform'
  copy.querySelectorAll('img').forEach(image => { image.loading = 'eager' })
  layer.append(copy)
  const startGradient = hero.querySelector(gradientSelector)
  if (startGradient) layer.append(startGradient.cloneNode(true))

  /** Lays the copy out at the size of `base`, then returns its transforms at any other place. */
  const layOut = (base: typeof start) => {
    Object.assign(layer.style, { width: `${base.frame.width}px`, height: `${base.frame.height}px` })
    copy.style.width = `${base.grid.width}px`
    return ({ frame, grid }: Pick<typeof start, 'frame' | 'grid'>) => {
      const x = frame.width / base.frame.width
      const y = frame.height / base.frame.height
      const size = grid.width / base.grid.width
      return [
        `translate(${frame.x}px, ${frame.y}px) scale(${x}, ${y})`,
        `translate(${(grid.x - frame.x) / x}px, ${(grid.y - frame.y) / y}px) scale(${size / x}, ${size / y})`,
      ]
    }
  }
  const corners = ({ frame, radius }: typeof start, base: typeof start) =>
    `${radius * base.frame.width / frame.width}px / ${radius * base.frame.height / frame.height}px`
  const slide = (index: number, { slides }: typeof start, base: typeof start) =>
    `translateY(${(slides[index] ?? 0) * base.grid.width}px)`

  // Rest exactly over the original while the old page fades and the new one loads.
  const [layerRest, copyRest] = layOut(start)(start)
  layer.style.transform = layerRest
  copy.style.transform = copyRest
  layer.style.opacity = String(start.opacity)
  layer.style.borderRadius = corners(start, start)
  tiles.forEach((tile, index) => { tile.style.transform = slide(index, start, start) })
  document.body.append(layer)
  // Two half transparent grids on top of each other would look brighter.
  hero.style.visibility = 'hidden'

  return {
    /** Keeps the copy in place on screen when the new page starts at another scroll position. */
    hold(offset: number) {
      start.frame.y += offset
      start.grid.y += offset
      layer.style.transform = layOut(start)(start)[0]
    },
    async land(target: HTMLElement | undefined) {
      if (!target) {
        hero.style.visibility = ''
        await layer.animate({ opacity: 0 }, { duration: 200, fill: 'both' }).finished.catch(() => {})
        layer.remove()
        return
      }
      target.dataset.landing = ''
      const end = measure(target)
      const base = end.grid.width > start.grid.width ? end : start
      const place = layOut(base)
      const path = Array.from({ length: steps + 1 }, (_, step) => {
        const progress = step / steps
        return place({
          frame: {
            x: between(start.frame.x, end.frame.x, progress),
            y: between(start.frame.y, end.frame.y, progress),
            width: between(start.frame.width, end.frame.width, progress),
            height: between(start.frame.height, end.frame.height, progress),
          },
          grid: {
            x: between(start.grid.x, end.grid.x, progress),
            y: between(start.grid.y, end.grid.y, progress),
            width: between(start.grid.width, end.grid.width, progress),
          },
        })
      })
      const endGradient = target.querySelector(gradientSelector)
      const copiedGradient = layer.querySelector(gradientSelector)
      copiedGradient?.animate({ opacity: [1, 0] }, flight)
      if (endGradient) {
        const gradient = endGradient.cloneNode(true) as HTMLElement
        layer.append(gradient)
        gradient.animate({ opacity: [0, 1] }, melt)
      }
      tiles.forEach((tile, index) => {
        tile.animate({ transform: [slide(index, start, base), slide(index, end, base)] }, flight)
      })
      copy.animate({ transform: path.map(([, transform]) => transform) }, flight)
      layer.animate({ borderRadius: [corners(start, base), corners(end, base)] }, flight)
      // The copy and the original dim in step, so that nothing changes when one replaces the other.
      for (const element of [layer, target]) element.animate({ opacity: [start.opacity, end.opacity] }, fade)
      const landing = layer.animate({ transform: path.map(([transform]) => transform) }, flight)

      target.style.visibility = 'hidden'
      // The travelling copy already shows the images, so they must not fade in again below it.
      target.querySelectorAll('img').forEach(image => { image.style.animation = 'none' })
      try {
        const images = Array.from(target.querySelectorAll('img'), image => image.decode().catch(() => {}))
        await landing.finished
        await Promise.race([Promise.all(images), new Promise(resolve => setTimeout(resolve, 1000))])
      } finally {
        target.style.visibility = ''
        delete target.dataset.landing
        layer.remove()
      }
    },
  }
}

const nextFrame = () => new Promise(resolve => requestAnimationFrame(resolve))

/** Blends in the page colour, then everything around the grid once it has nearly settled. */
function revealAround(target: HTMLElement) {
  const timing = { duration: 400, delay: flight.duration - 80, easing: 'ease-out', fill: 'backwards' } as const
  const backdrop = getComputedStyle(document.body).backgroundColor
  for (let node = target; node.id !== 'site-content' && node.parentElement; node = node.parentElement) {
    const { backgroundColor } = getComputedStyle(node.parentElement)
    if (!backgroundColor.endsWith(', 0)')) {
      node.parentElement.animate({ backgroundColor: [backdrop, backgroundColor] }, fade)
    }
    for (const other of node.parentElement.children) {
      if (other !== node) other.animate([{ opacity: 0 }, {}], timing)
    }
  }
}

/**
 * Opens portfolio pages without a full reload. A project grid that is on screen in
 * both pages grows from the card into the project header, or shrinks back.
 */
export function usePageTransitions(pages: Pages, initialView: () => View) {
  const [view, setView] = useState(initialView)

  useEffect(() => {
    let current = view.path
    let latest = 0

    const show = async (path: Path, scroll: number, source: HTMLElement | undefined, commit?: () => void) => {
      const visit = ++latest
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches
      const content = document.getElementById('site-content')!
      const lifted = !still && source?.querySelector('[data-grid-slide]') ? liftGrid(source) : undefined
      const leaving = still ? undefined : content.animate({ opacity: [1, 0] }, { duration: 160, easing: 'ease-out', fill: 'forwards' })
      let Page: ComponentType
      try {
        [{ default: Page }] = await Promise.all([pages[path](), leaving?.finished])
      } catch {
        location.assign(path)
        return
      }
      if (visit !== latest) {
        leaving?.cancel()
        void lifted?.land(undefined)
        return
      }

      const previous = current
      const from = scrollY
      commit?.()
      current = path
      flushSync(() => setView({ path, Page }))
      scrollTo(0, scroll)
      lifted?.hold(scrollY - from)
      content.focus({ preventScroll: true })

      const target = lifted && ((previous && cardHero(previous)) || headerHero())
      if (!target?.querySelector('[data-grid-slide]')) {
        leaving?.cancel()
        if (!still) content.animate({ opacity: [0, 1] }, { duration: 300, easing: 'ease-out' })
        void lifted?.land(undefined)
        return
      }
      // Let the browser lay out and paint the new page before anything moves.
      await nextFrame()
      await nextFrame()
      if (visit === latest) {
        leaving?.cancel()
        revealAround(target)
      }
      void lifted?.land(target)
    }

    const linkedPage = (event: Event) => {
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null
      if (!link || link.hash || (link.target && link.target !== '_self') || link.hasAttribute('download')) return null
      const url = new URL(link.href)
      const path = url.origin === new URL(document.baseURI).origin && !url.search ? portfolioPageFor(url.pathname) : null
      return path && path !== current ? { link, path } : null
    }

    const open = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const linked = linkedPage(event)
      if (!linked) return
      event.preventDefault()
      const { link, path } = linked
      const entry = history.state as Entry
      // Return to the same place in the list the project was opened from.
      if (path === '/' && entry?.from === '/') return history.back()

      const source = link.querySelector<HTMLElement>(heroSelector) ?? undefined
      const palette = path === '/book-a-session' ? headerPalette() : undefined
      void show(path, 0, source, () => {
        history.scrollRestoration = 'manual'
        history.replaceState({ ...entry, page: current, scrollY }, '')
        // Copies of the site at another address keep that address.
        history.pushState({ page: path, from: current, palette }, '', portfolioPageFor(location.pathname) ? path : undefined)
      })
    }

    const goBack = ({ state }: PopStateEvent) => {
      const entry = state as Entry
      const path = entry?.page ?? portfolioPageFor(location.pathname)
      if (path && path !== current) void show(path, entry?.scrollY ?? 0, headerHero())
    }

    const preload = (event: Event) => {
      const linked = linkedPage(event)
      if (linked) void pages[linked.path]().catch(() => { /* The click will try again. */ })
    }
    // Let the browser restore the position after a reload.
    const leave = () => { history.scrollRestoration = 'auto' }

    document.addEventListener('click', open)
    document.addEventListener('pointerover', preload)
    window.addEventListener('popstate', goBack)
    window.addEventListener('pagehide', leave)
    return () => {
      document.removeEventListener('click', open)
      document.removeEventListener('pointerover', preload)
      window.removeEventListener('popstate', goBack)
      window.removeEventListener('pagehide', leave)
    }
  // The listeners keep their own copy of the current page.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return view
}
