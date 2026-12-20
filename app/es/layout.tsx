import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'NAKSH369® · Astrología védica, numerología y tarot',
  description: 'Lecturas de astrología védica, numerología, tarot y quiromancia desde Dubái, para todo el mundo.',
  alternates: { canonical: '/es', languages: { en: '/', hi: '/hi', ar: '/ar', es: '/es', fr: '/fr', de: '/de' } },
};
export default function L({ children }: { children: React.ReactNode }) { return <>{children}</>; }
