import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

const pixelsPerSecond = 50;
const Paused = createContext(false);

type SourceAttributes = {
  'data-node-id'?: string;
  'data-name'?: string;
};

export default function ProjectMarquee({ children, className = '', ...source }: SourceAttributes & {
  children: ReactNode;
  className?: string;
}) {
  const [paused, setPaused] = useState(false);

  return (
    <Paused.Provider value={paused}>
      <div data-name="Marquee" {...source} className={`relative ${className}`}>
        {children}
        <button
          type="button"
          aria-label={paused ? 'Play gallery animation' : 'Pause gallery animation'}
          onClick={() => setPaused(value => !value)}
          className="absolute top-2 right-2 z-10 grid size-11 cursor-pointer place-items-center rounded-full bg-[#111] text-white ring-1 ring-white/35 hover:bg-[#303030] motion-reduce:hidden"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
            {paused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h3v14H7zm7 0h3v14h-3z" />}
          </svg>
        </button>
      </div>
    </Paused.Provider>
  );
}

export function MarqueeRow({ children, direction, itemClassName, ...source }: SourceAttributes & {
  children: ReactNode;
  direction: 'left' | 'right';
  itemClassName: string;
}) {
  const paused = useContext(Paused);
  const viewport = useRef<HTMLDivElement>(null);
  const sequence = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState({ width: 0, copies: 1 });

  useEffect(() => {
    const windowElement = viewport.current;
    const sequenceElement = sequence.current;
    if (!windowElement || !sequenceElement) return;

    const measure = () => {
      const viewportWidth = windowElement.clientWidth;
      const width = sequenceElement.getBoundingClientRect().width;
      if (!viewportWidth || !width) return;
      const copies = Math.ceil(viewportWidth / width) + 1;
      setLayout(previous => previous.width === width && previous.copies === copies ? previous : { width, copies });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(windowElement);
    observer.observe(sequenceElement);
    return () => observer.disconnect();
  }, []);

  const motion = layout.width ? {
    '--marquee-distance': `${layout.width}px`,
    '--marquee-duration': `${layout.width / pixelsPerSecond}s`,
    '--marquee-direction': direction === 'right' ? 'reverse' : 'normal',
  } as CSSProperties : undefined;
  const sequenceClass = `flex w-max shrink-0 items-center ${itemClassName}`;

  return (
    <div
      {...source}
      ref={viewport}
      className="group/marquee relative w-full shrink-0 overflow-x-clip focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white motion-reduce:overflow-x-auto"
      data-marquee-direction={direction}
      tabIndex={0}
      role="group"
      aria-label={direction === 'left' ? 'Gallery, first row' : 'Gallery, second row'}
    >
      <div
        className="flex w-max group-focus-within/marquee:[animation-play-state:paused]"
        data-marquee-track={layout.width ? direction : undefined}
        data-paused={paused || undefined}
        style={motion}
      >
        <div ref={sequence} className={sequenceClass}>{children}</div>
        {Array.from({ length: layout.copies - 1 }, (_, index) => (
          <div key={index} className={`${sequenceClass} motion-reduce:hidden`} aria-hidden="true" inert>
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectImageMarquee({ rows }: { rows: readonly [readonly string[], readonly string[]] }) {
  return (
    <ProjectMarquee className="flex w-full flex-col gap-4 pt-2 pb-6 min-[720px]:gap-6 min-[1140px]:gap-8 min-[1140px]:py-8">
      {rows.map((images, row) => (
        <MarqueeRow key={row} direction={row === 0 ? 'left' : 'right'} data-name="MarqueeImage" itemClassName="gap-4 pl-4 min-[720px]:gap-6 min-[720px]:pl-6 min-[1140px]:gap-8 min-[1140px]:pl-8">
          {images.map((src, index) => (
            <img
              key={src}
              src={src}
              alt=""
              loading="lazy"
              className={`h-[140px] shrink-0 rounded-lg object-cover opacity-88 min-[720px]:h-[156px] min-[720px]:rounded-2xl min-[1140px]:h-[252px] min-[1680px]:h-[284px] ${index % 2 === 0 ? 'aspect-video' : 'aspect-square'}`}
            />
          ))}
        </MarqueeRow>
      ))}
    </ProjectMarquee>
  );
}
