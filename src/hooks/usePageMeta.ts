import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { absoluteUrl } from '../utils/siteUrl';

interface PageMetaOptions {
  title: string;
  description?: string;
  /** URL absolue de l'image de partage (défaut : portrait Home). */
  image?: string;
}

const BASE_TITLE = 'Arthur Cuvillon — Portfolio';
const BASE_DESCRIPTION =
  "Portfolio d'Arthur Cuvillon — Développeur créatif, IMAC ESIEE Paris. Projets web, mobile, WebGL, court-métrages et communication.";
const DEFAULT_IMAGE = absoluteUrl('/images/acw.webp');

export function usePageMeta({
  title,
  description,
  image,
}: PageMetaOptions): void {
  const location = useLocation();

  useEffect(() => {
    const fullTitle = title === BASE_TITLE ? title : `${title} — ${BASE_TITLE}`;
    document.title = fullTitle;

    const desc = description ?? BASE_DESCRIPTION;
    const img = image ?? DEFAULT_IMAGE;
    // og:url suit la route courante (pathname sans le basename /portfolio/,
    // reconstitué via SITE_URL).
    const pageUrl = absoluteUrl(location.pathname);

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', desc);
    setMeta('meta[property="og:title"]', fullTitle);
    setMeta('meta[property="og:description"]', desc);
    setMeta('meta[property="og:image"]', img);
    setMeta('meta[property="og:url"]', pageUrl);
    setMeta('meta[name="twitter:title"]', fullTitle);
    setMeta('meta[name="twitter:description"]', desc);
    setMeta('meta[name="twitter:image"]', img);

    return () => {
      document.title = BASE_TITLE;
      setMeta('meta[name="description"]', BASE_DESCRIPTION);
      setMeta('meta[property="og:title"]', BASE_TITLE);
      setMeta('meta[property="og:description"]', BASE_DESCRIPTION);
      setMeta('meta[property="og:image"]', DEFAULT_IMAGE);
      setMeta('meta[property="og:url"]', absoluteUrl('/'));
      setMeta('meta[name="twitter:title"]', BASE_TITLE);
      setMeta('meta[name="twitter:description"]', BASE_DESCRIPTION);
      setMeta('meta[name="twitter:image"]', DEFAULT_IMAGE);
    };
  }, [title, description, image, location.pathname]);
}
