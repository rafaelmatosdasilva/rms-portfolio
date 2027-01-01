import { useEffect, useRef, useState } from 'react';
import { sessionColors } from './session-color';

const calendarOrigin = 'https://rafaelmatosdasilva.github.io';
// fill=0 lets the calendar take the height of its content, which it reports back.
const calendarUrl = () => `${calendarOrigin}/rms-scheduler/embed.html?accent=${sessionColors().main.slice(1).toUpperCase()}&bg=ffffff&opacity=0.07&fill=0`;

const trackedSteps: Record<string, string> = {
  time_selected: 'Booking time selected',
  booked: 'Booking completed',
  load_failed: 'Booking calendar failed to load',
};

declare global {
  interface Window {
    umami?: { track: (event: string, data?: Record<string, string>) => void };
  }
}

export default function BookingCalendar({ initialHeight, ...props }: { initialHeight: number } & Record<`data-${string}`, string>) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(initialHeight);
  const [url] = useState(calendarUrl);

  useEffect(() => {
    const onMessage = ({ origin, source, data }: MessageEvent) => {
      if (origin !== calendarOrigin || !source || source !== frame.current?.contentWindow) return;
      if (data?.type === 'rmssch:height' && data.height > 0) setHeight(data.height);
      if (data?.type !== 'rmssch:step') return;
      // Steps differ in height, so a visitor who scrolled down could end up below the calendar.
      if (data.step !== 'load_failed' && frame.current.getBoundingClientRect().top < 0) {
        frame.current.scrollIntoView({ block: 'start' });
      }
      if (Object.hasOwn(trackedSteps, data.step)) {
        window.umami?.track(trackedSteps[data.step], { session: String(data.session) });
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  return (
    <div {...props} data-booking-frame className="relative isolate w-full max-w-[1200px]" style={{ height }}>
      <iframe ref={frame} src={url} title="Booking Calendar" loading="lazy" className="block size-full scroll-mt-[104px] border-0" />
    </div>
  );
}
