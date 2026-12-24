import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'NAKSH369 readings · Astrology, numerology, tarot and palmistry',
  description: 'NAKSH369 readings by Himanshou Mehtta: a free birth chart, a one-question Ask answered within 24 hours, Spark and the full Life Map Reading. Vedic astrology, numerology, tarot and palmistry, online worldwide.',
  alternates: { canonical: '/readings' },
};

export default function ReadingsLayout({ children }: { children: React.ReactNode }) { return children; }
