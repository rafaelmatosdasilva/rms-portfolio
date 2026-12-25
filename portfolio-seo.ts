export const portfolioOrigin = 'https://www.rafaelmatosdasilva.com'
const name = 'Rafael Matos da Silva'
const defaultShareImage = 'c937e6d6cb6bbb3385998416d7ff5933f3b1d335.png'

export const portfolioPages = {
  '/': [name, 'Independent product and brand designer Rafael Matos da Silva. Explore selected work in product design, visual identity and design systems.', defaultShareImage],
  '/osm-the-art-of-engineering': [`OSM · The Art of Engineering | ${name}`, 'A case study in visual identity and digital product design for OSM and its engineering software.', '8ece1421c3d562a398ef20b018ce2533a8bd5ad6.png'],
  '/eco-economia-online': [`ECO · Economia Online | ${name}`, 'A case study on the redesign of ECO, a Portuguese publication covering business and the economy.', '655c71f55c406937bb0c6247cf65677753e521db.png'],
  '/smartspanner': [`Smartspanner | ${name}`, 'Explore the rebrand and digital product design for Smartspanner, a maintenance management platform.', '7294dc824c53311bfe5e02c11c6814351a24f1ec.png'],
  '/cpr-portuguese-resuscitation-council': [`Portuguese Resuscitation Council | ${name}`, 'Explore the branding and digital design work for the Portuguese Resuscitation Council.', '77633a2f32d6ff413ec376130d38c32cfe8720e7.png'],
  '/nebulae-software': [`Nebulae Software | ${name}`, 'A visual identity for a cloud consulting team, designed to work across proposals, pitch decks and marketing.', '40901ab79f221b9b42fdaf93de11ecf7ec277950.png'],
  '/slagen-and-zonen': [`Slägen & Zonen | ${name}`, 'Explore the visual identity and brand design for Slägen & Zonen.', 'efee3d4b353eb8d08faa5db76237d1cd47f8d742.png'],
  '/wisecrop': [`Wisecrop | ${name}`, 'A product design case study for Wisecrop, a digital platform for farm management.', 'bafebfe0c0389078e7014f5c72a815f42f46497d.png'],
  '/design-system-toolkit': [`Design System Toolkit | ${name}`, 'Explore Rafael Matos da Silva’s Design System Toolkit case study.', 'f30590026561cb1775647391fe3efbfec14324dd.png'],
  '/book-a-session': [`Book a session | ${name}`, 'Book a conversation with Rafael about your ideas, projects, goals or questions. Choose a time that works for you.', 'f359db6ef7f75331929304f8fc08a3091815bed7.png'],
} as const

export function portfolioPageFor(path: string) {
  const route = (path.replace(/\/index\.html$/, '').replace(/\/+$/, '') || '/') as keyof typeof portfolioPages
  return Object.hasOwn(portfolioPages, route) ? route : null
}
