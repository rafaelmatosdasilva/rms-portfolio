import type { CSSProperties } from 'react'

type Facts = { token: string; role: string; scope: string; months: number }

const projects = {
  eco: { token: '--eco', role: 'Design System and Product UX Lead', scope: 'Design System and Product UX', months: 12 },
  osm: { token: '--osm', role: 'Design System and Brand Lead', scope: 'Design System and Branding', months: 30 },
  smartspanner: { token: '--smartspanner', role: 'Design System and Brand Lead', scope: 'Design System and Branding', months: 31 },
  nebulae: { token: '--nebulae', role: 'Identity and Art Direction Lead', scope: 'Identity System and Art Direction', months: 6 },
  cpr: { token: '--cpr', role: 'Brand and Web UX Lead', scope: 'Branding and Web UX', months: 9 },
  slagen: { token: '--slagen-zonen', role: 'Brand and Web UX Lead', scope: 'Branding and Web UX', months: 6 },
} satisfies Record<string, Facts>

/** Every ruler covers the same three years, so the lengths compare between projects. */
const scale = 36

const plural = (count: number, unit: string) => `${count} ${unit}${count === 1 ? '' : 's'}`

/** Such as 9 months, or 2 years 7 months. */
const durationOf = (months: number) =>
  months <= 12 ? plural(months, 'month') : [plural(Math.floor(months / 12), 'year'), months % 12 && plural(months % 12, 'month')].filter(Boolean).join(' ')

type Project = keyof typeof projects

/** Role and duration under the title of a project, on top of a ruler in the project colours that is filled up to the duration. */
export default function ProjectFacts({ project }: { project: Project }) {
  const { token, role, months }: Facts = projects[project]
  const facts = [['Role', role], ['Duration', durationOf(months)]]
  return (
    <div className="project-room">
      <div className="project-facts">
        <dl>
          {facts.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
        </dl>
        <div aria-hidden className="project-ruler" style={{ '--project': `var(${token}-primary)`, '--track': `var(${token}-secondary)`, '--filled': months / scale } as CSSProperties} />
      </div>
    </div>
  )
}

/** The same table with only the scope of the work, small enough for the strips of the home page. */
export function ProjectScope({ project }: { project: Project }) {
  return (
    <div className="project-facts project-scope">
      <dl>
        <div><dt className="sr-only">Scope</dt><dd>{projects[project].scope}</dd></div>
      </dl>
    </div>
  )
}
