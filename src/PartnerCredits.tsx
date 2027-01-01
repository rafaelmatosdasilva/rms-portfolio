import { useEffect, useRef, useState } from 'react'
import ButtonArrow from './ButtonArrow'
import { deviceOf, outlineGap } from './DeviceOutline'

/** The space between a line and its label. */
const space = 10

type Partner = { name: string; role: string; href?: string }

/** A line from the device down to the label. When the two are not aligned, it turns halfway. */
function lineTo(from: { x: number; y: number }, to: { x: number; y: number }) {
  const turn = to.x - from.x
  if (Math.abs(turn) < 10) return `M${from.x} ${from.y}V${to.y}`
  const side = Math.sign(turn) * 4
  const middle = Math.round((from.y + to.y) / 2)
  return `M${from.x} ${from.y}V${middle - 4}q0 4 ${side} 4H${to.x - side}q${side} 0 ${side} 4V${to.y}`
}

/** The companies that built a product, each at the end of a line that leaves the device above (see DeviceOutline.tsx). */
export default function PartnerCredits({ partners }: { partners: Partner[] }) {
  const root = useRef<HTMLDivElement>(null)
  const [lines, setLines] = useState<string[]>([])
  const [drawn, setDrawn] = useState(false)

  useEffect(() => {
    const element = root.current!
    const video = element.previousElementSibling?.querySelector('video')
    const frame = video?.parentElement
    if (!video || !frame) return

    const measure = () => {
      const box = frame.getBoundingClientRect()
      const device = deviceOf(box.width, box.height)
      const labels = Array.from(element.children)
      const foot = box.bottom + outlineGap(device, box.width)
      // The room below a video varies, so the labels move to keep every line the same length.
      const style = getComputedStyle(element)
      const reach = parseFloat(style.getPropertyValue('--reach')) + space
      element.style.marginTop = `${parseFloat(style.marginTop) + foot + reach - labels[0].getBoundingClientRect().top}px`
      setLines(labels.map((label, index) => {
        const { left, width, top } = label.getBoundingClientRect()
        const from = box.left + box.width * (index + 1.5) / (labels.length + 2)
        return lineTo({ x: Math.round(from - left), y: Math.round(foot - top) }, { x: Math.round(width / 2), y: -space })
      }))
    }
    const resize = new ResizeObserver(measure)
    resize.observe(element)
    resize.observe(frame)

    // The same moment as the device (see DeviceOutline.tsx), so the lines follow it without waiting for the scroll to reach them.
    const view = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setDrawn(true)
      view.disconnect()
    }, { threshold: .15 })
    view.observe(frame)
    return () => {
      resize.disconnect()
      view.disconnect()
    }
  }, [])

  return (
    <div ref={root} className="credits" data-name="Links" data-drawn={drawn || undefined}>
      {partners.map(({ name, role, href }, index) => {
        const Label = href ? 'a' : 'div'
        return (
          <Label key={name + role} {...(href && { href, target: '_blank', rel: 'noopener noreferrer' })}>
            <strong>{name}{href && <ButtonArrow />}</strong>
            <span>{role}</span>
            {lines[index] && <svg aria-hidden><path pathLength="1" d={lines[index]} /></svg>}
          </Label>
        )
      })}
    </div>
  )
}
