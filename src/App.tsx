import { lazy, Suspense, useEffect, useState } from 'react';
import { PortfolioVideosPaused } from './PortfolioVideo';
import Home from './site-pages/home';

const routes = {
  '/': [Home, 'Rafael Matos da Silva'],
  '/osm-the-art-of-engineering': [lazy(() => import('./site-pages/osm-the-art-of-engineering')), 'OSM · The Art of Engineering'],
  '/eco-economia-online': [lazy(() => import('./site-pages/eco-economia-online')), 'ECO · Economia Online'],
  '/smartspanner': [lazy(() => import('./site-pages/smartspanner')), 'Smartspanner'],
  '/cpr-portuguese-resuscitation-council': [lazy(() => import('./site-pages/cpr-portuguese-resuscitation-council')), 'Portuguese Resuscitation Council'],
  '/nebulae-software': [lazy(() => import('./site-pages/nebulae-software')), 'Nebulae Software'],
  '/slagen-and-zonen': [lazy(() => import('./site-pages/slagen-and-zonen')), 'Slägen & Zonen'],
  '/wisecrop': [lazy(() => import('./site-pages/wisecrop')), 'Wisecrop'],
  '/design-system-toolkit': [lazy(() => import('./site-pages/design-system-toolkit')), 'Design System Toolkit'],
  '/book-a-session': [lazy(() => import('./site-pages/book-a-session')), 'Book a session with Rafael Matos da Silva'],
} as const;

export default function App() {
  const path = (window.location.pathname.replace(/\/+$/, '') || '/') as keyof typeof routes;
  const [Page, title] = Object.hasOwn(routes, path) ? routes[path] : [null, 'Page not found'];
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
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:min-h-11 focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:text-black motion-reduce:hidden"
        >
          {videosPaused ? 'Resume videos' : 'Pause videos'}
        </button>
      )}
      <div id="site-content" data-project-page={isProject || undefined} tabIndex={-1} onErrorCapture={(event) => {
        if (event.target instanceof HTMLImageElement) {
          event.target.alt ||= 'Image unavailable';
          event.target.dataset.imageUnavailable = 'true';
        }
      }}>
        <Suspense fallback={<p role="status" className="p-6">Loading page…</p>}>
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
