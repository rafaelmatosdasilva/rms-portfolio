import { lazy, Suspense, useEffect } from 'react';
import { portfolioPages } from '../portfolio-seo';
import { currentPage } from './current-page';

const routes = {
  '/': lazy(() => import('./site-pages/home')),
  '/osm-the-art-of-engineering': lazy(() => import('./site-pages/osm-the-art-of-engineering')),
  '/eco-economia-online': lazy(() => import('./site-pages/eco-economia-online')),
  '/smartspanner': lazy(() => import('./site-pages/smartspanner')),
  '/cpr-portuguese-resuscitation-council': lazy(() => import('./site-pages/cpr-portuguese-resuscitation-council')),
  '/nebulae-software': lazy(() => import('./site-pages/nebulae-software')),
  '/slagen-and-zonen': lazy(() => import('./site-pages/slagen-and-zonen')),
  '/wisecrop': lazy(() => import('./site-pages/wisecrop')),
  '/design-system-toolkit': lazy(() => import('./site-pages/design-system-toolkit')),
  '/book-a-session': lazy(() => import('./site-pages/book-a-session')),
} satisfies Record<keyof typeof portfolioPages, React.ComponentType>;

export default function App({ initialHome }: { initialHome?: React.ComponentType }) {
  const path = currentPage();
  const Page = path === '/' && initialHome ? initialHome : path ? routes[path] : null;
  const title = path ? portfolioPages[path][0] : 'Page not found | Rafael Matos da Silva';
  const isProject = Boolean(Page) && path !== '/' && path !== '/book-a-session';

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
          {Page ? <Page /> : (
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
