import type { Metadata } from 'next';
import SelfCheck from '@/components/SelfCheck';

export const metadata: Metadata = {
  title: 'AI Sales Readiness Test · free 3-minute self-check · NAKSH369',
  description: 'A free 3-minute self-check for founders and sales leaders from NAKSH369: see where AI could help your sales and marketing first, and how to use it safely.',
  alternates: { canonical: '/tools/ai-sales-readiness-test' },
};

export default function Page() { return <SelfCheck toolId="ai_sales_readiness" />; }
