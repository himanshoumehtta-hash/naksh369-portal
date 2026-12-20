import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'NAKSH369® · वैदिक ज्योतिष, अंकशास्त्र और टैरो',
  description: 'दुबई से वैदिक ज्योतिष, अंकशास्त्र, टैरो और हस्तरेखा रीडिंग, पूरी दुनिया के लिए।',
  alternates: { canonical: '/hi', languages: { en: '/', hi: '/hi', ar: '/ar', es: '/es', fr: '/fr', de: '/de' } },
};
export default function L({ children }: { children: React.ReactNode }) { return <>{children}</>; }
