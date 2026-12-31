import { useEffect, useRef, type CSSProperties } from 'react'

export type Device = 'phone' | 'tablet' | 'laptop'

/** The one video of an app on a tablet, for OSM. It has the shape of the desktop ones. */
const tabletApp = 'b15898048839cce2c1284779402702101f34e167'

/** The device that a video was made for. */
export const deviceOf = (video: HTMLVideoElement, w: number, h: number): Device =>
  h > w ? 'phone' : video.dataset.portfolioVideo === tabletApp ? 'tablet' : 'laptop'

const isSmall = (device: Device, w: number) => w < 200 || (device !== 'phone' && w < 400)

/** The space between a screen and its device. */
export const outlineGap = (device: Device, w: number) => isSmall(device, w) ? 12 : device === 'tablet' ? 24 : 18

/** How far the base of a laptop goes below its outline. */
const base = 14

/** The distance from the bottom of a screen to the bottom of its device. */
export const deviceFoot = (device: Device, w: number) => outlineGap(device, w) + (device === 'laptop' ? base : 0)

/** Every line of a device around a screen of the given size. The corners follow those of the screen. */
function linesOf(device: Device, w: number, h: number, radius: number) {
  const gap = outlineGap(device, w)
  const r = radius + gap
  const [left, right, top, bottom, middle] = [-gap, w + gap, -gap, h + gap, w / 2]
  const camera = `M${middle - 1.5} ${top / 2}a1.5 1.5 0 0 1 3 0a1.5 1.5 0 0 1 -3 0`

  if (device === 'laptop') {
    const overhang = w * .055
    const lip = Math.min(48, w * .08)
    return [
      `M${left} ${bottom}V${top + r}a${r} ${r} 0 0 1 ${r} ${-r}H${right - r}a${r} ${r} 0 0 1 ${r} ${r}V${bottom}`,
      `M${left - overhang} ${bottom}H${right + overhang}v${base - 10}a10 10 0 0 1 -10 10H${left - overhang + 10}a10 10 0 0 1 -10 -10Z`,
      `M${middle - lip} ${bottom}a6 6 0 0 0 6 6H${middle + lip - 6}a6 6 0 0 0 6 -6`,
      camera,
    ]
  }

  const body = `M${left + r} ${top}H${right - r}a${r} ${r} 0 0 1 ${r} ${r}V${bottom - r}a${r} ${r} 0 0 1 ${-r} ${r}H${left + r}a${r} ${r} 0 0 1 ${-r} ${-r}V${top + r}a${r} ${r} 0 0 1 ${r} ${-r}Z`
  if (device === 'tablet') return [body, `M${right - r - w * .07} ${top - 4}h${w * .07}`, `M${right + 4} ${h * .1}v${h * .09}`, `M${right + 4} ${h * .21}v${h * .09}`, camera]
  return [body, `M${left - 4} ${h * .18}v${h * .08}`, `M${left - 4} ${h * .29}v${h * .08}`, `M${right + 4} ${h * .22}v${h * .13}`, `M${middle - w * .08} ${top / 2}h${w * .16}`]
}

/** A phone, tablet or laptop built around a video in lines only. It draws itself once, when it comes into view (see index.css). */
export default function DeviceOutline({ device, width, height, radius, style }: { device: Device; width: number; height: number; radius: number; style: CSSProperties }) {
  const drawing = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const element = drawing.current!
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      element.dataset.drawn = ''
      observer.disconnect()
    }, { threshold: .15 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <svg ref={drawing} className="device-outline" style={style} data-device={device}>
      {linesOf(device, width, height, radius).map((d, index) => <path key={index} pathLength="1" d={d} />)}
    </svg>
  )
}
