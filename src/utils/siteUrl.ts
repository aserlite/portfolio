// URL absolue de production (GitHub Pages, base /portfolio/).
// Les metas de partage (og:image, og:url, twitter:image) et le sitemap
// exigent des URLs absolues — les chemins relatifs ne sont pas résolus
// par les scrapers.
export const SITE_URL = 'https://aserlite.github.io/portfolio';

export function absoluteUrl(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${clean}`;
}
