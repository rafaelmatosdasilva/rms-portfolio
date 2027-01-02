import { useId, type ReactNode } from 'react'

const red = '#d8453a', green = '#2c8f57', yellow = '#f5cf45', blue = '#3557a8', white = '#f5f5f5', black = '#3a3a3a'

/** Three bands, from top to bottom. */
const bands = (...colors: string[]) => colors.map((color, index) => <path key={index} fill={color} d={`M0 ${index * 4}h12v4H0z`} />)

const flags = {
  pt: { country: 'Portugal', drawing: <><path fill={red} d="M0 0h12v12H0z" /><path fill={green} d="M0 0h5v12H0z" /><circle cx="5" cy="6" r="2" fill={yellow} /></> },
  pk: { country: 'Pakistan', drawing: <><path fill={green} d="M0 0h12v12H0z" /><path fill={white} d="M0 0h3v12H0zM8.6 3.5a2.9 2.9 0 1 0 1.3 3.9 2.4 2.4 0 1 1-1.3-3.9z" /></> },
  de: { country: 'Germany', drawing: bands(black, red, yellow) },
  in: { country: 'India', drawing: <>{bands('#f09a3e', white, green)}<circle cx="6" cy="6" r="1.2" fill={blue} /></> },
  es: { country: 'Spain', drawing: <><path fill={red} d="M0 0h12v12H0z" /><path fill={yellow} d="M0 3h12v6H0z" /></> },
  br: { country: 'Brazil', drawing: <><path fill={green} d="M0 0h12v12H0z" /><path fill={yellow} d="M6 1.6 10.6 6 6 10.4 1.4 6z" /><circle cx="6" cy="6" r="1.8" fill={blue} /></> },
  fr: { country: 'France', drawing: <><path fill={white} d="M0 0h12v12H0z" /><path fill={blue} d="M0 0h4v12H0z" /><path fill={red} d="M8 0h4v12H8z" /></> },
  ca: { country: 'Canada', drawing: <><path fill={white} d="M0 0h12v12H0z" /><path fill={red} d="M0 0h2.6v12H0zM9.4 0H12v12H9.4zM6 2.6l.8 1.3.9-.4-.2 1.7 1.1-.5-.3 1 .6.4-1.7 1.5.1.6-1-.1v1.3h-.4V8.100l-1 .1.100-.6L3.100 6.100l.6-.4-.3-1 1.100.5-.2-1.700.9.4z" /></> },
  gb: { country: 'United Kingdom', drawing: <><path fill={blue} d="M0 0h12v12H0z" /><path stroke={white} strokeWidth="1.8" d="M0 0l12 12M12 0L0 12" /><path stroke={white} strokeWidth="3.6" d="M6 0v12M0 6h12" /><path stroke={red} strokeWidth="2" d="M6 0v12M0 6h12" /></> },
} satisfies Record<string, { country: string; drawing: ReactNode }>

/** A flag as a round symbol with few shapes, the same on every device. Flag emojis change with the system, and Windows shows only letters. */
export default function Flag({ code }: { code: keyof typeof flags }) {
  const id = useId()
  const { country, drawing } = flags[code]
  return (
    <svg role="img" aria-label={country} className="ml-[7px] inline-block size-[.84em] overflow-visible align-[-.07em]" viewBox="0 0 12 12">
      <clipPath id={id}><circle cx="6" cy="6" r="6" /></clipPath>
      <g clipPath={`url(#${id})`}>{drawing}</g>
    </svg>
  )
}
