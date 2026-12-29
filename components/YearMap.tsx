'use client';
import Link from 'next/link';
import type { YearMap as YM } from '@/lib/yearMap';

// Free 2027 Personal Year Map, shown under the free Life Map on /free-chart (draft for Himanshou's review).
// Invites the visitor to the NAKSH369 Plus daily planner (coming soon) and to the free fit call.
const WA = '918355904017';

const box: React.CSSProperties = { background: 'var(--cream)', border: '1px solid var(--line)', padding: 'clamp(20px,3vw,32px)', marginBottom: '20px' };
const kicker: React.CSSProperties = { fontFamily: 'var(--f-caps)', fontSize: '10px', letterSpacing: '2.5px', color: 'var(--gold-deep)', margin: '0 0 8px' };
const h2: React.CSSProperties = { fontFamily: 'var(--f-display)', fontWeight: 300, fontSize: 'clamp(24px,3vw,32px)', color: 'var(--teal-deep)', margin: '0 0 12px', lineHeight: 1.2 };
const p: React.CSSProperties = { fontFamily: 'var(--f-sans)', fontSize: '15px', lineHeight: 1.65, color: 'var(--warm-dark)', margin: '0 0 12px' };
const small: React.CSSProperties = { fontFamily: 'var(--f-sans)', fontSize: '12px', lineHeight: 1.6, color: 'var(--warm-muted)', margin: '8px 0 0' };
const btn: React.CSSProperties = { display: 'inline-block', padding: '12px 20px', background: 'var(--teal-deep)', color: 'var(--cream)', fontFamily: 'var(--f-caps)', fontSize: '11px', letterSpacing: '2px', textDecoration: 'none', marginRight: '10px', marginTop: '6px' };
const btnLight: React.CSSProperties = { ...btn, background: 'transparent', color: 'var(--teal-deep)', border: '1px solid var(--teal-deep)' };

export default function YearMap({ map, firstName }: { map: YM; firstName?: string }) {
  const waPlus = `https://wa.me/${WA}?text=${encodeURIComponent(`Hello NAKSH369, I read my free ${map.year} Personal Year Map. Please add me to the founding list for the NAKSH369 Plus daily planner.`)}`;
  return (
    <section style={box} aria-labelledby="ym_title">
      <p style={kicker}>FREE · YOUR {map.year} PERSONAL YEAR MAP</p>
      <h2 id="ym_title" style={h2}>{firstName ? `${firstName}, your ${map.year} at a glance` : `Your ${map.year} at a glance`}</h2>
      <p style={p}><strong>Personal year {map.personalYear}.</strong> {map.insight}</p>
      {map.periods.length > 0 && (
        <ul style={{ ...p, paddingLeft: '20px' }}>
          {map.periods.map((x, i) => <li key={i}>{x.label}: {x.dates}</li>)}
        </ul>
      )}
      <p style={{ ...p, marginTop: '16px' }}><strong>Three practical actions for {map.year}</strong></p>
      <ol style={{ ...p, paddingLeft: '20px' }}>
        {map.actions.map((a, i) => <li key={i} style={{ marginBottom: '6px' }}>{a}</li>)}
      </ol>
      <p style={small}>{map.note}</p>
      <p style={{ ...p, marginTop: '12px' }}>Plan it out: the free <Link href="/tools/growth-planner-2027" style={{ color: 'var(--gold-deep)' }}>2027 Personal Growth Planner</Link> helps you set your goals, priorities, habits and quarterly milestones, and save them as a PDF.</p>

      <div style={{ borderTop: '1px solid var(--line-soft)', marginTop: '22px', paddingTop: '18px' }}>
        <p style={p}><strong>Turn your {map.year} map into one small step a day.</strong> The NAKSH369 Plus daily planner is coming soon: daily guidance built on your own chart, for AED 39 a month. The first 50 members after the beta get a founding price of AED 29 a month.</p>
        <a href={waPlus} target="_blank" rel="noopener noreferrer" style={btn}>Join the founding list</a>
        <Link href="/apply" style={btnLight}>Free 20-minute fit call</Link>
        <p style={small}>The fit call is for anyone facing a big decision in {map.year}. Himanshou checks honestly whether the Growth Blueprint fits, with no obligation.</p>
      </div>
    </section>
  );
}
