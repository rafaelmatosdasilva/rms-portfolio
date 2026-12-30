import type { CSSProperties } from 'react'

type Facts = { token: string; scope: string; months?: number }

/** `months` stays empty until the real duration is known. The table then leaves the duration out instead of guessing it. */
const projects = {
  eco: { token: '--eco', scope: 'Design System and Product UX' },
  osm: { token: '--osm', scope: 'Design System and Branding' },
  smartspanner: { token: '--smartspanner', scope: 'Design System and Branding' },
  nebulae: { token: '--nebulae', scope: 'Identity System and Art Direction' },
  cpr: { token: '--cpr', scope: 'Branding and Web UX' },
  slagen: { token: '--slagen-zonen', scope: 'Branding and Web UX' },
} satisfies Record<string, Facts>

/** A sample duration, only for private previews. */
const sampleMonths = Number(import.meta.env.VITE_SAMPLE_MONTHS) || undefined

type Project = keyof typeof projects

function factsOf(project: Project) {
  const { token, scope, months = sampleMonths }: Facts = projects[project]
  const scale = months && Math.ceil(months / 12) * 12
  return {
    scope,
    duration: months && `${months} ${months === 1 ? 'month' : 'months'}`,
    ruled: Boolean(scale),
    style: { '--project': `var(${token}-1)`, '--track': `var(${token}-2)`, '--months': scale, '--filled': scale ? months! / scale : .5 } as CSSProperties,
  }
}

/** The colours of a project as a ruler with one tick per month, filled up to the duration. */
export function ProjectRuler({ project, style }: { project: Project; style?: CSSProperties }) {
  const facts = factsOf(project)
  return <div aria-hidden className="project-ruler" data-ticks={facts.ruled ? '' : undefined} style={{ ...facts.style, ...style }} />
}

/** Duration and scope in one line, for the strips of the home page. */
export function ProjectLine({ project }: { project: Project }) {
  const { duration, scope } = factsOf(project)
  return <p className="project-line">{duration && <span>{duration}</span>}<span>{scope}</span></p>
}

/** Role, duration and scope under the title of a project, on top of its ruler. */
export default function ProjectFacts({ project }: { project: Project }) {
  const { duration, scope } = factsOf(project)
  const facts = [['Role', 'Lead Designer'], ...(duration ? [['Duration', duration]] : []), ['Scope', scope]]
  return (
    <div className="project-facts" data-facts={facts.length}>
      <dl>
        {facts.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
      </dl>
      <ProjectRuler project={project} />
    </div>
  )
}
