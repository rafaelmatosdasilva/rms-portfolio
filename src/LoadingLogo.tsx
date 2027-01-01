import { useId } from 'react';

/** The loading animation of the ECO logo, drawn as vectors. The two outer arcs turn around the ring at their own pace (see index.css).
    There is less room above it than below, so it is as close to the text before it as the logos of the other projects. */
export default function LoadingLogo({ label, className = '' }: { label: string; className?: string }) {
  const title = useId();
  return (
    <svg role="img" aria-labelledby={title} className={`loading-logo ${className}`} viewBox="0 84 1440 726">
      <title id={title}>{label}</title>
      <circle cx="700" cy="415.3" r="75" />
      <path d="M694.0 564.8A149.6 149.6 0 0 1 682.3 266.8" />
      <path d="M689.4 639.6A224.5 224.5 0 0 1 673.8 192.3" />
    </svg>
  );
}
