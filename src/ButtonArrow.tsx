/** The arrow of the primary button, as thick as every other line on the site. */
export default function ButtonArrow({ color = 'currentColor' }: { color?: string }) {
  return (
    <svg aria-hidden className="relative shrink-0 size-[12px]" viewBox="0 0 12 12" fill="none" stroke={color} style={{ strokeWidth: 'var(--line)' }} data-name="Icon">
      <path pathLength="1" d="M.7 11.3L11 1M2 1H11V10" />
    </svg>
  )
}
