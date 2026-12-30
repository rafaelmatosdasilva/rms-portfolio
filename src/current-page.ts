import { portfolioPageFor } from '../portfolio-seo';

// Tools such as WAVE or page translators show a copy of a page at their own
// address. There, the canonical link in the page says which one it is.
export function currentPage() {
  const page = portfolioPageFor(location.pathname);
  if (page) return page;
  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) return null;
  const { origin, pathname } = new URL(canonical.href);
  return origin === location.origin ? null : portfolioPageFor(pathname);
}
