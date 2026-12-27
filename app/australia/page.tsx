import type { Metadata } from 'next';
import '../premium.css';
import PremiumPage from '@/components/premium/PremiumPage';
import { premiumJsonLd } from '@/components/premium/jsonld';
import { marketBySlug, REGION_ALTERNATES } from '@/lib/premium';

const m = marketBySlug('australia')!;
export const metadata: Metadata = {
  title: `NAKSH369 Private Advisory · ${m.place}`,
  description: `${m.intro} Online sessions in ${m.tz}, fees in ${m.cur}, and a free 20-minute fit call.`,
  alternates: { canonical: '/australia', languages: REGION_ALTERNATES },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(premiumJsonLd(m)) }} />
      <PremiumPage market={m} />
    </>
  );
}
