import { renderToStaticMarkup } from 'react-dom/server';
import { portfolioPages } from '../portfolio-seo';
import { HomepageIntro } from './site-pages/home';

const featuredProjects = [
  '/eco-economia-online',
  '/osm-the-art-of-engineering',
  '/smartspanner',
  '/nebulae-software',
  '/cpr-portuguese-resuscitation-council',
  '/slagen-and-zonen',
  '/wisecrop',
] as const;

export function renderHomepage() {
  const intro = renderToStaticMarkup(<HomepageIntro />)
    .replace(/<link\b[^>]*\brel="preload"[^>]*>/g, '')
    // The photo fades in as soon as it loads, before React is ready. HomeHeader continues the same fade.
    .replace('data-name="Picture"', `$& onload="window.portraitShown=performance.now();this.closest('button').dataset.shown=''"`);
  const projects = renderToStaticMarkup(
    <noscript>
      <main className="mx-auto max-w-3xl px-4 pb-12">
        <h2 className="text-xl font-bold">Selected projects</h2>
        <ul className="mt-3">
          {featuredProjects.map(route => (
            <li key={route}><a className="inline-flex min-h-11 items-center underline" href={route}>{portfolioPages[route][0].split(' | ')[0]}</a></li>
          ))}
        </ul>
      </main>
    </noscript>,
  );
  return `<div data-prerendered-home>${intro}${projects}</div>`;
}
