/** The components that belong to the business of a project. A kit takes one of these for its last row, and dresses it like the rest. */

type Bar = { label: string; value: number }

/** Values side by side with one picked out, such as hours, sales or imports. */
export function BarChart({ name, unit, bars, steps, picked, tip }: { name: string; unit: string; bars: Bar[]; /** The values with a line across, the largest last. */ steps: number[]; picked: number; tip: { title: string; note: string } }) {
  const top = steps[steps.length - 1]
  return (
    <span className="kit-card kit-chart">
      <b>{name}</b>
      <span className="kit-plot">
        {steps.map(step => <span key={step} className="kit-step" style={{ bottom: `${step / top * 100}%` }}>{step}{unit}</span>)}
        <span className="kit-bars">
          {bars.map(({ label, value }, index) => (
            <span key={label} data-on={index === picked || undefined}>
              <i style={{ height: `${value / top * 100}%` }}>{index === picked && <span className="kit-tip"><b>{tip.title}</b><span>{tip.note}</span></span>}</i>
              <span>{label}</span>
            </span>
          ))}
        </span>
      </span>
    </span>
  )
}

/** A temperature on its scale from cold to hot, with the value now and the one that stops the machine. */
export function Temperature({ name, scale, now, limit }: { name: string; scale: string[]; now: { value: string; note: string; at: number }; limit: { value: string; note: string; at: number } }) {
  return (
    <span className="kit-card kit-heat">
      <b>{name}</b>
      <span className="kit-heat-values">
        {[now, limit].map(({ value, note, at }) => <span key={value} style={{ left: `${(at + .5) / scale.length * 100}%`, color: scale[at] }}>{value}<span>{note}</span></span>)}
      </span>
      <span className="kit-heat-scale">{scale.map((tone, index) => <i key={tone} data-on={index === now.at || undefined} style={{ background: tone }} />)}</span>
      <span className="kit-heat-steps">{Array.from({ length: scale.length * 5 + 1 }, (_, index) => <i key={index} data-long={index % 5 === 0 || undefined} />)}</span>
    </span>
  )
}
