import { lazy, Suspense, useEffect } from 'react';
import { portfolioPages } from '../portfolio-seo';
import { useCompactNavigation } from './compact-navigation';
import { currentPage } from './current-page';
import { usePageTransitions } from './page-transitions';
import SystemDetails from './SystemDetails';

const pages = {
  '/': () => import('./site-pages/home'),
  '/osm-the-art-of-engineering': () => import('./site-pages/osm-the-art-of-engineering'),
  '/eco-economia-online': () => import('./site-pages/eco-economia-online'),
  '/smartspanner': () => import('./site-pages/smartspanner'),
  '/cpr-portuguese-resuscitation-council': () => import('./site-pages/cpr-portuguese-resuscitation-council'),
  '/nebulae-software': () => import('./site-pages/nebulae-software'),
  '/slagen-and-zonen': () => import('./site-pages/slagen-and-zonen'),
  '/wisecrop': () => import('./site-pages/wisecrop'),
  '/design-system-toolkit': () => import('./site-pages/design-system-toolkit'),
  '/book-a-session': () => import('./site-pages/book-a-session'),
} satisfies Record<keyof typeof portfolioPages, () => Promise<{ default: React.ComponentType }>>;

type Path = keyof typeof pages;

const routes = Object.fromEntries(
  Object.entries(pages).map(([path, load]) => [path, lazy(load)]),
) as unknown as Record<Path, React.ComponentType>;

export default function App({ initialHome }: { initialHome?: React.ComponentType }) {
  const { path, Page } = usePageTransitions(pages, () => {
    const path = currentPage();
    return { path, Page: path === '/' && initialHome ? initialHome : path ? routes[path] : null };
  });
  const title = path ? portfolioPages[path][0] : 'Page not found | Rafael Matos da Silva';
  const isProject = Boolean(Page) && path !== '/' && path !== '/book-a-session';

  useCompactNavigation();

  useEffect(() => {
    document.title = title;
  }, [title]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[24px] focus:bg-white focus:px-4 focus:py-2.5 focus:font-['Manrope:Bold',sans-serif] focus:text-[15px] focus:font-bold focus:leading-5 focus:text-[#050505]"
      >
        Skip to main content
      </a>
      <div
        id="site-content"
        data-homepage={path === '/' || undefined}
        data-project-page={isProject || undefined}
        tabIndex={-1}
        onLoadCapture={({ target }) => {
          if (target instanceof HTMLImageElement) {
            delete target.dataset.imageUnavailable;
            target.dataset.imageLoaded = 'true';
          }
        }}
        onErrorCapture={({ target }) => {
          if (target instanceof HTMLImageElement) {
            delete target.dataset.imageLoaded;
            target.dataset.imageUnavailable = 'true';
          }
        }}
      >
        <Suspense fallback={null}>
          {Page ? <><Page />{isProject && <SystemDetails key={path} path={path!} />}</> : (
            <main id="main-content" tabIndex={-1} className="mx-auto flex min-h-screen outline-none max-w-lg flex-col items-start justify-center gap-5 px-6">
              <h1 className="text-3xl font-bold">Page not found</h1>
              <a href="/" className="inline-flex min-h-11 items-center underline underline-offset-4">Return home</a>
            </main>
          )}
        </Suspense>
      </div>
    </>
  );
}
