'use client';
import Link from 'next/link';
import type { MomentReport as Report } from '@/lib/freeReport';
import { fmtDay } from '@/lib/freeReport';

const ABBR: Record<string, string> = { Sun: 'Su', Moon: 'Mo', Mars: 'Ma', Mercury: 'Me', Jupiter: 'Ju', Venus: 'Ve', Saturn: 'Sa', Rahu: 'Ra', Ketu: 'Ke' };
const HOUSE_XY: [number, number][] = [[200, 108], [100, 50], [48, 100], [108, 200], [48, 300], [100, 352], [200, 300], [300, 352], [352, 300], [292, 200], [352, 100], [300, 50]];
const SIGN_XY: [number, number][] = [[200, 178], [100, 18], [18, 100], [178, 200], [18, 300], [100, 384], [200, 222], [300, 384], [382, 300], [222, 200], [382, 100], [300, 18]];

const caps: React.CSSProperties = { fontFamily: 'var(--f-caps)', fontSize: '10px', letterSpacing: '2px', color: 'var(--gold-deep)', textTransform: 'uppercase' };
const body: React.CSSProperties = { fontFamily: 'var(--f-sans)', fontSize: '15px', lineHeight: 1.7, color: 'var(--warm-dark)', margin: '0 0 12px' };
const small: React.CSSProperties = { fontFamily: 'var(--f-sans)', fontSize: '12px', lineHeight: 1.6, color: 'var(--warm-muted)' };
const display = (size: string): React.CSSProperties => ({ fontFamily: 'var(--f-display)', fontWeight: 400, fontSize: size, color: 'var(--teal-deep)', lineHeight: 1.2, margin: 0 });

function D1({ d1 }: { d1: Report['d1'] }) {
  const byHouse: string[][] = Array.from({ length: 12 }, () => []);
  for (const p of d1.planets) if (p.sign >= 0) byHouse[(p.sign - d1.firstSign + 12) % 12].push(ABBR[p.name] + (p.retro ? '℞' : ''));
  if (d1.lagnaSign !== null) byHouse[0].unshift('Asc');
  const stroke = 'var(--gold-deep)';
  return (
    <figure style={{ margin: '8px 0 0' }}>
      <svg viewBox="0 0 400 400" style={{ width: '100%', maxWidth: '340px', display: 'block', margin: '0 auto', background: 'var(--cream-2)' }} role="img" aria-label="D1 birth chart, North Indian style">
        <rect x="1" y="1" width="398" height="398" fill="none" stroke={stroke} strokeWidth="1.5" />
        <path d="M1 1 L399 399 M399 1 L1 399 M200 1 L399 200 L200 399 L1 200 Z" fill="none" stroke={stroke} strokeWidth="1" />
        {HOUSE_XY.map(([x, y], h) => (
          <g key={h}>
            <text x={SIGN_XY[h][0]} y={SIGN_XY[h][1]} textAnchor="middle" dominantBaseline="middle" fontSize="12" fill="var(--warm-muted)" fontFamily="var(--f-sans)">{((d1.firstSign + h) % 12) + 1}</text>
            {byHouse[h].map((t, i) => (
              <text key={t} x={x} y={y + (i - (byHouse[h].length - 1) / 2) * 16} textAnchor="middle" dominantBaseline="middle" fontSize="14" fontWeight={t === 'Asc' ? 700 : 600} fill={t === 'Asc' ? 'var(--saff-deep)' : 'var(--teal-deep)'} fontFamily="var(--f-sans)">{t}</text>
            ))}
          </g>
        ))}
      </svg>
      <figcaption style={{ ...small, textAlign: 'center', marginTop: '6px' }}>{d1.lagnaSign !== null ? 'Your birth chart' : 'Your birth chart, drawn from your Moon sign'}</figcaption>
    </figure>
  );
}

function Door({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <details open className="mr-door" style={{ borderTop: '1px solid var(--line)', padding: '16px 0' }}>
      <summary style={{ cursor: 'pointer', listStyle: 'none', display: 'flex', alignItems: 'baseline', gap: '12px' }}>
        <span style={{ ...caps, color: 'var(--saff-deep)' }}>Door {n}</span>
        <span style={display('clamp(20px,2.6vw,24px)')}>{title}</span>
      </summary>
      <div style={{ marginTop: '12px' }}>{children}</div>
    </details>
  );
}

