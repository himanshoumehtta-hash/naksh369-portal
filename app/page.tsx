import type { Metadata } from 'next';
import './premium.css';
import PremiumPage from '@/components/premium/PremiumPage';
import { premiumJsonLd } from '@/components/premium/jsonld';

export const metadata: Metadata = {
  title: 'NAKSH369 · Vedic astrology advisory for leaders and founders',
  description: 'Himanshou Mehtta is a Vedic astrologer and numerologist who advises senior leaders, founders and families in Dubai, Singapore, Australia, London and the US on the timing of career and business decisions. Free 20-minute fit call.',
  alternates: { canonical: '/', languages: { en: '/', hi: '/hi', ar: '/ar', es: '/es', fr: '/fr', de: '/de' } },
  openGraph: { title: 'NAKSH369 Private Advisory', description: 'Vedic astrology advice on decision timing for senior leaders, founders and families, online in your time zone.', url: 'https://www.naksh369.com/', siteName: 'NAKSH369', type: 'website' },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(premiumJsonLd()) }} />
      <PremiumPage />
    </>
  );
}
