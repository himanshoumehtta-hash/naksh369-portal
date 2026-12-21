import Link from 'next/link';
import LegalLinks from './LegalLinks';

// Shared layout for the policy pages (terms, privacy, refund, cancellation, disclaimer, contact).
// Wording to be reviewed by a UAE lawyer. The English version governs.

export type Block = string | { list: string[] };
export type Section = { h: string; body: Block[] };

export const UPDATED = '21 December 2026';

export const COMPANY_LINES = [
  'Mehtta Nova FZCO',
  'Premises 92937-001, IFZA Business Park, Building A1, Dubai Digital Park, Dubai Silicon Oasis, Dubai, United Arab Emirates',
  'Trade Licence No. 92937',
];

export default function LegalPage({ title, intro, sections }: { title: string; intro?: string; sections: Section[] }) {
  return (
    <main style={{ background: 'var(--cream)', minHeight: '100vh', color: 'var(--warm-mid)', fontFamily: 'var(--f-sans)' }}>
      <div style={{ maxWidth: '780px', margin: '0 auto', padding: 'clamp(36px,6vw,72px) 20px 40px' }}>
        <Link href="/" style={{ fontFamily: 'var(--f-caps)', fontSize: '11px', letterSpacing: '2px', color: 'var(--gold-deep)', textDecoration: 'none' }}>NAKSH369 · Know Your Moment®</Link>
        <h1 style={{ fontFamily: 'var(--f-display)', fontWeight: 300, fontSize: 'clamp(30px,4.4vw,46px)', lineHeight: 1.12, color: 'var(--teal-deep)', margin: '18px 0 8px' }}>{title}</h1>
        <p style={{ fontSize: '12px', color: 'var(--warm-muted)', marginBottom: '22px' }}>Last updated: {UPDATED}</p>
        {intro && <p style={{ fontSize: '16px', lineHeight: 1.7, color: 'var(--warm-dark)', marginBottom: '10px' }}>{intro}</p>}
        {sections.map((s, i) => (
          <section key={s.h} style={{ borderTop: '1px solid var(--line-soft)', padding: '20px 0 6px' }}>
            <h2 style={{ fontFamily: 'var(--f-display)', fontWeight: 500, fontSize: '21px', color: 'var(--teal-deep)', marginBottom: '10px' }}>{i + 1}. {s.h}</h2>
            {s.body.map((b, j) => typeof b === 'string'
              ? <p key={j} style={{ fontSize: '15px', lineHeight: 1.72, marginBottom: '12px' }}>{b}</p>
              : <ul key={j} style={{ paddingLeft: '20px', marginBottom: '12px' }}>{b.list.map(li => <li key={li} style={{ fontSize: '15px', lineHeight: 1.72, marginBottom: '4px' }}>{li}</li>)}</ul>)}
          </section>
        ))}
        <p style={{ fontSize: '13px', color: 'var(--warm-muted)', lineHeight: 1.7, borderTop: '1px solid var(--line-soft)', paddingTop: '18px', marginTop: '10px' }}>
          These policies are written in English. If a translated version on this site differs, the English version applies.
        </p>
      </div>
      <footer style={{ background: 'var(--teal-deep)', color: 'rgba(253,248,239,0.75)', padding: '28px 20px', textAlign: 'center', fontSize: '12px', lineHeight: 1.8 }}>
        <div style={{ marginBottom: '10px' }}><LegalLinks color="rgba(253,248,239,0.85)" /></div>
        <div>NAKSH369® is a brand of {COMPANY_LINES.join(' · ')}</div>
        <div>© 2026 Mehtta Nova FZCO. All rights reserved.</div>
      </footer>
    </main>
  );
}
