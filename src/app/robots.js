// /survey, /thankyou, /mapa-de-numeros y /receipt NO se bloquean aquí a propósito:
// llevan meta robots noindex, y si se bloquean, Google no puede leer ese noindex.
export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/'],
    },
    sitemap: 'https://www.notoriovs.com/sitemap.xml',
  };
}
