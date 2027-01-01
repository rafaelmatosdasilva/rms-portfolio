import type { CSSProperties } from 'react'

type Facts = { colors: [main: string, second: string]; role: string; scope: string; months: number }

const projects = {
  eco: { colors: ['--eco-primary', '--eco-secondary'], role: 'Design System and Product UX Lead', scope: 'Design System and Product UX', months: 12 },
  osm: { colors: ['--osm-vital-red', '--osm-metal-black'], role: 'Design System and Brand Lead', scope: 'Design System and Branding', months: 30 },
  smartspanner: { colors: ['--smartspanner-primary', '--smartspanner-secondary'], role: 'Design System and Brand Lead', scope: 'Design System and Branding', months: 31 },
  nebulae: { colors: ['--nebulae-electric-pink', '--nebulae-deep-black'], role: 'Identity and Art Direction Lead', scope: 'Identity System and Art Direction', months: 6 },
  cpr: { colors: ['--cpr-circulation-red', '--cpr-oxygen-blue'], role: 'Brand and Web UX Lead', scope: 'Branding and Web UX', months: 9 },
  slagen: { colors: ['--slagen-zonen-primary', '--slagen-zonen-secondary'], role: 'Brand and Web UX Lead', scope: 'Branding and Web UX', months: 6 },
} satisfies Record<string, Facts>

/** Only the scope of Wisecrop is known, so its page shows that instead of the role and duration. */
const scopes = { ...Object.fromEntries(Object.entries(projects).map(([name, { scope }]) => [name, scope])), wisecrop: 'Design System and Product UX' } as Record<Project | 'wisecrop', string>

/** Every ruler covers the same three years, so the lengths compare between projects. */
const scale = 36

const plural = (count: number, unit: string) => `${count} ${unit}${count === 1 ? '' : 's'}`

/** Such as 9 months, or 2 years 7 months. */
const durationOf = (months: number) =>
  months <= 12 ? plural(months, 'month') : [plural(Math.floor(months / 12), 'year'), months % 12 && plural(months % 12, 'month')].filter(Boolean).join(' ')

type Project = keyof typeof projects

/** Role and duration under the title of a project, on top of a ruler in the project colours that is filled up to the duration. */
export default function ProjectFacts({ project }: { project: Project }) {
  const { colors, role, months }: Facts = projects[project]
  const facts = [['Role', role], ['Duration', durationOf(months)]]
  return (
    <div className="project-room">
      <div className="project-facts">
        <dl>
          {facts.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
        </dl>
        <div aria-hidden className="project-ruler" style={{ '--project': `var(${colors[0]})`, '--track': `var(${colors[1]})`, '--filled': months / scale } as CSSProperties} />
      </div>
    </div>
  )
}

/** The same table with only the scope of the work, small enough for the strips of the home page. */
export function ProjectScope({ project }: { project: keyof typeof scopes }) {
  return (
    <div className="project-facts project-scope">
      <dl>
        <div><dt className="sr-only">Scope</dt><dd>{scopes[project]}</dd></div>
      </dl>
    </div>
  )
}
