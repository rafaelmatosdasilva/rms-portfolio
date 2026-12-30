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

/** Role, duration and scope under the title of a project, on top of a ruler in the project colours that is filled up to the duration. */
export default function ProjectFacts({ project }: { project: Project }) {
  const { token, scope, months }: Facts = projects[project]
  const facts = [['Role', 'Lead Designer'], ['Duration', durationOf(months)], ['Scope', scope]]
  return (
    <div className="project-room">
      <div className="project-facts">
        <dl>
          {facts.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
        </dl>
        <div aria-hidden className="project-ruler" style={{ '--project': `var(${token}-1)`, '--track': `var(${token}-2)`, '--filled': months / scale } as CSSProperties} />
      </div>
    </div>
  )
}

const Hashtag = () => (
  <svg aria-hidden width="16" height="16" viewBox="-1.84 -2.57 16 16" fill="#ffffff3d">
    <path d="M6.06055 2.61523H7.69336L8.40332 0H10.3984L9.68848 2.61523H12.3184L11.8047 4.53418H9.1748L8.75098 6.09082H11.3809L10.8672 8.02539H8.2373L7.48145 10.8672H5.48633L6.24219 8.02539H4.61035L3.85449 10.8672H1.85938L2.62988 8.02539H0L0.513672 6.09082H3.14355L3.55176 4.53418H0.921875L1.45117 2.61523H4.06543L4.77637 0H6.77148L6.06055 2.61523ZM5.13867 6.09082H6.75586L7.17969 4.53418H5.54688L5.13867 6.09082Z" />
  </svg>
)

/** The same table with the scope alone, as hashtags and small enough for the strips of the home page. */
export function ProjectScope({ project }: { project: Project }) {
  return (
    <div className="project-facts project-scope">
      <dl>
        <div><dt className="sr-only">Scope</dt>{projects[project].scope.split(' and ').map(part => <dd key={part}><Hashtag />{part}</dd>)}</div>
      </dl>
    </div>
  )
}
