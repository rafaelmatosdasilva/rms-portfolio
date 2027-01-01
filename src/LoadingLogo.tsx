import { useId, type CSSProperties } from 'react';

/** The distance between the rings of the logo. */
const step = 74.8
/** How much of each ring shows, from the one that leaves the logo to the last one. */
const fades = [0, .4, .3, .21, .14, .08, .03, 0]
/** The echo of the logo. Every ring goes on where the next one was, so together they keep moving out. */
const echoes = fades.slice(1).map((faded, index) => ({ from: 224.5 + step * index, to: 224.5 + step * (index + 1), shown: fades[index], faded }))

/** The loading animation of the ECO logo, drawn as vectors. The two outer arcs turn around the ring at their own pace (see index.css). */
export default function LoadingLogo({ label, className = '' }: { label: string; className?: string }) {
  const title = useId();
  return (
    <svg role="img" aria-labelledby={title} className={`loading-logo ${className}`} viewBox="-20 10 1440 686" preserveAspectRatio="xMidYMid slice">
      <title id={title}>{label}</title>
      {/* They go out towards the picture below, which has the same background. */}
      <linearGradient id={`${title}-fade`} gradientUnits="userSpaceOnUse" x1="0" y1="480" x2="0" y2="696">
        <stop stopColor="var(--eco-primary)" />
        <stop offset="1" stopColor="var(--eco-primary)" stopOpacity="0" />
      </linearGradient>
      <g className="loading-echoes" stroke={`url(#${title}-fade)`}>{echoes.map(({ from, to, shown, faded }) => <circle key={from} cx="700" cy="415.3" r={from} opacity={shown} style={{ '--from': `${from}px`, '--to': `${to}px`, '--shown': shown, '--faded': faded } as CSSProperties} />)}</g>
      <circle cx="700" cy="415.3" r="75" />
      <path d="M694.0 564.8A149.6 149.6 0 0 1 682.3 266.8" />
      <path d="M689.4 639.6A224.5 224.5 0 0 1 673.8 192.3" />
    </svg>
  );
}
