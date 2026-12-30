export const portfolioOrigin = 'https://www.rafaelmatosdasilva.com'
const name = 'Rafael Matos da Silva'
const defaultShareImage = '5df39c262ce689fbdfd41f4708ea0972dfbbb965.jpg'
const defaultShareAlt = 'Rafael Matos da Silva - Freelance Design Systems and Brand Lead'

export const portfolioPages = {
  '/': [defaultShareAlt, 'Independent product and brand designer Rafael Matos da Silva. Explore selected work in product design, visual identity and design systems.', defaultShareImage, defaultShareAlt],
  '/osm-the-art-of-engineering': [`OSM · The Art of Engineering | ${name}`, 'A case study in visual identity and digital product design for OSM and its engineering software.', '9e9272d4109c2ec66ea67a3720e6841a79c1a627.jpg', 'OSM: The Art of Engineering'],
  '/eco-economia-online': [`ECO · Economia Online | ${name}`, 'A case study on the redesign of ECO, a Portuguese publication covering business and the economy.', '9a6542d4379681932f435e6e3f73c7e4107076b6.jpg', 'ECO Economia Online'],
  '/smartspanner': [`Smartspanner | ${name}`, 'Explore the rebrand and digital product design for Smartspanner, a maintenance management platform.', '801b820826a4cb1643788c87093e1f99dd648ad9.jpg', 'Smartspanner'],
  '/cpr-portuguese-resuscitation-council': [`Portuguese Resuscitation Council | ${name}`, 'Explore the branding and digital design work for the Portuguese Resuscitation Council.', 'c92212646eddfefd66757cda0afa77e8dc887c18.jpg', 'CPR Portuguese Council'],
  '/nebulae-software': [`Nebulae Software | ${name}`, 'A visual identity for a cloud consulting team, designed to work across proposals, pitch decks and marketing.', 'd99d25745b2ba0e7b004306131340603d9355426.jpg', 'Nebulae Software'],
  '/slagen-and-zonen': [`Slägen & Zonen | ${name}`, 'Explore the visual identity and brand design for Slägen & Zonen.', '800542e268348781988b02a9d635298beb12f2b0.jpg', 'Slägen & Zonen'],
  '/wisecrop': [`Wisecrop | ${name}`, 'A product design case study for Wisecrop, a digital platform for farm management.', defaultShareImage, 'Wisecrop'],
  '/design-system-toolkit': [`Design System Toolkit | ${name}`, 'Explore Rafael Matos da Silva’s Design System Toolkit case study.', defaultShareImage, defaultShareAlt],
  '/book-a-session': [`Book a session | ${name}`, 'Book a conversation with Rafael about your ideas, projects, goals or questions. Choose a time that works for you.', '9a45fa55079640b1c608b53bf27ef97868b1fe5c.jpg', 'Book a session with Rafael Matos da Silva'],
} as const

export function portfolioPageFor(path: string) {
  const route = (path.replace(/\/index\.html$/, '').replace(/\/+$/, '') || '/') as keyof typeof portfolioPages
  return Object.hasOwn(portfolioPages, route) ? route : null
}
