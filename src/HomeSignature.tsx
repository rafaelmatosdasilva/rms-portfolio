import { useEffect, useRef, useState } from 'react'

const accents: Record<string, string> = {
  '/eco-economia-online': '#18d818',
  '/osm-the-art-of-engineering': '#ff4747',
  '/smartspanner': '#ffb92e',
  '/nebulae-software': '#f02da1',
  '/cpr-portuguese-resuscitation-council': '#ff4747',
  '/slagen-and-zonen': '#5295ff',
}

/**
 * Closes the home page with the name at full width, and keeps a booking button in
 * reach that takes the colour of the project on screen. The same colour is used for
 * selected text and focus rings (see index.css).
 */
export default function HomeSignature() {
  const ending = useRef<HTMLElement>(null)
  const [floating, setFloating] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    const cards = document.querySelectorAll<HTMLAnchorElement>('a[data-name="Case Study Card"]')
    // Only the thin line across the middle of the screen counts.
    const middle = new IntersectionObserver(entries => {
      for (const { isIntersecting, target } of entries) {
        if (isIntersecting) root.style.setProperty('--project-accent', accents[target.getAttribute('href')!])
      }
    }, { rootMargin: '-50% 0px -50% 0px' })
    cards.forEach(card => middle.observe(card))

    const update = () => {
      const started = cards[0].getBoundingClientRect().top < innerHeight / 2
      const ended = ending.current!.getBoundingClientRect().top < innerHeight - 120
      setFloating(started && !ended)
      if (!started) root.style.removeProperty('--project-accent')
    }
    update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    return () => {
      middle.disconnect()
      removeEventListener('scroll', update)
      removeEventListener('resize', update)
      root.style.removeProperty('--project-accent')
    }
  }, [])

  return (
    <>
      <footer ref={ending} className="home-ending">
        <p className="home-ending-role">Freelance Design Systems Architect<br />and Brand Identity Lead</p>
        <a className="accent-button" href="/book-a-session">Book a Session</a>
        <p className="home-ending-name"><span>Rafael</span> <span>Matos</span> <span>da Silva</span></p>
      </footer>
      <a className="accent-button floating-booking" href="/book-a-session" data-visible={floating} inert={!floating}>Book a Session</a>
    </>
  )
}
