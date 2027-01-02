import type { DrawnIcon as Drawing } from './guides/wisecrop-icons'

/** The shapes of an icon with more than one colour, in the tokens of Wisecrop. */
export default function DrawnIcon({ shapes }: Pick<Drawing, 'shapes'>) {
  return shapes.map(([token, path]) => <path key={token} fill={`var(--wisecrop-${token})`} stroke="none" d={path} />)
}
