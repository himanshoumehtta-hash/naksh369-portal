'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { TOOLS, SCALE, band, scoreTool, type ToolId } from '@/lib/freeTools';
import { fitCallLink } from '@/lib/booking';
import ToolLeadForm, { pill, type SavedLead } from '@/components/ToolLeadForm';

// A NAKSH369 free self-check (Business Growth Diagnostic, Career Growth Scorecard, AI Sales Readiness Test).
// The visitor sees their first result straight away; the full result opens after their details and consent are saved.
const WA = '918355904017';
const box: React.CSSProperties = { background: '#fff', border: '1px solid var(--line, #e5ddd0)', borderRadius: '14px', padding: '20px', marginBottom: '16px' };
const h2: React.CSSProperties = { fontFamily: 'var(--f-display)', fontWeight: 400, fontSize: '24px', color: 'var(--teal-deep)', margin: '0 0 10px' };
const ink: React.CSSProperties = { lineHeight: 1.6, margin: '0 0 8px', color: 'var(--ink, #1c1a17)' };

export default function SelfCheck({ toolId }: { toolId: ToolId }) {
  const def = TOOLS[toolId];
  const [ans, setAns] = useState<number[]>(Array(def.questions.length).fill(0));
  const [stage, setStage] = useState<'questions' | 'first' | 'details' | 'full'>('questions');
  const [lead, setLead] = useState<SavedLead | null>(null);
  const complete = ans.every(a => a > 0);
  const scores = useMemo(() => scoreTool(def, ans), [def, ans]);
  const order = def.areas.map((a, i) => ({ a, i, s: scores[i] })).sort((x, y) => x.s - y.s || x.i - y.i);
  const low = order[0];
  const high = [...order].sort((x, y) => y.s - x.s || x.i - y.i)[0];
  const even = low.s === high.s;
  const actions = order.slice(0, 3).map(x => x.a.action);
  const top = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const summary = [
    `My ${def.title} result (NAKSH369)`,
    `${def.resultLead}: ${low.a.name} (${low.s})`,
    '',
    ...def.areas.map((a, i) => `${a.name}: ${scores[i]} (${band(scores[i])})`),
    '',
    'Three actions for this month:',
    ...actions.map((a, i) => `${i + 1}. ${a}`),
  ].join('\n');
  const fromNaksh = `https://wa.me/${WA}?text=${encodeURIComponent(`Hello NAKSH369, please send me my ${def.title} result on WhatsApp.\n\n${summary}`)}`;
  const fitHref = fitCallLink({ name: lead?.name, email: lead?.email, ref: lead?.id }) || '/apply';
  const fitExternal = fitHref.startsWith('http');

  return (
    <main style={{ maxWidth: '760px', margin: '0 auto', padding: 'clamp(40px,6vw,80px) 20px', fontFamily: 'var(--f-sans)', color: 'var(--warm-mid)' }}>
      <Link href="/tools" style={{ fontFamily: 'var(--f-caps)', fontSize: '11px', letterSpacing: '2px', color: 'var(--gold-deep)', textDecoration: 'none' }}>NAKSH369 · FREE TOOLS</Link>
      <h1 style={{ fontFamily: 'var(--f-display)', fontWeight: 300, fontSize: 'clamp(28px,4vw,44px)', lineHeight: 1.15, color: 'var(--teal-deep)', margin: '18px 0 12px' }}>{def.title}</h1>
      <p style={{ fontSize: '17px', lineHeight: 1.6, margin: '0 0 8px', color: 'var(--ink, #1c1a17)' }}>{def.who} Free, about 3 minutes.</p>
      <p style={{ fontSize: '16px', lineHeight: 1.6, margin: '0 0 24px' }}>{def.intro}</p>

      {stage === 'questions' && (
        <>
          {def.questions.map((qq, i) => (
            <section key={i} style={box}>
              <div style={{ fontFamily: 'var(--f-caps)', fontSize: '11px', letterSpacing: '2px', color: 'var(--gold-deep)' }}>{i + 1} · {def.areas.find(a => a.key === qq.area)?.name.toUpperCase()}</div>
              <p style={{ fontSize: '16px', lineHeight: 1.5, color: 'var(--ink, #1c1a17)', margin: '8px 0 12px' }}>{qq.text}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }} role="radiogroup" aria-label={qq.text}>
                {SCALE.map(o => (
                  <button key={o.v} type="button" role="radio" aria-checked={ans[i] === o.v} style={{ ...pill(ans[i] === o.v), padding: '9px 12px', fontSize: '13px' }}
                    onClick={() => setAns(a => a.map((x, j) => (j === i ? o.v : x)))}>{o.v} · {o.t}</button>
                ))}
              </div>
            </section>
          ))}
          <button type="button" disabled={!complete} onClick={() => { setStage('first'); top(); }} style={{ ...pill(true), opacity: complete ? 1 : 0.5 }}>See my first result</button>
        </>
      )}

      {stage === 'first' && (
        <section style={box}>
          <h2 style={h2}>Your first result</h2>
          {even ? (
            <p style={ink}>You rated every area about the same, at {low.s}. A good place to start is <strong>{low.a.name}</strong>.</p>
          ) : (
            <>
              <p style={ink}><strong>Your strongest area:</strong> {high.a.name}, at {high.s}. {high.a.strength}</p>
              <p style={ink}><strong>{def.resultLead}:</strong> {low.a.name}, at {low.s}. {low.a.focus}</p>
            </>
          )}
          <p style={{ lineHeight: 1.6, margin: '0 0 14px' }}><strong>One action for this week:</strong> {low.a.action}</p>
          <p style={{ lineHeight: 1.6, margin: '0 0 14px' }}>Your full result has every area&apos;s score and three actions for this month. Tell us where to send it, and we keep a copy for you.</p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button type="button" onClick={() => { setStage('details'); top(); }} style={pill(true)}>Get my full result</button>
            <button type="button" onClick={() => setStage('questions')} style={pill(false)}>Change my answers</button>
          </div>
        </section>
      )}

      {stage === 'details' && (
        <ToolLeadForm tool={def.id} answers={ans} title="Where should we send your result?" button="See my full result"
          intro="Your full result is ready. Add your details so we can keep it for you and send you a copy. Nothing is ticked for you."
          onSaved={l => { setLead(l); setStage('full'); }} onBack={() => setStage('first')} />
      )}

      {stage === 'full' && (
        <>
          <section style={box}>
            <h2 style={h2}>Your {def.title} result</h2>
            {def.areas.map((a, i) => (
              <div key={a.key} style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', padding: '8px 0', borderBottom: i < def.areas.length - 1 ? '1px solid #eee6d8' : 'none' }}>
                <span style={{ color: 'var(--ink, #1c1a17)' }}>{a.name}</span>
                <span><strong>{scores[i]}</strong> · {band(scores[i])}</span>
              </div>
            ))}
            <p style={{ fontSize: '12px', marginTop: '10px', opacity: 0.8 }}>There is no overall score. Each one shows where to look first, not how good you are.</p>
          </section>
          <section style={box}>
            <h2 style={h2}>Three actions for this month</h2>
            <ol style={{ paddingLeft: '20px', lineHeight: 1.6, margin: 0 }}>{actions.map((a, i) => <li key={i} style={{ marginBottom: '6px' }}>{a}</li>)}</ol>
            {def.extra && <p style={{ lineHeight: 1.6, margin: '12px 0 0' }}>{def.extra}</p>}
          </section>
          <section style={box}>
            <h2 style={h2}>Your next step</h2>
            <p style={{ lineHeight: 1.6, margin: '0 0 8px' }}><strong>See the whole picture:</strong> the free MOMENT Discovery looks at your goal, six growth areas and how you like to decide, in about 3 minutes. <Link href="/discovery" style={{ color: 'var(--gold-deep)' }}>Take the MOMENT Discovery</Link>.</p>
            <p style={{ lineHeight: 1.6, margin: 0 }}><strong>Facing a big decision?</strong> A free 20-minute fit call with Himanshou looks at it with you, and checks honestly whether working together fits, with no obligation. {fitExternal
              ? <a href={fitHref} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--gold-deep)' }}>Choose a time for my fit call</a>
              : <Link href={fitHref} style={{ color: 'var(--gold-deep)' }}>Apply for a free fit call</Link>}.</p>
          </section>
          <section style={box}>
            <h2 style={h2}>Keep a copy</h2>
            <p style={{ lineHeight: 1.6, margin: '0 0 12px' }}>Your result is saved. Keep a copy now with one tap.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              <a href={fromNaksh} target="_blank" rel="noopener noreferrer" style={pill(true)}>Get it on WhatsApp from NAKSH369</a>
              <button type="button" onClick={() => window.print()} style={pill(false)}>Print or save as PDF</button>
            </div>
          </section>
        </>
      )}

      <p style={{ fontSize: '12px', marginTop: '32px', opacity: 0.75, lineHeight: 1.6 }}>A free self-reflection tool from NAKSH369, a brand of Mehtta Nova FZCO, Dubai. It is not a psychological, medical, legal or financial assessment, and no result is guaranteed.</p>
    </main>
  );
}
