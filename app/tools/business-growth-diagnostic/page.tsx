import type { Metadata } from 'next';
import SelfCheck from '@/components/SelfCheck';

export const metadata: Metadata = {
  title: 'Business Growth Diagnostic · free 3-minute self-check · NAKSH369',
  description: 'A free 3-minute self-check for founders from NAKSH369: see whether your biggest growth obstacle is lead generation, conversion, positioning, productivity or execution, with three practical actions.',
  alternates: { canonical: '/tools/business-growth-diagnostic' },
};

export default function Page() { return <SelfCheck toolId="business_growth" />; }
