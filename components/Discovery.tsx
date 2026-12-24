'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

// MOMENT Discovery: a free five-minute guided questionnaire, scored in the browser.
// Goal questions (his wording, 24 Dec 2026) come first. Nothing is sent unless the visitor chooses "Save my results",
// which stores the result in the private funnel.discovery_results table through the discovery-save edge function (test mode, sends nothing).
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
const SAVE_ENDPOINT = 'https://kmngwicqfohaczxmpeyk.supabase.co/functions/v1/discovery-save';

type Goal = 'career' | 'relationships' | 'family' | 'money' | 'learning' | 'happiness' | 'wellbeing' | 'business';
const GOALS: { v: Goal; t: string; insight: string }[] = [
  { v: 'career', t: 'Career', insight: 'Before a career move, ask yourself: what am I moving towards, not just away from?' },
  { v: 'relationships', t: 'Relationships', insight: 'Pick one conversation you have been putting off, and write down how you would like to open it.' },
  { v: 'family', t: 'Family', insight: 'Choose one family decision that is waiting, and agree a date to talk it through together.' },
  { v: 'money', t: 'Money habits', insight: 'Write down every spend for seven days before you change anything. The pattern is the first insight.' },
  { v: 'learning', t: 'Learning', insight: 'Block 20 minutes a day for one skill, and keep it for a week before adding anything else.' },
  { v: 'happiness', t: 'Happiness', insight: 'List three moments from last week that gave you energy, and plan one more like them this week.' },
  { v: 'wellbeing', t: 'Well-being', insight: 'Pick one small daily habit, such as a walk or a fixed bedtime, and keep it for seven days.' },
  { v: 'business', t: 'My business', insight: 'If a deal stalls, ask who owns the next decision. Try this on one opportunity today.' },
];
const LANGS_OPT = ['English', 'Hindi', 'Arabic', 'Spanish', 'French', 'German'];

