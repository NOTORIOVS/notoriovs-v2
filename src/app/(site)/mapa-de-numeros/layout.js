// Downsell para leads no calificados (llegan desde /survey). No se indexa.
export const metadata = {
  title: 'Mapa de números',
  robots: {index: false, follow: false},
};

export default function MapaDeNumerosLayout({children}) {
  return children;
}
