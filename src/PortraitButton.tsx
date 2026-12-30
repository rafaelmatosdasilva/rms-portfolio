import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'

/** Colour tokens from index.css. The first variant keeps the colours changing by themselves. */
const variants = [undefined, '--eco-1', '--osm-1', '--smartspanner-1', '--nebulae-1', '--slagen-zonen-1'] as const

/**
 * Turns the portrait into a component with variants. Pointing at it frames the face, and
 * each press gives the portrait and the light behind it the colour of another project.
 */
export default function PortraitButton({ host, style }: { host: HTMLElement; style: CSSProperties }) {
  const [variant, setVariant] = useState(0)
  const [state, setState] = useState<'default' | 'hover' | 'focus'>('default')
  const pressed = useRef(false)
  const color = variants[variant]

  useEffect(() => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const backgrounds = Array.from(host.querySelectorAll<HTMLElement>('[data-name="Colorshift"] > [data-name="Background"]'))
    const before = backgrounds.map(element => getComputedStyle(element).backgroundColor)
    host.toggleAttribute('data-portrait-color', Boolean(color))
    host.style.setProperty('--portrait-color', color ? `var(${color})` : '')
    if (!pressed.current || calm) return
    // Blend from the colour on screen, which may be halfway through its own animation.
    backgrounds.forEach((element, i) => {
      const after = color ? getComputedStyle(element).backgroundColor : '#ff4747'
      element.animate({ backgroundColor: [before[i], after] }, { duration: 400, easing: 'ease-out' })
    })
    host.querySelectorAll('[data-name="Picture"]').forEach(picture => {
      picture.animate([{ scale: .95, offset: .3 }, { scale: 1.09, offset: .7 }], { duration: 420, easing: 'ease-out' })
    })
  }, [host, color])

  useEffect(() => {
    host.toggleAttribute('data-portrait-active', state !== 'default')
    return () => host.removeAttribute('data-portrait-active')
  }, [host, state])

  // The face leans a few pixels towards the mouse.
  const look = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    const lean = (at: number, start: number, size: number) => `${(((at - start) / size - .5) * 6).toFixed(1)}px`
    host.style.setProperty('--look-x', lean(event.clientX, box.left, box.width))
    host.style.setProperty('--look-y', lean(event.clientY, box.top, box.height))
  }

  return (
    <>
      <button
        type="button"
        className="portrait-button"
        aria-label="Change the portrait color"
        style={style}
        onClick={() => {
          pressed.current = true
          setVariant(current => (current + 1) % variants.length)
        }}
        onPointerMove={look}
        onPointerEnter={event => event.pointerType === 'mouse' && setState('hover')}
        onPointerLeave={() => setState('default')}
        onFocus={event => event.currentTarget.matches(':focus-visible') && setState('focus')}
        onBlur={() => setState('default')}
      />
      <span aria-hidden className="portrait-label" style={{ left: Number(style.left) + Number(style.width) / 2, top: Number(style.top) - 40 }}>
        {color ? <><i style={{ background: `var(${color})` }} />color={color}</> : `state=${state}`}
      </span>
    </>
  )
}
