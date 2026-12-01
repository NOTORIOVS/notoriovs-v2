import '@/styles/globals.scss';
import { SCROLL_GUARD } from '@/lib/scroll-guard';
import TrackingAnalytics from '@/components/trackingAnalytics';

export const metadata = {
  metadataBase: new URL('https://www.notoriovs.com'),
  title: {
    default: 'Agencia de publicidad que genera oportunidades reales de venta | Notoriovs Studio',
    template: '%s | Notoriovs Studio',
  },
  description: 'Agencia de publicidad en Guadalajara enfocada en ventas: filtramos a los curiosos para que te lleguen clientes potenciales con presupuesto.',
  openGraph: {
    siteName: 'Notoriovs Studio',
    locale: 'es_MX',
    type: 'website',
  },
};

export default function RootLayout({children}) {

  return (
    <html lang="es-MX">
    <head>
      <TrackingAnalytics />
      {/* eslint-disable-next-line @next/next/no-sync-scripts */}
      <script src="/typetura.js" type="text/javascript" />
      <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet"/>
      <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1"/>
      {/*<title>{metadata.title}</title>*/}
    </head>
    <body>
      <script dangerouslySetInnerHTML={{ __html: SCROLL_GUARD }} />
      {children}
    </body>
    </html>
  );
}
