import { useEffect, useRef, useState } from 'react'
import { stepAt } from './Ruler'

export const clamp = (value: number, max: number) => Math.min(Math.max(value, 0), max)
export const ease = (part: number) => part < .5 ? 4 * part ** 3 : 1 - (2 - 2 * part) ** 3 / 2

/** The states of a component on a Ruler. It moves with the scroll until someone takes it, as in Compare.tsx. */
export function useStates(count: number, onChange?: (index: number, from: number) => void) {
  const root = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(0)
  const now = useRef(0)
  const own = useRef<{ pick: (index: number) => void }>(undefined)
  const change = useRef(onChange)
  useEffect(() => { change.current = onChange })

  useEffect(() => {
    const element = root.current!
    const ruler = element.querySelector('.ruler')!
    const events = new AbortController()
    const { signal } = events
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let taken = false

    const go = (index: number) => {
      if (now.current === index) return
      const from = now.current
      now.current = index
      setCurrent(index)
      change.current?.(index, from)
    }
    const point = (place: number) => element.style.setProperty('--place', String(place))
    const stop = () => {
      taken = true
      delete element.dataset.held
    }
    const pick = (index: number) => {
      stop()
      go(index)
      point(index)
    }
    own.current = { pick }

    // A drag follows the hand at once, and a press makes the handle go there.
    const place = (event: PointerEvent) => stepAt(ruler, event.clientX, count)
    let start: { x: number; moved: boolean } | undefined
    element.addEventListener('pointerdown', event => {
      if (!event.button && (event.target as Element).closest('.state-row')) start = { x: event.clientX, moved: false }
    }, { signal })
    element.addEventListener('pointermove', event => {
      if (!start || (!start.moved && Math.abs(event.clientX - start.x) < 5)) return
      if (!start.moved) {
        start.moved = true
        element.setPointerCapture(event.pointerId)
        stop()
        element.dataset.held = ''
      }
      point(place(event))
      go(Math.round(place(event)))
    }, { signal })
    const release = (event: PointerEvent) => {
      if (!start) return
      const { moved } = start
      start = undefined
      delete element.dataset.held
      if (moved) point(now.current)
      else if (event.type === 'pointerup') pick(Math.round(place(event)))
    }
    element.addEventListener('pointerup', release, { signal })
    element.addEventListener('pointercancel', release, { signal })

    // From when the ruler comes in until the card starts to leave at the top. The handle slows down at each mark, so it seldom stops in between.
    const scroll = () => {
      if (taken || still || !element.offsetHeight) return
      const { top, height } = element.getBoundingClientRect()
      const from = innerHeight * 1.25 - height
      const to = (innerHeight - height) / 2 - height * .1
      const way = clamp((from - top) / (from - to), 1) * (count - 1)
      const passed = Math.floor(way)
      element.dataset.held = ''
      point(passed + ease(way - passed))
      go(Math.round(way))
    }
    addEventListener('scroll', scroll, { signal, passive: true })
    const size = new ResizeObserver(scroll)
    size.observe(element)
    return () => {
      events.abort()
      size.disconnect()
    }
  }, [count])

  return { root, current, pick: (index: number) => own.current?.pick(index) }
}
