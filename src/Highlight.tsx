import type { CSSProperties, ReactNode } from 'react'

/** Words of a title as an inspector shows them: in the colour of the project, in a fine box. */
export default function Highlight({ color, children }: { color: string; children: ReactNode }) {
  return <em className="highlight" style={{ '--highlight': color } as CSSProperties}>{children}</em>
}
