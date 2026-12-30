import { useEffect } from 'react'

/** On phones and tablets the Home button shrinks to its icon when scrolling down, and opens again on a slight scroll up (see index.css). */
export function useCompactNavigation() {
  useEffect(() => {
    let last = scrollY
    const update = () => {
      // Safari bounces past both ends of the page, which is not the visitor changing direction.
      const y = Math.min(Math.max(scrollY, 0), document.documentElement.scrollHeight - innerHeight)
      if (y > 24 && Math.abs(y - last) < 6) return
      document.documentElement.toggleAttribute('data-navigation-compact', y > 24 && y > last)
      last = y
    }
    addEventListener('scroll', update, { passive: true })
    return () => {
      removeEventListener('scroll', update)
      document.documentElement.removeAttribute('data-navigation-compact')
    }
  }, [])
}
