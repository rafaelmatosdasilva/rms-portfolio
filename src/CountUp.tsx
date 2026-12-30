import { useLayoutEffect, useRef } from 'react'

const duration = 1400

/** A result such as 65K+ or 4.438 that counts up from zero, once, when it comes into view. */
export default function CountUp({ children: result }: { children: string }) {
  const text = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const element = text.current!
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const [number] = result.match(/\d[\d.,]*/)!
    const separator = number.match(/[.,]/)?.[0] ?? ''
    const end = Number(number.replace(/\D/g, ''))
    const show = (value: number) => {
      element.textContent = result.replace(number, String(value).replace(/\B(?=(\d{3})+$)/g, separator))
    }
    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const step = (now: number) => {
        const progress = Math.min(Math.max(now - start, 0) / duration, 1)
        show(Math.round(end * (1 - (1 - progress) ** 4)))
        if (progress < 1) frame = requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
    }, { rootMargin: '0px 0px -10% 0px' })
    show(0)
    observer.observe(element)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      element.textContent = result
    }
  }, [result])

  // The hidden copy keeps the width still while counting, and is the one screen readers read.
  return (
    <span className="inline-grid tabular-nums *:[grid-area:1/1]">
      <span className="opacity-0">{result}</span>
      <span ref={text} aria-hidden>{result}</span>
    </span>
  )
}
