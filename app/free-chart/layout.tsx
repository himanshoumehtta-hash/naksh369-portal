import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free Vedic birth chart and numerology · NAKSH369',
  description: 'Enter your date, time and place of birth for a free Vedic (Lahiri) birth chart: Lagna, Moon sign, nakshatra, current dasha, and your birth and destiny numbers. Then book a reading with NAKSH369.',
  alternates: { canonical: '/free-chart' },
  openGraph: { title: 'Free Vedic birth chart · NAKSH369', description: 'Your Lagna, Moon sign, nakshatra, current dasha and numerology numbers, worked out free.', url: 'https://www.naksh369.com/free-chart', siteName: 'NAKSH369', type: 'website' },
};

export default function FreeChartLayout({ children }: { children: React.ReactNode }) {
  return children;
}
