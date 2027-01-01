import { useEffect, useRef, useState, type CSSProperties } from 'react'

/** A component on a screen of 1920 by 1920: where it starts, its size, and its name. */
type Part = [x: number, y: number, width: number, height: number, name: string]

const screens = {
  weather: [[0, 44, 652, 879, 'TodayCard'], [356, 981, 636, 902, 'ForecastCard'], [1051, 981, 635, 435, 'DayCard']],
  monitoring: [[364, 333, 1167, 1092, 'ChartCard'], [682, 34, 554, 250, 'SensorCard'], [1157, 1474, 305, 400, 'SwitchCard'], [76, 34, 556, 250, 'SensorCard'], [453, 1475, 304, 400, 'SwitchCard']],
  nutrition: [[636, 17, 745, 1054, 'AnalysisCard'], [0, 16, 571, 308, 'HarvestCard'], [0, 839, 571, 1057, 'ScheduleCard'], [0, 392, 573, 380, 'IndexCard']],
} satisfies Record<string, Part[]>

const size = 1920

/**
 * A screen that is inspected like in the developer tools. It starts as a whole, and then each of its
 * components comes to the center, large, in a box with its name and its size (see index.css).
 */
export default function Inspect({ screen, src, alt }: { screen: keyof typeof screens; src: string; alt: string }) {
  const parts: Part[] = screens[screen]
  const frame = useRef<HTMLDivElement>(null)
  const [stage, setStage] = useState<{ width: number; height: number }>()
  const [running, setRunning] = useState(false)
  const [step, setStep] = useState(-1)

  useEffect(() => {
    const element = frame.current!
    const measured = new ResizeObserver(() => setStage({ width: element.clientWidth, height: element.clientHeight }))
    const seen = new IntersectionObserver(([{ isIntersecting }]) => setRunning(isIntersecting && !matchMedia('(prefers-reduced-motion: reduce)').matches), { threshold: .35 })
    measured.observe(element)
    seen.observe(element)
    return () => {
      measured.disconnect()
      seen.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!running) return
    const next = setTimeout(() => setStep(step + 1 === parts.length ? -1 : step + 1), step < 0 ? 1400 : 2800)
    return () => clearTimeout(next)
  }, [running, step, parts.length])

  const part = parts[step]
  const world: CSSProperties = {}
  const box: CSSProperties = {}
  if (stage) {
    const { width, height } = stage
    const side = Math.max(width, height)
    Object.assign(world, { width: side, height: side, transform: `translate(${(width - side) / 2}px, ${(height - side) / 2}px)` })
    if (part) {
      const [x, y, w, h] = part
      // As large as fits. Wide ones stay smaller on large screens, where the picture would lose its sharpness.
      const [across, down] = width < 720 ? [.9, .8] : width < 1140 ? [.78, .7] : [.58, .68]
      const scale = Math.min(width * across / w, height * down / h)
      const left = (width - w * scale) / 2
      const top = (height - h * scale) / 2
      world.transform = `translate(${left - x * scale}px, ${top - y * scale}px) scale(${scale * size / side})`
      Object.assign(box, { left, top, width: w * scale, height: h * scale })
    }
  }

  return (
    <div ref={frame} role="img" aria-label={alt} className="inspect" data-open={part ? '' : undefined}>
      <div className="inspect-world" style={world}>
        <img alt="" src={src} />
        {parts.map(([x, y, w, h], index) => (
          <img key={index} alt="" src={src} data-on={index === step || undefined} style={{ clipPath: `inset(${[y, size - x - w, size - y - h, x].map(space => `${space / size * 100}%`).join(' ')})` }} />
        ))}
      </div>
      <div className="inspect-box" style={box}>
        <i /><i /><i /><i />
        {part && <><span>{part[4]}</span><em>{Math.round(part[2] / 2)} × {Math.round(part[3] / 2)}</em></>}
      </div>
    </div>
  )
}
