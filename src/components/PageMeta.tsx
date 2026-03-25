import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface PageMetaProps {
  title: string;
  description: string;
  ogImage?: string;
}

const BASE_URL = 'https://peakvalleyaerials.com';
const SITE_NAME = 'Peak Valley Aerials';
const DEFAULT_OG = `${BASE_URL}/og-image.jpg`;

const PageMeta = ({ title, description, ogImage }: PageMetaProps) => {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
    document.title = fullTitle;

    const set = (attr: string, key: string, content: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.content = content;
    };

    const url = `${BASE_URL}${pathname}`;
    const img = ogImage || DEFAULT_OG;

    set('name', 'description', description);
    set('property', 'og:title', fullTitle);
    set('property', 'og:description', description);
    set('property', 'og:url', url);
    set('property', 'og:image', img);
    set('name', 'twitter:title', fullTitle);
    set('name', 'twitter:description', description);
    set('name', 'twitter:image', img);

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    return () => {
      document.title = `${SITE_NAME} - Professional Drone & Aerial Photography in Houston, Texas`;
    };
  }, [title, description, ogImage, pathname]);

  return null;
};

export default PageMeta;
