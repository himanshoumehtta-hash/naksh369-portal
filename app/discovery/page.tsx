import type { Metadata } from 'next';
import Discovery from '@/components/Discovery';

export const metadata: Metadata = {
  title: 'MOMENT Discovery · free 5-minute self-check · NAKSH369',
  description: 'A free five-minute guided self-check from NAKSH369: score your Mindset, Objectives, Market, Execution, Navigation and Technology, and get three actions for this week. No birth details, and nothing is stored unless you choose to save your results.',
  alternates: { canonical: '/discovery' },
};

export default function DiscoveryPage() { return <Discovery />; }
