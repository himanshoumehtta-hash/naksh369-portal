import type { Metadata } from 'next';
import Apply from '@/components/Apply';

export const metadata: Metadata = {
  title: 'Apply for a free 20-minute fit call · NAKSH369',
  description: 'A two-minute application for a free 20-minute fit call with Himanshou Mehtta, Life & Growth Strategist. Eight questions, your consent first.',
  alternates: { canonical: '/apply' },
  // Test mode: kept out of search results until the follow-up emails are approved.
  robots: { index: false, follow: true },
};

export default function ApplyPage() { return <Apply />; }
