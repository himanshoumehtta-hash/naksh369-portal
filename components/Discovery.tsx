'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

// MOMENT Discovery: a free five-minute guided questionnaire. Scored in the browser; nothing is sent or stored.
// Six self-ratings from 1 to 5, each scored x20. 20 to 40 = priority to explore, 60 = developing, 80 to 100 = relative strength.

type Track = 'life' | 'business';
type Item = { letter: string; name: string; statement: Record<Track, string>; action: Record<Track, string> };

const ITEMS: Item[] = [
  { letter: 'M', name: 'Mindset',
    statement: { life: 'When things feel uncertain, I respond with a clear head rather than worry.', business: 'When a deal or a month goes badly, I follow through instead of stalling.' },
    action: { life: 'Write down the one decision you are avoiding, and one small step you can take on it this week.', business: 'Review one lost deal this week and write down one lesson to keep.' } },
  { letter: 'O', name: 'Objectives',
    statement: { life: 'I have one clear goal for the next 90 days.', business: 'I have a clear revenue or pipeline goal for the next 90 days.' },
    action: { life: 'Write one goal for the next 90 days in a single sentence, with a date.', business: 'Write your revenue or pipeline target for the next 90 days, and the number of deals it needs.' } },
  { letter: 'M', name: 'Market',
    statement: { life: 'I have looked properly at the career options open to me.', business: 'I know who my buyer is, what I offer and why they buy.' },
    action: { life: 'List three roles or paths open to you, and speak to one person in one of them this week.', business: 'Write your buyer, your offer and why they buy in three lines, and test it on two prospects.' } },
  { letter: 'E', name: 'Execution',
    statement: { life: 'I follow a weekly action plan for my goal.', business: 'I do outreach and follow-up every week, in a way I can repeat.' },
    action: { life: 'Block three 30-minute slots in your calendar this week for your goal.', business: 'Set two fixed outreach slots a week and one follow-up rule, and keep them this week.' } },
  { letter: 'N', name: 'Navigation',
    statement: { life: 'I know my options, my limits and the trade-offs between them.', business: 'I know my bottlenecks, my capacity and my main risks.' },
    action: { life: 'Write your top two options, with what each one costs you and what it gives you.', business: 'Name the one task that most slows your sales, and decide whether to drop, delegate or fix it.' } },
  { letter: 'T', name: 'Technology',
    statement: { life: 'I use simple tools, such as a calendar, notes or AI, to support my plan.', business: 'My CRM and automation support my selling.' },
    action: { life: 'Pick one tool, such as your calendar or an AI assistant, and use it every day this week for your plan.', business: 'Log every lead this week in one place, and set one automatic follow-up reminder.' } },
];

const SCALE = [
  { v: 1, t: 'Not at all' },
  { v: 2, t: 'A little' },
  { v: 3, t: 'Sometimes' },
  { v: 4, t: 'Mostly' },
  { v: 5, t: 'Fully' },
];

function band(score: number) {
  if (score <= 40) return 'Priority to explore';
  if (score <= 60) return 'Developing';
  return 'Relative strength';
}

const WA = '918355904017';

const box: React.CSSProperties = { background: '#fff', border: '1px solid var(--line, #e5ddd0)', borderRadius: '14px', padding: '20px', marginBottom: '16px' };
const btn = (on: boolean): React.CSSProperties => ({ padding: '9px 12px', borderRadius: '999px', border: on ? '1px solid var(--gold-deep, #B8862B)' : '1px solid #d9d2c5', background: on ? 'var(--gold-deep, #B8862B)' : '#fff', color: on ? '#fff' : 'var(--ink, #1c1a17)', fontSize: '13px', cursor: 'pointer' });
const h2: React.CSSProperties = { fontFamily: 'var(--f-display)', fontWeight: 400, fontSize: '24px', color: 'var(--teal-deep)', margin: '0 0 10px' };

