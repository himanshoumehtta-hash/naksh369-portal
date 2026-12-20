import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'NAKSH369® · قراءات التنجيم الفيدي وعلم الأرقام',
  description: 'قراءات في التنجيم الفيدي وعلم الأرقام يقدّمها هيمانشو ميهتا من دبي، متاحة حول العالم، بالإنجليزية أو بالعربية بدعم الترجمة.',
  alternates: { canonical: '/ar', languages: { en: '/', ar: '/ar' } },
};
export default function ArLayout({ children }: { children: React.ReactNode }) { return <>{children}</>; }
