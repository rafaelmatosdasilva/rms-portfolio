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

/** Role, duration and scope under the title of a project. The line below is a ruler with one tick per month, filled up to the duration. */
export default function ProjectFacts({ project }: { project: keyof typeof projects }) {
  const { token, scope, months = sampleMonths }: Facts = projects[project]
  const scale = months && Math.ceil(months / 12) * 12
  const facts = [
    ['Role', 'Lead Designer'],
    ...(months ? [['Duration', `${months} ${months === 1 ? 'month' : 'months'}`]] : []),
    ['Scope', scope],
  ]
  return (
    <div className="project-facts" data-facts={facts.length} style={{ '--project': `var(${token}-1)`, '--track': `var(${token}-2)`, '--months': scale, '--filled': scale ? months! / scale : .5 } as CSSProperties}>
      <dl>
        {facts.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
      </dl>
      <div aria-hidden className="project-ruler" data-ticks={scale ? '' : undefined} />
    </div>
  )
}
