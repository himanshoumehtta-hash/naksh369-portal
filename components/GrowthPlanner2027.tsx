'use client';
import { useState } from 'react';
import Link from 'next/link';
import ToolLeadForm, { pill } from '@/components/ToolLeadForm';

// Free 2027 Personal Growth Planner (29 Dec 2026, draft for Himanshou's review): goals, priorities, habits and
// quarterly milestones, filled in on the page and saved as a PDF with the browser's print. It pairs with the
// free 2027 Personal Year Map on /free-chart. What the visitor types in the planner stays in their browser.
const box: React.CSSProperties = { background: '#fff', border: '1px solid var(--line, #e5ddd0)', borderRadius: '14px', padding: '20px', marginBottom: '16px', breakInside: 'avoid' };
const h2: React.CSSProperties = { fontFamily: 'var(--f-display)', fontWeight: 400, fontSize: '22px', color: 'var(--teal-deep)', margin: '0 0 8px' };
const label: React.CSSProperties = { fontSize: '14px', lineHeight: 1.5, color: 'var(--ink, #1c1a17)', margin: '10px 0 4px', display: 'block' };
const field: React.CSSProperties = { width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #d9d2c5', fontSize: '14px', fontFamily: 'inherit', boxSizing: 'border-box', minHeight: '38px' };
const hint: React.CSSProperties = { fontSize: '13px', lineHeight: 1.5, margin: '0 0 6px', opacity: 0.85 };

const Area = ({ id, rows = 2, ph }: { id: string; rows?: number; ph?: string }) => <textarea id={id} rows={rows} placeholder={ph} style={field} maxLength={600} />;

const LIFE = ['Career or business', 'Money', 'Health and energy', 'Relationships and family', 'Learning', 'Joy and rest'];
const QUARTERS = [
  { q: 'Q1 · January to March', tip: 'Start: set up the habits and take the first visible step.' },
  { q: 'Q2 · April to June', tip: 'Build: keep the rhythm and finish one milestone you can show.' },
  { q: 'Q3 · July to September', tip: 'Review: keep what works, change what does not.' },
  { q: 'Q4 · October to December', tip: 'Complete: finish strong and plan your 2028.' },
];

export default function GrowthPlanner2027() {
  const [open, setOpen] = useState(false);
  return (
    <main style={{ maxWidth: '760px', margin: '0 auto', padding: 'clamp(40px,6vw,80px) 20px', fontFamily: 'var(--f-sans)', color: 'var(--warm-mid)' }}>
      <Link href="/tools" style={{ fontFamily: 'var(--f-caps)', fontSize: '11px', letterSpacing: '2px', color: 'var(--gold-deep)', textDecoration: 'none' }}>NAKSH369 · FREE TOOLS</Link>
      <h1 style={{ fontFamily: 'var(--f-display)', fontWeight: 300, fontSize: 'clamp(28px,4vw,44px)', lineHeight: 1.15, color: 'var(--teal-deep)', margin: '18px 0 12px' }}>Your 2027 Personal Growth Planner</h1>
      <p style={{ fontSize: '17px', lineHeight: 1.6, margin: '0 0 8px', color: 'var(--ink, #1c1a17)' }}>A free planner for your goals, priorities, habits and quarterly milestones. Fill it in here and save it as a PDF.</p>
      <p style={{ fontSize: '15px', lineHeight: 1.6, margin: '0 0 24px' }}>It works well with your free <Link href="/free-chart" style={{ color: 'var(--gold-deep)' }}>2027 Personal Year Map</Link>, which shows the themes of your year from your birth chart.</p>

      {!open && (
        <ToolLeadForm tool="planner_2027" answers={[]} title="Get your free planner" button="Open my planner"
          intro="Add your details and the planner opens straight away. We keep a copy of your details so we can send you planning tips if you ask for them. Nothing is ticked for you."
          onSaved={() => setOpen(true)} />
      )}

      {open && (
        <>
          <section style={box}>
            <h2 style={h2}>1 · My word for 2027</h2>
            <p style={hint}>One word that sums up how you want this year to feel, such as Focus, Growth or Balance.</p>
            <input aria-label="My word for 2027" style={field} maxLength={40} />
          </section>
          <section style={box}>
            <h2 style={h2}>2 · Three goals that matter most</h2>
            <p style={hint}>Make each goal specific, with a date. Three is enough: fewer goals get more attention.</p>
            {[1, 2, 3].map(n => (
              <div key={n} style={{ marginBottom: '10px' }}>
                <label htmlFor={`g${n}`} style={label}><strong>Goal {n}</strong></label>
                <Area id={`g${n}`} rows={1} ph="What, by when" />
                <label htmlFor={`g${n}w`} style={label}>Why it matters to me</label>
                <Area id={`g${n}w`} rows={1} />
                <label htmlFor={`g${n}s`} style={label}>My first step, this month</label>
                <Area id={`g${n}s`} rows={1} />
              </div>
            ))}
          </section>
          <section style={box}>
            <h2 style={h2}>3 · My priorities</h2>
            <p style={hint}>Rate each area of life from 1 to 5 today, and note one change you would like by December.</p>
            {LIFE.map(l => (
              <div key={l} style={{ display: 'grid', gridTemplateColumns: 'minmax(140px,1fr) 70px 2fr', gap: '8px', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontSize: '14px', color: 'var(--ink, #1c1a17)' }}>{l}</span>
                <input aria-label={`${l}: today, 1 to 5`} style={field} maxLength={1} placeholder="1-5" />
                <input aria-label={`${l}: one change by December`} style={field} maxLength={120} placeholder="One change by December" />
              </div>
            ))}
          </section>
          <section style={box}>
            <h2 style={h2}>4 · Three habits</h2>
            <p style={hint}>Small habits you can keep on a busy week. Link each one to something you already do, such as after morning coffee.</p>
            {[['Daily habit', 'For example: 20 minutes on my most important goal'], ['Weekly habit', 'For example: Friday review of the week'], ['Monthly habit', 'For example: first Sunday, check my goals and money']].map(([t, ph]) => (
              <div key={t}><label style={label}>{t}</label><Area id={t} rows={1} ph={ph} /></div>
            ))}
          </section>
          <section style={box}>
            <h2 style={h2}>5 · Quarterly milestones</h2>
            {QUARTERS.map(x => (
              <div key={x.q} style={{ marginBottom: '10px' }}>
                <label style={label}><strong>{x.q}</strong></label>
                <p style={hint}>{x.tip}</p>
                <Area id={x.q} rows={2} ph="The milestone I will reach this quarter" />
              </div>
            ))}
          </section>
          <section style={box}>
            <h2 style={h2}>6 · My monthly check-in</h2>
            <p style={hint}>Ask yourself these three questions on the first weekend of each month.</p>
            <ol style={{ paddingLeft: '20px', lineHeight: 1.7, margin: 0, color: 'var(--ink, #1c1a17)' }}>
              <li>What moved forward this month, and what helped?</li>
              <li>What got in the way, and what will I do differently?</li>
              <li>What is the one most important step for next month?</li>
            </ol>
          </section>
          <section style={box} className="no-print">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '12px' }}>
              <button type="button" onClick={() => window.print()} style={pill(true)}>Save my planner as a PDF</button>
              <Link href="/free-chart" style={pill(false)}>Get my free 2027 Personal Year Map</Link>
            </div>
            <p style={{ lineHeight: 1.6, margin: 0, fontSize: '14px' }}>What you type here stays in your browser and is not sent to us. Save the PDF before you close the page. Want to talk your plan through? Take the free <Link href="/discovery" style={{ color: 'var(--gold-deep)' }}>MOMENT Discovery</Link> or <Link href="/apply" style={{ color: 'var(--gold-deep)' }}>apply for a free fit call</Link>.</p>
          </section>
        </>
      )}
      <style>{'@media print { .no-print { display: none !important; } textarea, input { border: 1px solid #ccc !important; } }'}</style>
      <p style={{ fontSize: '12px', marginTop: '32px', opacity: 0.75, lineHeight: 1.6 }}>A free planning tool from NAKSH369, a brand of Mehtta Nova FZCO, Dubai. It is for personal reflection and planning, and no result is guaranteed.</p>
    </main>
  );
}
