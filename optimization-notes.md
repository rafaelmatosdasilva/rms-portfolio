# Portfolio launch and media checks

## Page loading

- `pnpm build` uses production React even if the workspace exports `NODE_ENV=development`. The Make preview build can still emit sourcemaps with `--mode development`.
- Manrope loads from one shared WOFF2 file with `font-display: swap`; the original TrueType file remains as a fallback. The WOFF2 retains the original glyph coverage and variable font axes.
- `responsive-images.json` lists the base widths per image hash, ending with the original width. Extra 480px and 960px WebP candidates in `public/assets/delivery/` are included where they save bytes over the next larger candidate. Below-the-fold page images use lazy loading and rendered-size hints where responsive candidates are available; homepage portrait and lead image preloads stay in place. Original media, animated images, and crops are unchanged.
- The built homepage includes the responsive intro and booking link in its initial HTML. The intro remains visible while the homepage bundle loads. With JavaScript off, the intro and a list of featured project links are still available.

## Compare videos

- Every original MP4 stays at `public/videos/<asset-id>.mp4`. The optimized copies are separate files in `public/videos/optimized/`. The source list in `src/portfolio-video-variants.json` enables only the copies that passed the size and quality checks.
- To compare on the site, open the same case study in two tabs and add `?videos=original` to the second tab’s URL. Reload both at the same viewport size and scroll to the same clip. Clips without an approved optimized copy use the original in both tabs. If a smaller copy fails to load, the player retries the original automatically.
- Approved copies save at least 10%, keep the encoded dimensions, sample aspect ratio and frame count unchanged, and match the original duration to within 25 ms. They scored at least 0.97 SSIM on frames sampled once per second. The site still uses the same poster and silent inline loop. These checks do not replace a human review of fine text or motion.

## Publish with indexing

- `pnpm build` keeps previews non-indexable. `pnpm build --mode public-site` opts into indexing for the final site at `https://www.rafaelmatosdasilva.com`. Figma Make’s public deploy script uses this mode; the preview deploy script still uses development mode. Do not use the public build for a second copy on another domain.
- Deploy the complete `dist` directory. Serve the generated route directories via their `index.html` files, and use `404.html` for missing paths where the host supports it. Check the homepage and a project URL directly after deploying; their initial HTML should contain distinct metadata and self-referencing canonicals.
- The public build generates `/sitemap.xml` and points to it from `/robots.txt`. Verify the deployment and submit the sitemap in Search Console after launch.

## Static asset caching

- Hosts that support `_headers` (such as Cloudflare Pages) use the included 30-day browser cache policy for `/assets/*` and `/site-brand/*`. Do not apply that policy to HTML, `/robots.txt`, or `/sitemap.xml`. Use new asset filenames when replacing long-cached media.
- If the host ignores `_headers` (including GitHub Pages), configure browser cache TTL at the CDN or hosting dashboard for those asset paths. For the live domain, check with `curl -I https://www.rafaelmatosdasilva.com/assets/responsive/655c71f55c406937bb0c6247cf65677753e521db-1280.webp`. The 10-second header reported by Lighthouse comes from hosting, not from the page code.
