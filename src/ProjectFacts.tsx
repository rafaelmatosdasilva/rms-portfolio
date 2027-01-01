type Facts = { color: string; role: string; scope: string; months: number }

const projects = {
  eco: { color: '--eco-primary', role: 'Design System and UX Lead', scope: 'Design System and UX', months: 12 },
  osm: { color: '--osm-vital-red', role: 'Design System and Brand Lead', scope: 'Design System and Branding', months: 30 },
  smartspanner: { color: '--smartspanner-primary', role: 'Design System and Brand Lead', scope: 'Design System and Branding', months: 31 },
  nebulae: { color: '--nebulae-electric-pink', role: 'Brand and Art Direction Lead', scope: 'Branding and Art Direction', months: 6 },
  cpr: { color: '--cpr-circulation-red', role: 'Brand and UX Lead', scope: 'Branding and UX', months: 9 },
  slagen: { color: '--slagen-zonen-primary', role: 'Brand and UX Lead', scope: 'Branding and UX', months: 6 },
  wisecrop: { color: '--wisecrop-primary', role: 'Design System and UX Lead', scope: 'Design System and UX', months: 8 },
} satisfies Record<string, Facts>

const plural = (count: number, unit: string) => `${count} ${unit}${count === 1 ? '' : 's'}`

/** Such as 9 months, or 2 years 7 months. */
const durationOf = (months: number) =>
  months <= 12 ? plural(months, 'month') : [plural(Math.floor(months / 12), 'year'), months % 12 && plural(months % 12, 'month')].filter(Boolean).join(' ')

type Project = keyof typeof projects

/** Role and duration under the title of a project, on top of a line in the main colour of the project. */
export default function ProjectFacts({ project }: { project: Project }) {
  const { color, role, months }: Facts = projects[project]
  const facts = [['Role', role], ['Duration', durationOf(months)]]
  return (
    <div className="project-room">
      <div className="project-facts">
        <dl>
          {facts.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
        </dl>
        <div aria-hidden className="project-ruler" style={{ background: `var(${color})` }} />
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
