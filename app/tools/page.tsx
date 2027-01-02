import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Free tools for founders and professionals · NAKSH369',
  description: 'Free NAKSH369 tools: Business Growth Diagnostic, Career Growth Scorecard, AI Sales Readiness Test, 2027 Personal Growth Planner, the MOMENT Discovery and your free Life Map.',
  alternates: { canonical: '/tools' },
};

const TOOLS = [
  { href: '/tools/business-growth-diagnostic', title: 'Business Growth Diagnostic', text: 'Find your biggest growth obstacle: lead generation, conversion, positioning, productivity or execution.', who: 'Founders · 3 minutes' },
  { href: '/tools/career-growth-scorecard', title: 'Career Growth Scorecard', text: 'See how ready you are for your next career step, and what to build first.', who: 'Professionals · 3 minutes' },
  { href: '/tools/ai-sales-readiness-test', title: 'AI Sales Readiness Test', text: 'See where AI could help your sales and marketing first, and how to use it safely.', who: 'Founders and sales leaders · 3 minutes' },
  { href: '/tools/growth-planner-2027', title: '2027 Personal Growth Planner', text: 'Plan your goals, priorities, habits and quarterly milestones, and save it as a PDF.', who: 'Everyone · free planner' },
  { href: '/discovery', title: 'The MOMENT Discovery', text: 'Your goal, six growth areas and how you like to decide, with one action straight away.', who: 'Founders and professionals · 3 minutes' },
  { href: '/tools/palm-face-reading', title: 'Free face and palm reading', text: 'Add a palm or face photo and get your reading straight away. Photos stay on your device.', who: 'Everyone · instant' },
  { href: '/free-chart', title: 'Free Life Map and 2027 Personal Year Map', text: 'Your strengths and best times from your birth chart, with the themes of your 2027.', who: 'Everyone · a few seconds' },
];

const card: React.CSSProperties = { display: 'block', background: '#fff', border: '1px solid var(--line, #e5ddd0)', borderRadius: '14px', padding: '20px', textDecoration: 'none', color: 'inherit' };

export default function ToolsPage() {
  return (
    <main style={{ maxWidth: '880px', margin: '0 auto', padding: 'clamp(40px,6vw,80px) 20px', fontFamily: 'var(--f-sans)', color: 'var(--warm-mid)' }}>
      <Link href="/" style={{ fontFamily: 'var(--f-caps)', fontSize: '11px', letterSpacing: '2px', color: 'var(--gold-deep)', textDecoration: 'none' }}>NAKSH369 · Know Your Moment®</Link>
      <h1 style={{ fontFamily: 'var(--f-display)', fontWeight: 300, fontSize: 'clamp(28px,4vw,44px)', lineHeight: 1.15, color: 'var(--teal-deep)', margin: '18px 0 12px' }}>Free tools for your next step</h1>
      <p style={{ fontSize: '17px', lineHeight: 1.6, margin: '0 0 28px', color: 'var(--ink, #1c1a17)' }}>Short, practical self-checks and planners from Himanshou Mehtta, Life &amp; Growth Strategist. Each one gives you a useful result straight away, free.</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: '16px' }}>
        {TOOLS.map(t => (
          <Link key={t.href} href={t.href} style={card}>
            <div style={{ fontFamily: 'var(--f-caps)', fontSize: '10px', letterSpacing: '2px', color: 'var(--gold-deep)', marginBottom: '8px' }}>{t.who.toUpperCase()}</div>
            <div style={{ fontFamily: 'var(--f-display)', fontSize: '21px', color: 'var(--teal-deep)', marginBottom: '6px' }}>{t.title}</div>
            <div style={{ fontSize: '14px', lineHeight: 1.55 }}>{t.text}</div>
          </Link>
        ))}
      </div>
      <p style={{ fontSize: '12px', marginTop: '32px', opacity: 0.75, lineHeight: 1.6 }}>These tools are for self-reflection and planning. They do not predict the future or guarantee any result, and they are not medical, psychological, legal or financial advice.</p>
    </main>
  );
}
