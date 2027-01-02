import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free face and palm reading, instant · NAKSH369',
  description: 'Add a palm photo, a face photo or both and get a free palmistry and face reading straight away. Your photos are read in your own browser and never uploaded or stored.',
  alternates: { canonical: '/tools/palm-face-reading' },
  openGraph: { title: 'Free instant face and palm reading · NAKSH369', description: 'Traditional palmistry and Samudrika Shastra, read on your own device. Photos never leave your phone.', url: 'https://www.naksh369.com/tools/palm-face-reading', siteName: 'NAKSH369', type: 'website' },
};

export default function PalmFaceLayout({ children }: { children: React.ReactNode }) {
  return children;
}
