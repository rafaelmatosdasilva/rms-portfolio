/** The address, the same one the calendar uses, and the file (in public) behind the two buttons below the calendar. */
const email = 'hello@rafaelmatosdasilva.com'
const cv = ''

/** A button without its address or file shows only in builds with VITE_DRAFTS, never on the public site. */
const drafts = import.meta.env.VITE_DRAFTS === '1'

const links = [
  { label: 'Send an Email', href: email && `mailto:${email}`, icon: 'M2 4H14V12.5H2ZM2 4.5L8 9L14 4.5' },
  { label: 'Download CV', href: cv, download: true, icon: 'M8 2V10.5M4.5 7L8 10.5L11.5 7M2.5 14H13.5' },
].filter(({ href }) => href || drafts)

/** Another way to get in touch, for who prefers not to book a meeting. */
export default function BookingContact() {
  if (!links.length) return null
  return (
    <div className="flex w-full flex-col items-center gap-[16px] px-[var(--page-margin)] pt-[40px] min-[720px]:flex-row min-[720px]:justify-center min-[720px]:gap-[24px]" data-name="Contact">
      <p className="font-['Manrope:Regular',sans-serif] font-[550] text-[15px] leading-[24px] text-[#ffffffb8] min-[1140px]:text-[16px]">Prefer to write first?</p>
      <div className="flex gap-[8px]">
        {links.map(({ label, href, download, icon }) => (
          <a key={label} href={href || undefined} download={download} className="flex h-[48px] items-center gap-[8px] whitespace-nowrap rounded-button-secondary bg-[#242424cc] px-[20px] font-['Manrope:Bold',sans-serif] text-[14px] leading-[20px] font-bold text-[#ffffffe0]" data-name="Button/Secondary">
            <svg aria-hidden="true" className="size-[16px] shrink-0" viewBox="0 0 16 16" fill="none" stroke="var(--session-color)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={icon} /></svg>
            {label}
          </a>
        ))}
      </div>
    </div>
  )
}
