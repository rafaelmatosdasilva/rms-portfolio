import type { CSSProperties } from 'react'

type Facts = { token: string; scope: string; months: number }

const projects = {
  eco: { token: '--eco', scope: 'Design System and Product UX', months: 12 },
  osm: { token: '--osm', scope: 'Design System and Branding', months: 30 },
  smartspanner: { token: '--smartspanner', scope: 'Design System and Branding', months: 31 },
  nebulae: { token: '--nebulae', scope: 'Identity System and Art Direction', months: 6 },
  cpr: { token: '--cpr', scope: 'Branding and Web UX', months: 9 },
  slagen: { token: '--slagen-zonen', scope: 'Branding and Web UX', months: 6 },
} satisfies Record<string, Facts>

/** Every ruler covers the same three years, so the lengths compare between projects. */
const scale = 36

const plural = (count: number, unit: string) => `${count} ${unit}${count === 1 ? '' : 's'}`

/** Such as 9 months, or 2 years 7 months. */
const durationOf = (months: number) =>
  months <= 12 ? plural(months, 'month') : [plural(Math.floor(months / 12), 'year'), months % 12 && plural(months % 12, 'month')].filter(Boolean).join(' ')

type Project = keyof typeof projects

function factsOf(project: Project) {
  const { token, scope, months }: Facts = projects[project]
  return {
    scope,
    duration: durationOf(months),
    style: { '--project': `var(${token}-1)`, '--track': `var(${token}-2)`, '--months': scale, '--filled': months / scale } as CSSProperties,
  }
}

/** The colours of a project as a ruler with one tick per month, filled up to the duration. */
export function ProjectRuler({ project, style }: { project: Project; style?: CSSProperties }) {
  const facts = factsOf(project)
  return <div aria-hidden className="project-ruler" style={{ ...facts.style, ...style }} />
}

/** Duration and scope in one line, for the strips of the home page. */
export function ProjectLine({ project }: { project: Project }) {
  const { duration, scope } = factsOf(project)
  return <p className="project-line"><span>{duration}</span><span>{scope}</span></p>
}

/** Role, duration and scope under the title of a project, on top of its ruler. */
export default function ProjectFacts({ project }: { project: Project }) {
  const { duration, scope } = factsOf(project)
  const facts = [['Role', 'Lead Designer'], ['Duration', duration], ['Scope', scope]]
  return (
    <div className="project-facts">
      <dl>
        {facts.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
      </dl>
      <ProjectRuler project={project} />
    </div>
  )
}
