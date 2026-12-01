import HomeLanding from './home-landing';
import { info } from '../../../info';

// La landing vive en ./home-landing.js (client component). Este archivo es server
// para poder exportar metadata y el JSON-LD.

const SITE_URL = 'https://www.notoriovs.com';

export const metadata = {
  title: {absolute: 'Notoriovs Studio | Agencia de publicidad que genera oportunidades reales de venta'},
  description: 'Agencia de publicidad en Guadalajara enfocada en ventas. Filtramos a los curiosos para que te lleguen clientes potenciales con presupuesto, con un mínimo garantizado por escrito.',
  alternates: {canonical: '/'},
  openGraph: {
    siteName: 'Notoriovs Studio',
    locale: 'es_MX',
    type: 'website',
    url: '/',
    title: 'Agencia de publicidad que genera oportunidades reales de venta | Notoriovs Studio',
    description: 'Te garantizamos un mínimo de clientes potenciales con dinero y ganas de comprarte. Agenda tu sesión gratis.',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['ProfessionalService', 'Organization'],
      '@id': `${SITE_URL}/#organization`,
      name: info.companyName,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/images/NT-Logotype-H.png`,
      image: `${SITE_URL}/images/NT-Logotype-H.png`,
      description: 'Agencia de publicidad en Guadalajara enfocada en ventas. Genera oportunidades reales de venta: filtra a los curiosos para que los negocios reciban clientes potenciales con presupuesto, con un mínimo garantizado por escrito.',
      telephone: info.phoneNumber,
      email: info.email.sender,
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${info.address.address}, Col. ${info.address.col}`,
        postalCode: info.address.cp,
        addressLocality: info.address.city,
        addressRegion: info.address.state,
        addressCountry: 'MX',
      },
      areaServed: {'@type': 'Country', name: 'México'},
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
      sameAs: [
        `https://facebook.com/${info.social.facebook}`,
        `https://instagram.com/${info.social.instagram}`,
      ],
      founder: {'@id': `${SITE_URL}/#founder`},
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Servicios',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Pulso',
              serviceType: 'Generación de oportunidades de venta con publicidad digital',
              description: 'Armado y operación mensual de campañas de publicidad con filtro de prospectos, CRM y tablero en tiempo real. Incluye la Garantía de Prospectos Perfilados.',
              provider: {'@id': `${SITE_URL}/#organization`},
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Notoriovs 90',
              serviceType: 'Generación de oportunidades de venta con publicidad digital',
              description: 'Programa de 90 días para que tus anuncios dejen de traer curiosos y sepas cuánto te cuesta cada prospecto.',
              provider: {'@id': `${SITE_URL}/#organization`},
            },
          },
        ],
      },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#founder`,
      name: 'Fernando Méndez',
      jobTitle: 'Director General',
      image: `${SITE_URL}/images/fer-portrait.png`,
      worksFor: {'@id': `${SITE_URL}/#organization`},
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: info.companyName,
      inLanguage: 'es-MX',
      publisher: {'@id': `${SITE_URL}/#organization`},
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd).replace(/</g, '\\u003c')}}
      />
      <HomeLanding/>
    </>
  );
}
