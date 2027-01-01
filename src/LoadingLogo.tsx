import { useId } from 'react';

/** The rings of the symbol go on behind it, still and darker the further out they are, until the edges cut them, like an echo. */
const echoes = Array.from({ length: 12 }, (_, index) => ({ radius: 224.5 + 60 * (index + 1), opacity: .34 - .022 * index }))

/** The loading animation of the ECO logo, drawn as vectors. The two outer arcs turn around the ring at their own pace (see index.css). */
export default function LoadingLogo({ label, className = '' }: { label: string; className?: string }) {
  const title = useId();
  return (
    <svg role="img" aria-labelledby={title} className={`loading-logo ${className}`} viewBox="-20 92 1440 646" preserveAspectRatio="xMidYMid slice">
      <title id={title}>{label}</title>
      {/* They go out towards the picture below, which has the same background. */}
      <linearGradient id={`${title}-fade`} gradientUnits="userSpaceOnUse" x1="0" y1="480" x2="0" y2="738">
        <stop stopColor="var(--eco-primary)" />
        <stop offset="1" stopColor="var(--eco-primary)" stopOpacity="0" />
      </linearGradient>
      <g className="loading-echoes" stroke={`url(#${title}-fade)`}>{echoes.map(({ radius, opacity }) => <circle key={radius} cx="700" cy="415.3" r={radius} opacity={opacity} />)}</g>
      <circle cx="700" cy="415.3" r="75" />
      <path d="M694.0 564.8A149.6 149.6 0 0 1 682.3 266.8" />
      <path d="M689.4 639.6A224.5 224.5 0 0 1 673.8 192.3" />
    </svg>
  );
}
