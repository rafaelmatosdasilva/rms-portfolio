import { Fragment } from 'react'
import ConceptIcon from './ConceptIcon'

/** The three ideas behind a brand, next to each other with a plus in between. The name of an idea is also the one of its icon. */
export default function Concept({ ideas }: { ideas: [name: string, text: string][] }) {
  return (
    <div className="concept" data-name="Concept">
      {ideas.map(([name, text], index) => (
        <Fragment key={name}>
          {index > 0 && <svg aria-hidden className="concept-plus" viewBox="0 0 10 10"><path d="M5 0V10M0 5H10" /></svg>}
          <div>
            <ConceptIcon name={name.toLowerCase()} />
            <p>{name}</p>
            <p>{text}</p>
          </div>
        </Fragment>
      ))}
    </div>
  )
}
