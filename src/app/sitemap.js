const SITE_URL = 'https://www.notoriovs.com';

// Solo páginas indexables. El funnel (/survey, /thankyou, /mapa-de-numeros) y /receipt van con noindex.
export default function sitemap() {
  return [
    {url: `${SITE_URL}/`, changeFrequency: 'weekly', priority: 1},
    {url: `${SITE_URL}/terms-and-conditions`, lastModified: '2026-11-30', changeFrequency: 'yearly', priority: 0.3},
    {url: `${SITE_URL}/privacy-notice`, changeFrequency: 'yearly', priority: 0.3},
  ];
}
