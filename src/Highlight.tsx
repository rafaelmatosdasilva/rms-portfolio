import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

/** The word that sets a title apart. A construction grid in the project colour is drawn behind it once, when the title comes into view (see index.css). */
export default function Highlight({ color, children }: { color: string; children: ReactNode }) {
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

  return <em ref={text} className="highlight" style={{ '--highlight': color } as CSSProperties}>{children}</em>
}
