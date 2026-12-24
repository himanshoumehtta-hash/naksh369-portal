import type { Metadata } from 'next';
import Discovery from '@/components/Discovery';

export const metadata: Metadata = {
  title: 'MOMENT Discovery · free 5-minute self-check · NAKSH369',
  description: 'A free five-minute guided self-check from NAKSH369: score your Mindset, Objectives, Market, Execution, Navigation and Technology, and get three actions for this week. No birth details. Your name, email and WhatsApp are asked before your result, so a copy can reach you.',
  alternates: { canonical: '/discovery' },
};

export default function DiscoveryPage() { return <Discovery />; }
