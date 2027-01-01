import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from 'react'

/** Words of a title as an inspector shows them: in the colour of the project, in a fine box that says how large it is on this screen. */
export default function Highlight({ color, children }: { color: string; children: ReactNode }) {
  const box = useRef<HTMLElement>(null)
  const size = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const element = box.current!
    const measure = () => { size.current!.textContent = element.offsetWidth ? `${element.offsetWidth} × ${element.offsetHeight}` : '' }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return <em ref={box} className="highlight" style={{ '--highlight': color } as CSSProperties}>{children}<small ref={size} aria-hidden /></em>
}
