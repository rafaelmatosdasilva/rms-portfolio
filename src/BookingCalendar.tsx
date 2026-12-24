const calendarUrl = 'https://rafaelmatosdasilva.github.io/rms-scheduler/embed.html?accent=FFF876&bg=ffffff&opacity=0.07';

export default function BookingCalendar(props: Record<`data-${string}`, string>) {
  return (
    <div {...props} className="relative size-full max-w-[1200px]">
      <iframe src={calendarUrl} title="Booking Calendar" className="block size-full border-0" />
      <a href={calendarUrl} target="_blank" rel="noopener noreferrer" className="absolute right-0 top-full inline-flex min-h-11 items-center px-2 text-sm text-[#fff876] underline underline-offset-4">
        Open calendar in a new tab
      </a>
    </div>
  );
}
