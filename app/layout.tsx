import type { Metadata } from 'next';
import './globals.css';
import ChatWidget from '@/components/ChatWidget';

export const metadata: Metadata = {
  title: 'NAKSH369® · Life & Growth Strategy with Himanshou Mehtta',
  description: 'NAKSH369 · Know Your Moment®. Himanshou Mehtta, Life & Growth Strategist: Vedic astrology, numerology and growth strategy, from Dubai, available worldwide. Verified Vedic charts, the KP system and the NAKSH Activation Framework™.',
  metadataBase: new URL('https://www.naksh369.com'),
  alternates: { canonical: '/', languages: { en: '/', hi: '/hi', ar: '/ar', es: '/es', fr: '/fr', de: '/de' } },
  openGraph: { title: 'NAKSH369® · Know Your Moment®', description: 'NAKSH369 · Know Your Moment®. Himanshou Mehtta, Life & Growth Strategist: Vedic astrology, numerology and growth strategy, from Dubai, available worldwide.', url: 'https://www.naksh369.com/', siteName: 'NAKSH369', type: 'website' },
  keywords: 'life and growth strategy, vedic astrology, numerology, decision timing, Himanshou Mehtta, naksh369',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}<ChatWidget /></body>
    </html>
  );
}
