import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'NAKSH369® · التنجيم الفيدي وعلم الأرقام والتاروت',
  description: 'قراءات في التنجيم الفيدي وعلم الأرقام والتاروت وقراءة الكف من دبي، متاحة حول العالم.',
  alternates: { canonical: '/ar', languages: { en: '/', hi: '/hi', ar: '/ar', es: '/es', fr: '/fr', de: '/de' } },
};
export default function L({ children }: { children: React.ReactNode }) { return <>{children}</>; }
