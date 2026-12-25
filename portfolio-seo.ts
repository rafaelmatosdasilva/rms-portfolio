export const portfolioOrigin = 'https://www.rafaelmatosdasilva.com'
const name = 'Rafael Matos da Silva'
const defaultShareImage = '2c40873170fa5b3b335cc01bc43489c384267940.png'
const defaultShareAlt = 'Rafael Matos da Silva - Freelance Design Systems Architect and Brand Identity Lead'
const ecoShareImage = '716377808ba128317f1603f98b50821d794f3e06.png'

export const portfolioPages = {
  '/': [name, 'Independent product and brand designer Rafael Matos da Silva. Explore selected work in product design, visual identity and design systems.', defaultShareImage, defaultShareAlt],
  '/osm-the-art-of-engineering': [`OSM · The Art of Engineering | ${name}`, 'A case study in visual identity and digital product design for OSM and its engineering software.', ecoShareImage, 'OSM: The Art of Engineering'],
  '/eco-economia-online': [`ECO · Economia Online | ${name}`, 'A case study on the redesign of ECO, a Portuguese publication covering business and the economy.', ecoShareImage, 'ECO Economia Online'],
  '/smartspanner': [`Smartspanner | ${name}`, 'Explore the rebrand and digital product design for Smartspanner, a maintenance management platform.', '239797c2a252730feddd5aaf20601938d5009946.png', 'Smartspanner'],
  '/cpr-portuguese-resuscitation-council': [`Portuguese Resuscitation Council | ${name}`, 'Explore the branding and digital design work for the Portuguese Resuscitation Council.', '50162a900e1bcc45ad981c9d9738150a548b98db.png', 'CPR Portuguese Council'],
  '/nebulae-software': [`Nebulae Software | ${name}`, 'A visual identity for a cloud consulting team, designed to work across proposals, pitch decks and marketing.', '031492e7e489b32c47b10ff37575847634b87d7d.png', 'Nebulae Software'],
  '/slagen-and-zonen': [`Slägen & Zonen | ${name}`, 'Explore the visual identity and brand design for Slägen & Zonen.', 'a12ff718dde85fe891de468ee07dd7da5648ef6c.png', 'Slägen & Zonen'],
  '/wisecrop': [`Wisecrop | ${name}`, 'A product design case study for Wisecrop, a digital platform for farm management.', defaultShareImage, 'Wisecrop'],
  '/design-system-toolkit': [`Design System Toolkit | ${name}`, 'Explore Rafael Matos da Silva’s Design System Toolkit case study.', defaultShareImage, defaultShareAlt],
  '/book-a-session': [`Book a session | ${name}`, 'Book a conversation with Rafael about your ideas, projects, goals or questions. Choose a time that works for you.', 'c937e6d6cb6bbb3385998416d7ff5933f3b1d335.png', 'Book a session with Rafael Matos da Silva'],
} as const

export function portfolioPageFor(path: string) {
  const route = (path.replace(/\/index\.html$/, '').replace(/\/+$/, '') || '/') as keyof typeof portfolioPages
  return Object.hasOwn(portfolioPages, route) ? route : null
}
