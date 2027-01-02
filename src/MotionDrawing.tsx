/** A moving SVG drawing that stands in the page itself, because some viewers hold the movement of an SVG still inside an img. */
export default function MotionDrawing({ svg, label }: { svg: string; label: string }) {
  return <div role="img" aria-label={label} className="absolute inset-0 [&>svg]:size-full" dangerouslySetInnerHTML={{ __html: svg }} />
}
