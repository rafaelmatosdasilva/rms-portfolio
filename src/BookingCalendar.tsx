const calendarUrl = 'https://rafaelmatosdasilva.github.io/rms-scheduler/embed.html?accent=FFF876&bg=ffffff&opacity=0.07';

export default function BookingCalendar(props: Record<`data-${string}`, string>) {
  return (
    <div {...props} data-booking-frame className="relative isolate size-full max-w-[1200px]">
      <iframe src={calendarUrl} title="Booking Calendar" loading="lazy" className="block size-full border-0" />
    </div>
  );
}
