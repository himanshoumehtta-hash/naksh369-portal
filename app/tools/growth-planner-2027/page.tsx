import type { Metadata } from 'next';
import GrowthPlanner2027 from '@/components/GrowthPlanner2027';

export const metadata: Metadata = {
  title: 'Free 2027 Personal Growth Planner · NAKSH369',
  description: 'A free 2027 planner from NAKSH369 for your goals, priorities, habits and quarterly milestones, to fill in and save as a PDF.',
  alternates: { canonical: '/tools/growth-planner-2027' },
};

export default function Page() { return <GrowthPlanner2027 />; }
