import Link from 'next/link';
import { PRICES } from '@/lib/currency';
import { price } from '@/lib/premium';

// Closing call to action on each blog post. Prices come from the same tables as the rest of the site.
export default function BlogCta({ kind }: { kind: 'advisory' | 'readings' | 'chart' }) {
  const box: React.CSSProperties = { marginTop: '36px', padding: '22px 24px', background: 'var(--gold-pale)', border: '1px solid var(--line)' };
  const btn: React.CSSProperties = { display: 'inline-block', marginTop: '14px', marginRight: '10px', background: 'var(--teal-deep)', color: 'var(--cream)', padding: '11px 20px', textDecoration: 'none', fontFamily: 'var(--f-caps)', fontSize: '12px', letterSpacing: '2px' };
  const h: React.CSSProperties = { fontFamily: 'var(--f-display)', fontWeight: 500, fontSize: '22px', color: 'var(--teal-deep)', margin: '0 0 8px' };
  const p: React.CSSProperties = { fontSize: '15px', lineHeight: 1.65, margin: 0 };
  if (kind === 'advisory') return (
    <aside style={box} aria-label="Work with Himanshou">
      <h2 style={h}>Thinking about a decision of your own?</h2>
      <p style={p}>A Decision Review is one 60-minute video session with me and a written decision note the same day, for {price('dr', 'AED')} or {price('dr', 'USD')}. We start with a free 20-minute fit call, so you know whether it would help before you pay anything.</p>
      <Link href="/#advisory-offers" style={btn}>See Private Advisory</Link>
      <Link href="/free-chart" style={{ ...btn, background: 'transparent', color: 'var(--teal-deep)', border: '1px solid var(--teal-deep)' }}>Free birth chart</Link>
    </aside>
  );
  if (kind === 'readings') return (
    <aside style={box} aria-label="NAKSH369 readings">
      <h2 style={h}>Want this read for your own chart?</h2>
      <p style={p}>Ask one question for {PRICES.INR.ask} ({PRICES.USD.ask}), or order a Spark reading for {PRICES.INR.spark} ({PRICES.USD.spark}) or the full Blueprint for {PRICES.INR.bp} ({PRICES.USD.bp}). Every reading shows the chart it is based on and explains its reasoning.</p>
      <Link href="/readings" style={btn}>See readings</Link>
      <Link href="/free-chart" style={{ ...btn, background: 'transparent', color: 'var(--teal-deep)', border: '1px solid var(--teal-deep)' }}>Free birth chart</Link>
    </aside>
  );
  return (
    <aside style={box} aria-label="Free birth chart">
      <h2 style={h}>See your own chart first</h2>
      <p style={p}>The NAKSH369 free birth chart calculates your Vedic chart from your date, time and place of birth, using the time zone rules for that place and date. Timing reports start at {PRICES.INR.spark} ({PRICES.USD.spark}).</p>
      <Link href="/free-chart" style={btn}>Free birth chart</Link>
      <Link href="/readings" style={{ ...btn, background: 'transparent', color: 'var(--teal-deep)', border: '1px solid var(--teal-deep)' }}>See readings</Link>
    </aside>
  );
}
