import { useEffect, type RefObject } from 'react'

/** Marks an element with data-offscreen while it is well outside the screen, so that index.css can rest its movement and scrolling stays light. */
export function useOffscreen(element: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!element.current) return
    const observer = new IntersectionObserver(
      entries => entries.forEach(({ target, isIntersecting }) => target.toggleAttribute('data-offscreen', !isIntersecting)),
      { rootMargin: '200px 0px' },
    )
    observer.observe(element.current)
    return () => observer.disconnect()
  }, [element])
}
