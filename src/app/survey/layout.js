import '@/styles/globals.scss';
import Header from '@/components/header';

export const metadata = {
  title: 'Cuestionario',
  robots: {index: false, follow: false},
};

export default function RootLayout({children}) {

  return (
    <>
      <Header/>
      <main className="flex-grow">{children}</main>
    </>
  );
}
