import { useEffect, useRef, type CSSProperties } from 'react'

/** How far the middle of the letters is below the middle of the line, in em of Manrope, so the grid has the same room above and below them. */
const middleOf = (word: string) => {
  const top = /[A-Zbdfhijklt]/.test(word) ? .72 : .54
  const bottom = /[gjpqy]/.test(word) ? .24 : 0
  return `${(.383 - (top - bottom) / 2).toFixed(3)}em`
}

/** The word that sets a title apart. A construction grid in the project colour is drawn behind it once, when the title comes into view (see index.css). */
export default function Highlight({ color, children }: { color: string; children: string }) {
  const text = useRef<HTMLElement>(null)

  useEffect(() => {
    const element = text.current!
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      element.dataset.selected = 'true'
      observer.disconnect()
    }, { rootMargin: '0px 0px -25% 0px', threshold: 1 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return <em ref={text} className="highlight" style={{ '--highlight': color, '--middle': middleOf(children) } as CSSProperties}>{children}</em>
}