export default function Discovery() {
  const [track, setTrack] = useState<Track | null>(null);
  const [ans, setAns] = useState<number[]>(Array(6).fill(0));
  const [done, setDone] = useState(false);

  const complete = ans.every(a => a > 0);
  const scores = ans.map(a => a * 20);
  const actions = useMemo(() => {
    if (!track) return [];
    return ITEMS.map((it, i) => ({ i, s: scores[i] }))
      .sort((a, b) => a.s - b.s || a.i - b.i)
      .slice(0, 3)
      .map(x => ITEMS[x.i].action[track]);
  }, [track, scores.join(',')]); // eslint-disable-line react-hooks/exhaustive-deps

  function reset() { setTrack(null); setAns(Array(6).fill(0)); setDone(false); }

  const waApp = `https://wa.me/${WA}?text=${encodeURIComponent('Hello NAKSH369, I took the MOMENT Discovery. Please tell me when the NAKSH369 app launches.')}`;
  const waSession = `https://wa.me/${WA}?text=${encodeURIComponent('Hello NAKSH369, I took the MOMENT Discovery and would like a free 20-minute fit call with Himanshou.')}`;

  return (
    <main style={{ maxWidth: '760px', margin: '0 auto', padding: 'clamp(40px,6vw,80px) 20px', fontFamily: 'var(--f-sans)', color: 'var(--warm-mid)' }}>
      <Link href="/" style={{ fontFamily: 'var(--f-caps)', fontSize: '11px', letterSpacing: '2px', color: 'var(--gold-deep)', textDecoration: 'none' }}>NAKSH369 · Know Your Moment®</Link>
      <h1 style={{ fontFamily: 'var(--f-display)', fontWeight: 300, fontSize: 'clamp(28px,4vw,44px)', lineHeight: 1.15, color: 'var(--teal-deep)', margin: '18px 0 12px' }}>The MOMENT Discovery</h1>
      <p style={{ fontSize: '16px', lineHeight: 1.6, margin: '0 0 8px' }}>A free five-minute check on where you stand: <strong>M</strong>indset, <strong>O</strong>bjectives, <strong>M</strong>arket, <strong>E</strong>xecution, <strong>N</strong>avigation and <strong>T</strong>echnology. You get a score for each, and three actions for this week.</p>
      <p style={{ fontSize: '13px', lineHeight: 1.6, margin: '0 0 24px', opacity: 0.8 }}>This is a guided questionnaire, not AI. It is scored on your device, and nothing you enter is sent or stored. It asks no birth details, and it says nothing about personality, health or destiny.</p>

      {!track && (
        <section style={box}>
          <h2 style={h2}>Which fits you best?</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <button type="button" style={btn(false)} onClick={() => setTrack('life')}>My life and career</button>
            <button type="button" style={btn(false)} onClick={() => setTrack('business')}>My business and sales</button>
          </div>
        </section>
      )}

      {track && !done && (
        <>
          {ITEMS.map((it, i) => (
            <section key={i} style={box}>
              <div style={{ fontFamily: 'var(--f-caps)', fontSize: '11px', letterSpacing: '2px', color: 'var(--gold-deep)' }}>{it.letter} · {it.name.toUpperCase()}</div>
              <p style={{ fontSize: '16px', lineHeight: 1.5, color: 'var(--ink, #1c1a17)', margin: '8px 0 12px' }}>{it.statement[track]}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }} role="radiogroup" aria-label={it.name}>
                {SCALE.map(o => (
                  <button key={o.v} type="button" role="radio" aria-checked={ans[i] === o.v} style={btn(ans[i] === o.v)}
                    onClick={() => setAns(a => a.map((x, j) => (j === i ? o.v : x)))}>{o.v} · {o.t}</button>
                ))}
              </div>
            </section>
          ))}
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button type="button" disabled={!complete} onClick={() => setDone(true)} style={{ ...btn(true), opacity: complete ? 1 : 0.5, padding: '12px 22px' }}>See my result</button>
            <button type="button" onClick={reset} style={btn(false)}>Start again</button>
          </div>
        </>
      )}

      {track && done && (
        <>
          <section style={box}>
            <h2 style={h2}>Your MOMENT scores</h2>
            {ITEMS.map((it, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', padding: '8px 0', borderBottom: i < 5 ? '1px solid #eee6d8' : 'none' }}>
                <span style={{ color: 'var(--ink, #1c1a17)' }}>{it.letter} · {it.name}</span>
                <span><strong>{scores[i]}</strong> · {band(scores[i])}</span>
              </div>
            ))}
            <p style={{ fontSize: '12px', marginTop: '10px', opacity: 0.8 }}>There is no overall score. Each one shows where to look first, not how good you are.</p>
          </section>
          <section style={box}>
            <h2 style={h2}>Three actions for this week</h2>
            <ol style={{ paddingLeft: '20px', lineHeight: 1.6, margin: 0 }}>
              {actions.map((a, i) => <li key={i} style={{ marginBottom: '6px' }}>{a}</li>)}
            </ol>
          </section>
          <section style={box}>
            <h2 style={h2}>Two ways to go on</h2>
            <p style={{ lineHeight: 1.6, margin: '0 0 6px' }}><strong>On your own:</strong> the NAKSH369 app, coming soon, for self-guided growth. <a href={waApp} style={{ color: 'var(--gold-deep)' }}>Tell me when it launches</a>.</p>
            <p style={{ lineHeight: 1.6, margin: 0 }}><strong>With Himanshou:</strong> a free 20-minute fit call (valued at <s>AED 750</s>), then the 90-Day Mentoring Programme if it fits. He strategises and hand-holds. You lead the change. <Link href="/apply" style={{ color: 'var(--gold-deep)' }}>Apply for a fit call</Link> or <a href={waSession} style={{ color: 'var(--gold-deep)' }}>ask on WhatsApp</a>.</p>
          </section>
          <p style={{ fontSize: '13px' }}>Want your free Vedic birth chart as well? <Link href="/free-chart" style={{ color: 'var(--gold-deep)' }}>Make it here</Link>.</p>
          <button type="button" onClick={reset} style={btn(false)}>Take it again</button>
        </>
      )}

      <p style={{ fontSize: '12px', marginTop: '32px', opacity: 0.75, lineHeight: 1.6 }}>The MOMENT Discovery is a self-reflection exercise from NAKSH369, a brand of Mehtta Nova FZCO, Dubai. It is not a psychological, medical, legal or financial assessment.</p>
    </main>
  );
}
