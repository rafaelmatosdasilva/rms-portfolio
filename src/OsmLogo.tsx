import { useId } from 'react'

/** The centre lines of the logo, on the 1920 by 1080 frame of the brand artwork. Drawn 22px wide with round ends. */
const lines = [
  'M544 370.3A171 174.5 0 1 0 722.9 641.3H1066',
  'M745.4 600A171 174.5 0 0 0 583.5 365.5V433.5A105 106.5 0 1 0 624.4 441.6',
  'M1071.7 369.7H895.3A98.3 102 0 0 0 895.3 573.7H985',
  'M803.2 437.8H1124.3A67 68 0 0 1 1191.3 369.7L1277.3 467.3L1366.3 370V680A33 33.2 0 0 0 1432.3 680V437C1432.3 405 1423 380 1407.3 370',
  'M884.7 505.5H973A98.7 101.9 0 0 1 973 709.3H797',
  'M1124 479.7V680A33.4 33.2 0 0 0 1190.8 680V470.8L1277.3 565.3L1324.7 515.6',
]

const logo = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' } as const

function Registered() {
  return (
    <g {...logo} stroke="#fff">
      <circle cx="1510.4" cy="421.2" r="25.2" strokeWidth="9.4" />
      <path d="M1505.3 429.5V413.2H1511A4.9 4.9 0 0 1 1511 423H1505.3M1511.5 423L1516.2 429.5" strokeWidth="5.6" />
    </g>
  )
}

/** How the logo is drawn: its outline, the grid it sits on and the circles behind its curves. */
export function OsmLogoConstruction() {
  const id = useId()
  return (
    <svg aria-hidden className="absolute inset-0 size-full" viewBox="0 0 1920 1080">
      <linearGradient id={`${id}fade`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="1080">
        <stop offset="0" stopColor="#fff" stopOpacity="0" />
        <stop offset=".34" stopColor="#fff" />
        <stop offset=".66" stopColor="#fff" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      <mask id={`${id}outline`} maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080">
        <rect width="1920" height="1080" fill="#fff" />
        {lines.map(d => <path key={d} d={d} {...logo} stroke="#000" strokeWidth="12.4" />)}
      </mask>
      <path d="M0 369.5H1920M0 371.5H1920M0 438.5H1920M0 506H1920M0 573.5H1920M0 640.5H1920M0 709.5H1920M0 711.5H1920" stroke="#fff" strokeOpacity=".2" />
      <g fill={`url(#${id}fade)`} opacity=".24">
        {[412, 479, 583, 688, 755, 785.5, 873, 895, 972.5, 994.5, 1083, 1124, 1191, 1277, 1366, 1432].map(x => <rect key={x} x={x} width="1.2" height="1080" />)}
      </g>
      <g fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1.4" strokeDasharray="8 8">
        <ellipse cx="583.5" cy="540" rx="104.5" ry="107" />
        <ellipse cx="895.3" cy="472.5" rx="99" ry="101" />
        <ellipse cx="973" cy="607.5" rx="99" ry="101.5" />
        <circle cx="1191.5" cy="438.5" r="67.5" />
        <circle cx="1355" cy="428" r="77.7" />
        <circle cx="1157.4" cy="674.5" r="34" />
        <circle cx="1399.3" cy="674.5" r="34" />
      </g>
      <g mask={`url(#${id}outline)`}>{lines.map(d => <path key={d} d={d} {...logo} stroke="#fff" strokeWidth="22" />)}</g>
      <Registered />
    </svg>
  )
}

/** The finished logo, in the same place. */
export function OsmLogoFinished() {
  return (
    <svg aria-hidden className="absolute inset-0 size-full" viewBox="0 0 1920 1080">
      {lines.map(d => <path key={d} d={d} {...logo} stroke="#fff" strokeWidth="22" />)}
      <Registered />
    </svg>
  )
}
