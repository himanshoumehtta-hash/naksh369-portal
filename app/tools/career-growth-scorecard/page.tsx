import type { Metadata } from 'next';
import SelfCheck from '@/components/SelfCheck';

export const metadata: Metadata = {
  title: 'Career Growth Scorecard · free 3-minute self-check · NAKSH369',
  description: 'A free 3-minute self-check for ambitious professionals from NAKSH369: see how ready you are for your next career step across clarity, skills, visibility, network and readiness.',
  alternates: { canonical: '/tools/career-growth-scorecard' },
};

export default function Page() { return <SelfCheck toolId="career_scorecard" />; }
