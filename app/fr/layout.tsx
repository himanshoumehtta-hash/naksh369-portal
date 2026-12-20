import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'NAKSH369® · Astrologie védique, numérologie et tarot',
  description: 'Lectures d’astrologie védique, de numérologie, de tarot et de chiromancie depuis Dubaï, pour le monde entier.',
  alternates: { canonical: '/fr', languages: { en: '/', hi: '/hi', ar: '/ar', es: '/es', fr: '/fr', de: '/de' } },
};
export default function L({ children }: { children: React.ReactNode }) { return <>{children}</>; }
