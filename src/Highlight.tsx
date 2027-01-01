import type { CSSProperties } from 'react'

/** The word that sets a title apart, in the colour of the project. */
export default function Highlight({ color, children }: { color: string; children: string }) {
  return <em className="highlight" style={{ '--highlight': color } as CSSProperties}>{children}</em>
}
