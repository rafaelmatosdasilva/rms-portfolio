import type { ReactNode } from 'react'

const flags: Record<string, { country: string; drawing: ReactNode }> = {
  pt: { country: 'Portugal', drawing: <><path fill="#c8372d" d="M0 0h20v14H0z" /><path fill="#1f7a4d" d="M0 0h8v14H0z" /><circle cx="8" cy="7" r="3" fill="#f3c93c" /><path fill="#fff" stroke="#c8372d" d="M6.6 5.5h2.8v1.6a1.4 1.4 0 0 1-2.8 0z" /></> },
  pk: { country: 'Pakistan', drawing: <><path fill="#1c6b43" d="M0 0h20v14H0z" /><path fill="#fff" d="M0 0h5v14H0z" /><path fill="#fff" d="M13.6 3.6a3.9 3.9 0 1 0 2.5 5 3.3 3.3 0 1 1-2.5-5z" /><circle cx="14.6" cy="5.4" r=".9" fill="#fff" /></> },
  de: { country: 'Germany', drawing: <><path fill="#2b2b2b" d="M0 0h20v5H0z" /><path fill="#d0392f" d="M0 4.67h20v4.67H0z" /><path fill="#f3c93c" d="M0 9.33h20V14H0z" /></> },
  in: { country: 'India', drawing: <><path fill="#f09a3e" d="M0 0h20v5H0z" /><path fill="#fff" d="M0 4.67h20v4.67H0z" /><path fill="#2b8a4b" d="M0 9.33h20V14H0z" /><circle cx="10" cy="7" r="1.5" fill="none" stroke="#2f4b9b" strokeWidth=".9" /></> },
  es: { country: 'Spain', drawing: <><path fill="#c8372d" d="M0 0h20v14H0z" /><path fill="#f3c93c" d="M0 3.5h20v7H0z" /></> },
  br: { country: 'Brazil', drawing: <><path fill="#2b8a4b" d="M0 0h20v14H0z" /><path fill="#f3c93c" d="M10 1.8 17.6 7 10 12.2 2.4 7z" /><circle cx="10" cy="7" r="2.7" fill="#2f4b9b" /></> },
}

/** A flag drawn with few shapes, the same on every device. Flag emojis change with the system, and Windows shows only letters. */
export default function Flag({ code }: { code: keyof typeof flags }) {
  const { country, drawing } = flags[code]
  return (
    <svg role="img" aria-label={country} className="ml-[6px] inline-block h-[.78em] w-auto rounded-[2px] align-[-.04em]" viewBox="0 0 20 14">
      {drawing}
    </svg>
  )
}
