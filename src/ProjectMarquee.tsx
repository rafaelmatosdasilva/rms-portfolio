import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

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

type Item = { x: number; width: number; height: number; radius: number };

/** The size, corner radius and spacing of the images in a row, as measured on the page. */
function MarqueeNotes({ items, length }: { items: Item[]; length: number }) {
  return (
    <div className="marquee-notes" aria-hidden="true">
      {items.map(({ x, width, height, radius }, index) => {
        const end = index ? items[index - 1].x + items[index - 1].width : items[items.length - 1].x + items[items.length - 1].width - length;
        return (
          <Fragment key={x}>
            <i style={{ left: x }} />
            <i style={{ left: x + width - 1 }} />
            <span style={{ left: (end + x) / 2 }}>{Math.round(x - end)}</span>
            <span style={{ left: x + width / 2 }}>{width > height * 1.2 ? `${Math.round(width)} × ${Math.round(height)}` : `radius ${radius}`}</span>
            <em style={{ left: x, width, height, '--r': `${radius}px` } as CSSProperties} />
          </Fragment>
        );
      })}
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
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    const windowElement = viewport.current;
    const sequenceElement = sequence.current;
    if (!windowElement || !sequenceElement) return;

    const measure = () => {
      const viewportWidth = windowElement.clientWidth;
      const width = sequenceElement.getBoundingClientRect().width;
      if (!viewportWidth || !width) return;
      const start = sequenceElement.getBoundingClientRect().left;
      setItems(Array.from(sequenceElement.querySelectorAll<HTMLElement>(':scope > [data-name="Img"]'), item => {
        const box = item.getBoundingClientRect();
        return { x: box.left - start, width: box.width, height: box.height, radius: parseFloat(getComputedStyle(item).borderTopLeftRadius) || 0 };
      }));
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
  const notes = items.length > 0 && <MarqueeNotes items={items} length={layout.width} />;
  const sequenceClass = `relative flex w-max shrink-0 items-center ${itemClassName}`;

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
          <div ref={sequence} className={sequenceClass}>{children}{notes}</div>
          {Array.from({ length: layout.copies - 1 }, (_, index) => (
            <div key={index} className={`${sequenceClass} motion-reduce:hidden`} aria-hidden="true" inert>
              {children}
              {notes}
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
