import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

/** The word that sets a section apart. It gets selected once, as in a text editor, when the title comes into view. */
export default function SelectedText({ color, children }: { color: string; children: ReactNode }) {
  const text = useRef<HTMLSpanElement>(null)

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

  return <span ref={text} className="selected-text" style={{ '--selection': color } as CSSProperties}>{children}</span>
}
