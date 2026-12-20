import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'NAKSH369® · Vedische Astrologie, Numerologie und Tarot',
  description: 'Lesungen in vedischer Astrologie, Numerologie, Tarot und Handlesen aus Dubai, weltweit verfügbar.',
  alternates: { canonical: '/de', languages: { en: '/', hi: '/hi', ar: '/ar', es: '/es', fr: '/fr', de: '/de' } },
};
export default function L({ children }: { children: React.ReactNode }) { return <>{children}</>; }