const box: React.CSSProperties = { background: '#fff', border: '1px solid var(--line, #e5ddd0)', borderRadius: '14px', padding: '20px', marginBottom: '16px' };
const btn = (on: boolean): React.CSSProperties => ({ padding: '9px 12px', borderRadius: '999px', border: on ? '1px solid var(--gold-deep, #B8862B)' : '1px solid #d9d2c5', background: on ? 'var(--gold-deep, #B8862B)' : '#fff', color: on ? '#fff' : 'var(--ink, #1c1a17)', fontSize: '13px', cursor: 'pointer' });
const h2: React.CSSProperties = { fontFamily: 'var(--f-display)', fontWeight: 400, fontSize: '24px', color: 'var(--teal-deep)', margin: '0 0 10px' };
const q: React.CSSProperties = { fontSize: '16px', lineHeight: 1.5, color: 'var(--ink, #1c1a17)', margin: '0 0 10px', display: 'block' };
const input: React.CSSProperties = { width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #d9d2c5', fontSize: '15px', fontFamily: 'inherit', boxSizing: 'border-box' };
const small: React.CSSProperties = { fontSize: '12px', lineHeight: 1.5, opacity: 0.8, margin: '4px 0 0' };
const check: React.CSSProperties = { display: 'flex', gap: '10px', alignItems: 'flex-start', fontSize: '14px', lineHeight: 1.5, margin: '8px 0' };

export default function Discovery() {
  const [track, setTrack] = useState<Track | null>(null);
  const [goal, setGoal] = useState<Goal | null>(null);
  const [outcome, setOutcome] = useState('');
  const [blocker, setBlocker] = useState('');
  const [goalsDone, setGoalsDone] = useState(false);
  const [ans, setAns] = useState<number[]>(Array(6).fill(0));
  const [done, setDone] = useState(false);
  // Save my results (optional)
  const [showSave, setShowSave] = useState(false);
  const [f, setF] = useState({ name: '', country: '', language: 'English', email: '', whatsapp: '', instagram: '', facebook: '', company: '' });
  const [channel, setChannel] = useState<'email' | 'whatsapp' | ''>('');
  const [opt, setOpt] = useState({ email: false, whatsapp: false, app: false, fit: false });
  const [store, setStore] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [saved, setSaved] = useState(false);

  const complete = ans.every(a => a > 0);
  const scores = ans.map(a => a * 20);
  const actions = useMemo(() => {
    if (!track) return [];
    return ITEMS.map((it, i) => ({ i, s: scores[i] }))
      .sort((a, b) => a.s - b.s || a.i - b.i)
      .slice(0, 3)
      .map(x => ITEMS[x.i].action[track]);
  }, [track, scores.join(',')]); // eslint-disable-line react-hooks/exhaustive-deps
  const path: 'personal' | 'growth_blueprint' = track === 'business' || goal === 'business' ? 'growth_blueprint' : 'personal';
  const goalInfo = GOALS.find(g => g.v === goal);

  function reset() {
    setTrack(null); setGoal(null); setOutcome(''); setBlocker(''); setGoalsDone(false);
    setAns(Array(6).fill(0)); setDone(false); setShowSave(false); setSaved(false); setErr('');
  }
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF(p => ({ ...p, [k]: e.target.value }));
  const emailOk = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.trim());
  const waOk = /^\+?\d{7,15}$/.test(f.whatsapp.replace(/[\s()-]/g, ''));
  const saveReady = f.name.trim() && channel && (channel === 'email' ? emailOk : waOk) && (!f.email.trim() || emailOk) && store;

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!saveReady || busy || !track || !goal) return;
    setBusy(true); setErr('');
    try {
      let tz = '';
      try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { /* ignore */ }
      const utm: Record<string, string> = {};
      const sp = new URLSearchParams(window.location.search);
      ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach(k => { const v = sp.get(k); if (v) utm[k] = v.slice(0, 100); });
      const r = await fetch(SAVE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'website_discovery', utm, track, goal_area: goal, outcome, blocker, scores,
          name: f.name, country: f.country, tz, language: f.language, preferred_channel: channel,
          email: f.email, whatsapp: f.whatsapp.replace(/[\s()-]/g, ''), instagram: f.instagram, facebook: f.facebook, company: f.company,
          consent_store: store, optin_email_insights: opt.email, optin_whatsapp_insights: opt.whatsapp, optin_app_launch: opt.app, optin_fit_contact: opt.fit,
        }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d.ok) throw new Error(d.error || 'failed');
      setSaved(true);
    } catch {
      setErr('Your results could not be saved just now. Please try again in a minute.');
    } finally { setBusy(false); }
  }

  const waApp = `https://wa.me/${WA}?text=${encodeURIComponent('Hello NAKSH369, I took the MOMENT Discovery. Please tell me when the NAKSH369 app launches.')}`;

  return (
    <main style={{ maxWidth: '760px', margin: '0 auto', padding: 'clamp(40px,6vw,80px) 20px', fontFamily: 'var(--f-sans)', color: 'var(--warm-mid)' }}>
      <Link href="/" style={{ fontFamily: 'var(--f-caps)', fontSize: '11px', letterSpacing: '2px', color: 'var(--gold-deep)', textDecoration: 'none' }}>NAKSH369 · Know Your Moment®</Link>
      <h1 style={{ fontFamily: 'var(--f-display)', fontWeight: 300, fontSize: 'clamp(28px,4vw,44px)', lineHeight: 1.15, color: 'var(--teal-deep)', margin: '18px 0 12px' }}>The MOMENT Discovery</h1>
      <p style={{ fontSize: '16px', lineHeight: 1.6, margin: '0 0 8px' }}>A free five-minute check on where you stand. Start with the goal that matters to you, then rate <strong>M</strong>indset, <strong>O</strong>bjectives, <strong>M</strong>arket, <strong>E</strong>xecution, <strong>N</strong>avigation and <strong>T</strong>echnology. You get a score for each, three actions for this week, and a free next step for your goal.</p>
      <p style={{ fontSize: '13px', lineHeight: 1.6, margin: '0 0 24px', opacity: 0.8 }}>This is a guided questionnaire, not AI. It is scored on your device, and nothing you enter is sent unless you choose to save your results at the end. It asks no birth details, and it says nothing about personality, health or destiny.</p>

      {!track && (
        <section style={box}>
          <h2 style={h2}>Which fits you best?</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <button type="button" style={btn(false)} onClick={() => setTrack('life')}>My life and career</button>
            <button type="button" style={btn(false)} onClick={() => { setTrack('business'); setGoal('business'); }}>My business and sales</button>
          </div>
        </section>
      )}

      {track && !goalsDone && (
        <>
          <section style={box}>
            <span style={q}>1. If you could improve one area of your life or business in the next 90 days, what would it be?</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }} role="radiogroup" aria-label="Area to improve">
              {GOALS.map(g => <button key={g.v} type="button" role="radio" aria-checked={goal === g.v} style={btn(goal === g.v)} onClick={() => setGoal(g.v)}>{g.t}</button>)}
            </div>
          </section>
          <section style={box}>
            <label htmlFor="d_outcome" style={q}>2. What specific outcome would make you feel genuinely successful?</label>
            <input id="d_outcome" style={input} maxLength={500} value={outcome} onChange={e => setOutcome(e.target.value)} placeholder="One sentence, for example: a new role by March" />
            <p style={small}>Optional.</p>
          </section>
          <section style={box}>
            <label htmlFor="d_blocker" style={q}>3. What is holding you back, despite everything you have already tried?</label>
            <textarea id="d_blocker" style={{ ...input, minHeight: '80px' }} maxLength={1000} value={blocker} onChange={e => setBlocker(e.target.value)} />
            <p style={small}>Optional. Skip it if you prefer.</p>
          </section>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '16px' }}>
            <button type="button" disabled={!goal} onClick={() => setGoalsDone(true)} style={{ ...btn(true), opacity: goal ? 1 : 0.5, padding: '12px 22px' }}>Next: six quick ratings</button>
            <button type="button" onClick={reset} style={btn(false)}>Start again</button>
          </div>
        </>
      )}

      {track && goalsDone && !done && (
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
            <h2 style={h2}>Your goal</h2>
            <p style={{ lineHeight: 1.6, margin: 0, color: 'var(--ink, #1c1a17)' }}><strong>{goalInfo?.t}</strong>{outcome.trim() ? <>: “{outcome.trim()}”</> : null}</p>
            <p style={{ lineHeight: 1.6, margin: '10px 0 0' }}><strong>One idea for this week:</strong> {goalInfo?.insight}</p>
          </section>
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
            <p style={{ lineHeight: 1.6, margin: '12px 0 0' }}><strong>A question to sit with:</strong> {path === 'growth_blueprint' ? 'If you could remove one growth bottleneck, which would make the greatest difference?' : 'What is one small decision you can make this week?'}</p>
          </section>

          {path === 'personal' ? (
            <section style={box}>
              <h2 style={h2}>Your free next step</h2>
              <p style={{ lineHeight: 1.6, margin: '0 0 8px' }}><strong>Your free personal report:</strong> your birth chart, the chapter you are in and the periods ahead, in plain language. <Link href="/free-chart" style={{ color: 'var(--gold-deep)' }}>Get my free report</Link>.</p>
              <p style={{ lineHeight: 1.6, margin: '0 0 8px' }}>When you want the full picture, the Life Map Reading is a 9-page personal report with your Activation Stack, on WhatsApp within 24 hours, for ₹1,499 / AED 69. <Link href="/readings" style={{ color: 'var(--gold-deep)' }}>See Personal Growth</Link>.</p>
              <p style={{ lineHeight: 1.6, margin: 0 }}>The NAKSH369 app, for daily guidance, is coming soon. <a href={waApp} style={{ color: 'var(--gold-deep)' }}>Tell me when it launches</a>.</p>
            </section>
          ) : (
            <section style={box}>
              <h2 style={h2}>Your next step</h2>
              <p style={{ lineHeight: 1.6, margin: '0 0 8px' }}><strong>Ready to act in the next 90 days?</strong> Apply for a free 20-minute fit call. Himanshou checks honestly whether the Growth Blueprint fits: AED 7,500 for 90 days and 12 weekly one-to-one sessions, with AI automation planned in. <Link href="/apply" style={{ color: 'var(--gold-deep)' }}>Apply for a fit call</Link>.</p>
              <p style={{ lineHeight: 1.6, margin: 0 }}><strong>Not ready yet?</strong> Keep the three actions above, and take the Discovery again in a week to see what moved.</p>
            </section>
          )}

          <section style={box}>
            <h2 style={h2}>Save my results</h2>
            {saved ? (
              <p style={{ lineHeight: 1.6, margin: 0 }}>Your results are saved. We will only contact you on the channel and for the topics you ticked, and you can ask us to delete your details at any time.</p>
            ) : !showSave ? (
              <>
                <p style={{ lineHeight: 1.6, margin: '0 0 12px' }}>Optional. Save your goal and scores, and choose whether you would like a free MOMENT insight now and then. Your result above is yours either way.</p>
                <button type="button" style={btn(false)} onClick={() => setShowSave(true)}>Save my results</button>
              </>
            ) : (
              <form onSubmit={save} noValidate>
                <label htmlFor="s_name" style={q}>Your name</label>
                <input id="s_name" style={input} autoComplete="name" value={f.name} onChange={set('name')} maxLength={120} />
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '12px', marginTop: '12px' }}>
                  <div><label htmlFor="s_country" style={q}>Country</label><input id="s_country" style={input} autoComplete="country-name" value={f.country} onChange={set('country')} maxLength={80} /></div>
                  <div><label htmlFor="s_lang" style={q}>Preferred language</label>
                    <select id="s_lang" style={input} value={f.language} onChange={set('language')}>{LANGS_OPT.map(l => <option key={l}>{l}</option>)}</select></div>
                </div>
                <span style={{ ...q, marginTop: '16px' }}>How should we reach you?</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }} role="radiogroup" aria-label="Preferred contact channel">
                  <button type="button" role="radio" aria-checked={channel === 'email'} style={btn(channel === 'email')} onClick={() => setChannel('email')}>Email</button>
                  <button type="button" role="radio" aria-checked={channel === 'whatsapp'} style={btn(channel === 'whatsapp')} onClick={() => setChannel('whatsapp')}>WhatsApp</button>
                </div>
                <p style={small}>We only need the one you choose. You can add the other if you like.</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '12px', marginTop: '12px' }}>
                  <div><label htmlFor="s_email" style={q}>Email{channel === 'email' ? '' : ' (optional)'}</label><input id="s_email" type="email" style={input} autoComplete="email" value={f.email} onChange={set('email')} maxLength={200} /></div>
                  <div><label htmlFor="s_wa" style={q}>WhatsApp, with country code{channel === 'whatsapp' ? '' : ' (optional)'}</label><input id="s_wa" type="tel" style={input} autoComplete="tel" placeholder="+971..." value={f.whatsapp} onChange={set('whatsapp')} maxLength={30} /></div>
                  <div><label htmlFor="s_ig" style={q}>Instagram handle (optional)</label><input id="s_ig" style={input} placeholder="@yourname" value={f.instagram} onChange={set('instagram')} maxLength={80} /></div>
                  <div><label htmlFor="s_fb" style={q}>Facebook profile or page link (optional)</label><input id="s_fb" style={input} value={f.facebook} onChange={set('facebook')} maxLength={200} /></div>
                </div>
                <p style={small}>Social handles help Himanshou understand your work or business before a call. We never ask for passwords, and a handle is not permission to message you there.</p>
                <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.company} onChange={set('company')} style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px' }} />
                <div style={{ marginTop: '14px' }}>
                  <span style={q}>What would you like from us? Tick only what you want.</span>
                  {f.email.trim() && <label style={check}><input type="checkbox" checked={opt.email} onChange={e => setOpt(o => ({ ...o, email: e.target.checked }))} /> <span>Free MOMENT insights by email, at most twice a week.</span></label>}
                  {f.whatsapp.trim() && <label style={check}><input type="checkbox" checked={opt.whatsapp} onChange={e => setOpt(o => ({ ...o, whatsapp: e.target.checked }))} /> <span>Free MOMENT insights on WhatsApp, at most once a week. Reply STOP at any time.</span></label>}
                  <label style={check}><input type="checkbox" checked={opt.app} onChange={e => setOpt(o => ({ ...o, app: e.target.checked }))} /> <span>Tell me when the NAKSH369 app launches.</span></label>
                  <label style={check}><input type="checkbox" checked={opt.fit} onChange={e => setOpt(o => ({ ...o, fit: e.target.checked }))} /> <span>Contact me about a free fit call with Himanshou.</span></label>
                </div>
                <label style={{ ...check, marginTop: '14px' }}><input type="checkbox" checked={store} onChange={e => setStore(e.target.checked)} /> <span>I agree that NAKSH369 (Mehtta Nova FZCO, Dubai) may store my answers and contact details to send what I ticked above, as described in the <Link href="/privacy" style={{ color: 'var(--gold-deep)' }}>privacy policy</Link>. They are never sold or shared, and I can ask for them to be deleted at any time.</span></label>
                {err && <p style={{ color: '#a33', fontSize: '14px' }}>{err}</p>}
                <button type="submit" disabled={!saveReady || busy} style={{ ...btn(true), opacity: saveReady && !busy ? 1 : 0.5, padding: '12px 22px', marginTop: '10px' }}>{busy ? 'Saving…' : 'Save my results'}</button>
              </form>
            )}
          </section>

          <button type="button" onClick={reset} style={btn(false)}>Take it again</button>
        </>
      )}

      <p style={{ fontSize: '12px', marginTop: '32px', opacity: 0.75, lineHeight: 1.6 }}>The MOMENT Discovery is a self-reflection exercise from NAKSH369, a brand of Mehtta Nova FZCO, Dubai. It is not a psychological, medical, legal or financial assessment.</p>
    </main>
  );
}
