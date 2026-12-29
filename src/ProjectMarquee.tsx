import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

const pixelsPerSecond = 50;

type SourceAttributes = {
  'data-node-id'?: string;
  'data-name'?: string;
};

export default function ProjectMarquee({ children, className = '', ...source }: SourceAttributes & {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div data-name="Marquee" {...source} className={`relative ${className}`}>
      {children}
    </div>
  );
}

export function MarqueeRow({ children, direction, itemClassName, ...source }: SourceAttributes & {
  children: ReactNode;
  direction: 'left' | 'right';
  itemClassName: string;
}) {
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
    <div className="relative isolate w-full shrink-0" data-marquee-frame>
      <div
        {...source}
        ref={viewport}
        className="group/marquee relative w-full overflow-x-clip focus-visible:outline-transparent motion-reduce:overflow-x-auto"
        data-marquee-direction={direction}
        tabIndex={0}
        role="group"
        aria-label={direction === 'left' ? 'Gallery, first row' : 'Gallery, second row'}
      >
        <div
          className="flex w-max group-focus-within/marquee:[animation-play-state:paused]"
          data-marquee-track={layout.width ? direction : undefined}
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
