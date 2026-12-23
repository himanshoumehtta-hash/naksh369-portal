import type { Metadata } from 'next';
import Script from 'next/script';
import './naksh-home.css';
import { HOME_HTML } from '@/components/gemini/markup';
import { premiumJsonLd } from '@/components/premium/jsonld';

export const metadata: Metadata = {
  title: 'NAKSH369® · Vedic timing advisory, personal readings and AI automation',
  description: 'Himanshou Mehtta is a Life & Growth Strategist and student of Vedic astrology in Dubai. Know your moment. Make better decisions. Build a better future. He helps executives, founders and families in Dubai, Singapore, Australia, London and the US time and plan their biggest decisions, then strategises and hand-holds while they lead the change. Free 20-minute fit call.',
  alternates: { canonical: '/', languages: { en: '/', hi: '/hi', ar: '/ar', es: '/es', fr: '/fr', de: '/de' } },
  openGraph: { title: 'NAKSH369® · Know Your Moment®', description: 'Vedic timing advisory for leaders and founders, personal readings, and AI automation, from Dubai.', url: 'https://www.naksh369.com/', siteName: 'NAKSH369', type: 'website', images: ['/images/naksh-astrolabe.jpg'] },
};

/** Structured data for the business only: the FAQ shown on this page is drawn by script. */
function homeJsonLd() {
  const ld = premiumJsonLd() as unknown as { '@graph': { '@type': string }[] };
  return { ...ld, '@graph': ld['@graph'].filter(n => n['@type'] !== 'FAQPage') };
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd()) }} />
      <div className="gx antialiased" dangerouslySetInnerHTML={{ __html: HOME_HTML }} />
      <Script src="https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js" strategy="afterInteractive" />
      <Script src="/naksh-home.js" strategy="afterInteractive" />
    </>
  );
}
