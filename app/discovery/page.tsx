import type { Metadata } from 'next';
import Discovery from '@/components/Discovery';

export const metadata: Metadata = {
  title: 'MOMENT Discovery · free 3-minute self-check · NAKSH369',
  description: 'A free 3-minute self-check for founders and professionals from NAKSH369: rate your Mindset, Objectives, Market, Execution, Navigation and Technology, and see your strongest area, the area to explore first and one action straight away. No birth details.',
  alternates: { canonical: '/discovery' },
};

export default function DiscoveryPage() { return <Discovery />; }
