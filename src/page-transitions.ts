import { useEffect, useState, type ComponentType } from 'react'
import { flushSync } from 'react-dom'
import { portfolioPageFor, type portfolioPages } from '../portfolio-seo'

type Path = keyof typeof portfolioPages
type View = { path: Path | null; Page: ComponentType | null }
type Pages = Record<Path, () => Promise<{ default: ComponentType }>>
type Entry = { page?: Path; from?: Path | null; scrollY?: number } | null

const heroSelector = '[data-name="Hero Image"]'
const gradientSelector = ':scope > [data-name="gradient"]'
const flight = { duration: 700, easing: 'cubic-bezier(.3, 0, .1, 1)', fill: 'both' } as const

function firstOnScreen(selector: string) {
  return Array.from(document.querySelectorAll<HTMLElement>(selector)).find(element => {
    const { top, bottom, width } = element.getBoundingClientRect()
    return width > 0 && bottom > 0 && top < innerHeight
  })
}

const headerHero = () => firstOnScreen(`[data-name="Background Image"] ${heroSelector}`)
const cardHero = (path: Path) => firstOnScreen(`a[data-name="Case Study Card"][href="${path}"] ${heroSelector}`)

function cornerRadius(element: HTMLElement) {
  for (let node: HTMLElement | null = element; node && node.id !== 'site-content'; node = node.parentElement) {
    const radius = getComputedStyle(node).borderTopLeftRadius
    if (radius !== '0px') return radius
  }
  return '0px'
}

function measure(hero: HTMLElement) {
  const { left, top, width, height } = hero.getBoundingClientRect()
  const tiles = Array.from(hero.querySelectorAll<HTMLElement>('[data-grid-tile]'), tile => {
    const { translate, transform } = getComputedStyle(tile)
    return { translate, transform }
  })
  return { left, top, width, height, tiles, opacity: getComputedStyle(hero).opacity, radius: cornerRadius(hero) }
}

/** Copies a project grid, so that it can travel from the old page to the new one. */
function liftGrid(hero: HTMLElement) {
  const start = measure(hero)
  const layer = document.createElement('div')
  layer.setAttribute('aria-hidden', 'true')
  Object.assign(layer.style, { position: 'absolute', overflow: 'clip', zIndex: '40', pointerEvents: 'none' })
  const copy = hero.cloneNode(true) as HTMLElement
  Object.assign(copy.style, { position: 'absolute', inset: '0', width: 'auto', height: 'auto', opacity: '1' })
  copy.querySelectorAll('img').forEach(image => { image.loading = 'eager' })
  layer.append(copy)

  return (target: HTMLElement | undefined) => {
    const end = target ? measure(target) : { ...start, opacity: '0' }
    const frame = ({ left, top, width, height, opacity, radius }: typeof end) => ({
      left: `${left + scrollX}px`, top: `${top + scrollY}px`, width: `${width}px`, height: `${height}px`, borderRadius: radius, opacity,
    })
    document.body.append(layer)
    if (target) target.style.visibility = 'hidden'
    copy.querySelectorAll<HTMLElement>('[data-grid-tile]').forEach((tile, index) => {
      if (start.tiles[index] && end.tiles[index]) tile.animate([start.tiles[index], end.tiles[index]], flight)
    })
    const finish = () => {
      if (target) target.style.visibility = ''
      layer.remove()
    }
    // Only some grids fade into the page, so blend that in or out on the way.
    const before = copy.querySelector(gradientSelector)
    const after = target?.querySelector(gradientSelector)
    if (before && target && !after) before.animate({ opacity: [1, 0] }, flight)
    if (!before && after) {
      const gradient = after.cloneNode(true) as HTMLElement
      copy.append(gradient)
      gradient.animate({ opacity: [0, 1] }, flight)
    }
    layer.animate([frame(start), frame(end)], flight).finished.then(finish, finish)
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
      let Page: ComponentType
      try {
        Page = (await pages[path]()).default
      } catch {
        location.assign(path)
        return
      }
      if (visit !== latest) return

      const previous = current
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches
      const land = !still && source?.isConnected ? liftGrid(source) : undefined
      commit?.()
      current = path
      flushSync(() => setView({ path, Page }))
      scrollTo(0, scroll)
      const content = document.getElementById('site-content')
      content?.focus({ preventScroll: true })
      if (!still) content?.animate({ opacity: [0, 1] }, land ? { duration: 450, delay: 250, easing: 'ease-out', fill: 'backwards' } : { duration: 300, easing: 'ease-out' })
      land?.((previous && cardHero(previous)) || headerHero())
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
      void show(path, 0, source, () => {
        history.scrollRestoration = 'manual'
        history.replaceState({ ...entry, page: current, scrollY }, '')
        // Copies of the site at another address keep that address.
        history.pushState({ page: path, from: current }, '', portfolioPageFor(location.pathname) ? path : undefined)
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