export function printReport() {
  document.querySelectorAll<HTMLDetailsElement>('#moment-report details').forEach(d => { d.open = true; });
  window.print();
}

export default function MomentReport({ report: r, priceLifeMap, bookHref = '#book' }: { report: Report; priceLifeMap: string; bookHref?: string }) {
  let door = 0;
  const born = `${fmtDay(r.birth.date)}${r.birth.time ? ` at ${r.birth.time}` : ', birth time not known'}, ${r.birth.place}`;
  return (
    <article id="moment-report" style={{ background: 'var(--cream)', border: '1px solid var(--line)', padding: 'clamp(22px,5vw,44px)', marginBottom: '20px' }}>
      <style>{`
        #moment-report summary::-webkit-details-marker{display:none}
        @media print {
          @page { size: A4; margin: 14mm; }
          body * { visibility: hidden !important; }
          #moment-report, #moment-report * { visibility: visible !important; }
          #moment-report { position: absolute; left: 0; top: 0; width: 100%; border: none !important; padding: 0 !important; }
          #moment-report .no-print { display: none !important; }
          #moment-report .mr-door { break-inside: avoid-page; }
          #moment-report * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        }`}</style>

      <header style={{ textAlign: 'center', marginBottom: '24px' }}>
        <div style={{ ...caps, fontSize: '11px', letterSpacing: '4px' }}>NAKSH369 · Know Your Moment®</div>
        <h2 style={{ ...display('clamp(28px,4.4vw,40px)'), fontWeight: 300, margin: '10px 0 6px' }}>Your Moment Report</h2>
        <div style={{ fontFamily: 'var(--f-display)', fontStyle: 'italic', color: 'var(--warm-mid)', fontSize: '15px' }}>Know your moment. Make better decisions. Build a better future.</div>
        <div style={{ ...small, marginTop: '10px' }}>Prepared for {r.name || r.firstName} · born {born}</div>
      </header>

      <div className="no-print" style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '22px' }}>
        <button type="button" onClick={printReport} style={{ background: 'var(--teal-deep)', color: 'var(--cream)', border: 'none', padding: '12px 22px', fontFamily: 'var(--f-caps)', fontSize: '11px', letterSpacing: '2.5px', cursor: 'pointer' }}>Download PDF</button>
        <a href={bookHref} style={{ border: '1px solid var(--teal-deep)', color: 'var(--teal-deep)', padding: '11px 22px', fontFamily: 'var(--f-caps)', fontSize: '11px', letterSpacing: '2.5px', textDecoration: 'none' }}>Book the Life Map Reading</a>
      </div>

      <p style={{ ...body, fontFamily: 'var(--f-display)', fontSize: '20px', color: 'var(--teal-deep)' }}>{r.letter.opening}</p>
      <p style={body}>{r.letter.intro}</p>

      {r.cautions.length > 0 && (
        <div style={{ borderLeft: '3px solid var(--saff-deep)', background: 'var(--cream-2)', padding: '10px 14px', margin: '14px 0' }}>
          {r.cautions.map(c => <p key={c} style={{ ...small, color: 'var(--warm-dark)', margin: '2px 0' }}>{c}</p>)}
        </div>
      )}

      <section style={{ border: '1px solid var(--gold-deep)', background: 'var(--cream-2)', padding: '18px 20px', margin: '20px 0 8px' }}>
        <div style={{ ...caps, marginBottom: '10px' }}>At a glance</div>
        {r.chapterLine && <p style={{ ...body, fontFamily: 'var(--f-display)', fontSize: '18px', color: 'var(--teal-deep)', lineHeight: 1.45 }}>{r.chapterLine}</p>}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '8px 18px' }}>
          {r.glance.map(([k, v]) => (
            <div key={k}><div style={caps}>{k}</div><div style={{ fontSize: '14px', color: 'var(--warm-dark)' }}>{v}</div></div>
          ))}
        </div>
        <D1 d1={r.d1} />
      </section>

      {r.sections.map(s => s.highlight ? (
        <section key={s.id} className="mr-door" style={{ border: '1px solid var(--saff-deep)', background: 'var(--saff-soft)', padding: '18px 20px', margin: '12px 0 16px' }}>
          <div style={{ ...caps, color: 'var(--saff-deep)', marginBottom: '6px' }}>★ {s.title}</div>
          {s.paras.map(p => <p key={p} style={body}>{p}</p>)}
        </section>
      ) : (
        <Door key={s.id} n={++door} title={s.title}>
          {s.paras.map(p => <p key={p} style={body}>{p}</p>)}
          {s.note && <p style={{ ...small, marginTop: '8px' }}>{s.note}</p>}
        </Door>
      ))}

      {r.timeline.length > 0 && (
        <Door n={++door} title="Your years ahead">
          <p style={body}>These are the seasons ahead of you, with your age at the start of each. Use them to plan, not as fixed events.</p>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
            <thead><tr>{['From', 'Age', 'Period', 'What it brings'].map(h => <th key={h} style={{ ...caps, textAlign: 'left', padding: '6px 6px 6px 0', borderBottom: '1px solid var(--line)' }}>{h}</th>)}</tr></thead>
            <tbody>{r.timeline.map(t => (
              <tr key={t.from} style={t.now ? { background: 'var(--cream-2)' } : undefined}>
                <td style={{ padding: '7px 6px 7px 0', borderBottom: '1px solid var(--line-soft)', whiteSpace: 'nowrap' }}>{fmtDay(t.from)}{t.now ? ' (now)' : ''}</td>
                <td style={{ padding: '7px 6px 7px 0', borderBottom: '1px solid var(--line-soft)' }}>{t.age}</td>
                <td style={{ padding: '7px 6px 7px 0', borderBottom: '1px solid var(--line-soft)', whiteSpace: 'nowrap', color: 'var(--teal-deep)' }}>{t.lord}</td>
                <td style={{ padding: '7px 0', borderBottom: '1px solid var(--line-soft)', color: 'var(--warm-dark)' }}>{t.text}</td>
              </tr>
            ))}</tbody>
          </table>
        </Door>
      )}

      <Door n={++door} title="Your numbers">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '14px' }}>
          {[['Birth number (Moolank)', r.numbers.birth, r.numbers.birthText], ['Destiny number (Bhagyank)', r.numbers.destiny, r.numbers.destinyText]].map(([k, n, t]) => (
            <div key={k as string}>
              <div style={caps}>{k}</div>
              <div style={{ fontFamily: 'var(--f-display)', fontSize: '34px', color: 'var(--saff-deep)', lineHeight: 1 }}>{n}</div>
              <div style={{ fontSize: '14px', color: 'var(--warm-dark)', marginTop: '4px' }}>{t}</div>
            </div>
          ))}
        </div>
      </Door>

      <section style={{ borderTop: '1px solid var(--line)', paddingTop: '18px', marginTop: '4px' }}>
        <p style={{ ...body, fontStyle: 'italic' }}>{r.letter.freeWill}</p>
        <p style={body}>{r.letter.closing}</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: '14px', margin: '16px 0' }}>
          <div style={{ border: '1px solid var(--gold-deep)', padding: '16px', background: 'var(--cream-2)' }}>
            <div style={caps}>{r.cta.lifeMapTitle} · {priceLifeMap}</div>
            <p style={{ ...body, fontSize: '14px', marginTop: '8px' }}>{r.cta.lifeMap}</p>
            <a className="no-print" href={bookHref} style={{ ...caps, color: 'var(--teal-deep)', textDecoration: 'none' }}>Book it below →</a>
          </div>
          <div style={{ border: '1px solid var(--line)', padding: '16px' }}>
            <div style={caps}>{r.cta.growthTitle}</div>
            <p style={{ ...body, fontSize: '14px', marginTop: '8px' }}>{r.cta.growth}</p>
            <Link className="no-print" href="/apply" style={{ ...caps, color: 'var(--teal-deep)', textDecoration: 'none' }}>Apply for the free fit call →</Link>
          </div>
        </div>
        <p style={{ ...body, marginBottom: 0 }}>With warm regards,</p>
        <p style={{ fontFamily: 'var(--f-display)', fontSize: '22px', color: 'var(--teal-deep)', margin: '4px 0 0' }}>{r.letter.signOff}</p>
        <p style={small}>{r.letter.title} · NAKSH369 · naksh369.com</p>
      </section>

      <footer style={{ borderTop: '1px solid var(--line-soft)', marginTop: '18px', paddingTop: '12px' }}>
        {r.disclaimer.map(d => <p key={d} style={{ ...small, margin: '0 0 4px' }}>{d}</p>)}
        <p style={{ ...small, margin: '6px 0 0' }}>Prepared {fmtDay(r.generated)} with the {r.engine}.</p>
      </footer>
    </article>
  );
}
