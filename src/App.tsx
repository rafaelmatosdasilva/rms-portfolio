import { lazy, Suspense, useEffect, useState } from 'react';
import { PortfolioVideosPaused } from './PortfolioVideo';
import { portfolioPageFor, portfolioPages } from '../portfolio-seo';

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

export default function App() {
  const path = portfolioPageFor(window.location.pathname);
  const Page = path ? routes[path] : null;
  const title = path ? portfolioPages[path][0] : 'Page not found | Rafael Matos da Silva';
  const isProject = Boolean(Page) && path !== '/' && path !== '/book-a-session';
  const [videosPaused, setVideosPaused] = useState(false);
  const hasVideos = path === '/' || (isProject && path !== '/nebulae-software');

  useEffect(() => {
    document.title = title;
  }, [title]);

  return (
    <PortfolioVideosPaused.Provider value={videosPaused}>
      <a href="#site-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:text-black">
        Skip to content
      </a>
      {hasVideos && (
        <button
          type="button"
          onClick={() => setVideosPaused(value => !value)}
          className="fixed right-4 bottom-4 z-40 min-h-11 cursor-pointer rounded-full border border-white/70 bg-[#141414] px-4 text-sm font-semibold text-white shadow-lg hover:bg-[#303030] motion-reduce:hidden"
        >
          {videosPaused ? 'Resume videos' : 'Pause videos'}
        </button>
      )}
      <div id="site-content" data-project-page={isProject || undefined} tabIndex={-1} onErrorCapture={(event) => {
        if (event.target instanceof HTMLImageElement && event.target.alt) {
          event.target.dataset.imageUnavailable = 'true';
        }
      }}>
        <Suspense fallback={null}>
          {Page ? <Page /> : (
            <main className="mx-auto flex min-h-screen max-w-lg flex-col items-start justify-center gap-5 px-6">
              <h1 className="text-3xl font-bold">Page not found</h1>
              <a href="/" className="inline-flex min-h-11 items-center underline underline-offset-4">Return home</a>
            </main>
          )}
        </Suspense>
      </div>
    </PortfolioVideosPaused.Provider>
  );
}
