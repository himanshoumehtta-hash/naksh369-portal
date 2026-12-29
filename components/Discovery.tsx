'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { STYLE_QUESTIONS, STYLES, decisionStyle } from '@/lib/decisionStyle';
import { FIT_CALL_BOOKING_URL, fitCallLink } from '@/lib/booking';

// MOMENT Discovery: a free five-minute guided questionnaire, scored in the browser.
// Goal questions (his wording, 24 Dec 2026) come first. Form v2 (24 Dec): before the result shows, the visitor gives name, country,
// email and WhatsApp, accepts the disclaimer and agrees to storage. The result is stored in the private funnel.discovery_results table
// through the discovery-save edge function, with email and WhatsApp copies marked "queued". Nothing is sent automatically until
// AUTO_SEND is switched on with a sender; meanwhile the visitor keeps a copy with the WhatsApp, email and print buttons.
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
// Turn on only once an email and WhatsApp sender actually delivers the queued copies.
const AUTO_SEND = false;
const SAVE_ENDPOINT = 'https://kmngwicqfohaczxmpeyk.supabase.co/functions/v1/discovery-save';
const EVENT_ENDPOINT = 'https://kmngwicqfohaczxmpeyk.supabase.co/functions/v1/discovery-event';

// Anonymous step counts (no names or contact details): a random id kept for this browser tab only.
function logStep(step: 'view' | 'start' | 'goals' | 'ratings' | 'completed') {
  try {
    let sid = sessionStorage.getItem('n369_dsid');
    if (!sid) { sid = Math.random().toString(36).slice(2, 12) + Date.now().toString(36); sessionStorage.setItem('n369_dsid', sid); }
    const sp = new URLSearchParams(window.location.search);
    let referrer_host = '';
    try { referrer_host = document.referrer ? new URL(document.referrer).hostname : ''; } catch { /* ignore */ }
    if (referrer_host === window.location.hostname) referrer_host = '';
    fetch(EVENT_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, keepalive: true,
      body: JSON.stringify({ session_id: sid, step, utm_source: (sp.get('utm_source') || '').slice(0, 100), referrer_host }) }).catch(() => {});
  } catch { /* counting must never block the visitor */ }
}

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
  // Decision-style quiz (28 Dec 2026): five multiple-choice questions after the six ratings.
  const [styleStep, setStyleStep] = useState(false);
  const [sAns, setSAns] = useState<number[]>(Array(STYLE_QUESTIONS.length).fill(-1));
  // Details step (required before the result shows)
  const [detailsStep, setDetailsStep] = useState(false);
  // Short first result (27 Dec): one strength, one area to explore and one action show before any contact details are asked.
  const [preview, setPreview] = useState(false);
  const [f, setF] = useState({ name: '', country: '', language: 'English', email: '', whatsapp: '', instagram: '', facebook: '', company: '' });
  const [channel, setChannel] = useState<'email' | 'whatsapp'>('whatsapp');
  const [opt, setOpt] = useState({ email: false, whatsapp: false, app: false, fit: false });
  const [savedId, setSavedId] = useState('');
  const [disclaimer, setDisclaimer] = useState(false);
  const [store, setStore] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [tried, setTried] = useState(false);

  useEffect(() => { logStep('view'); }, []);
  useEffect(() => { if (track) logStep('start'); }, [track]);
  useEffect(() => { if (goalsDone) logStep('goals'); }, [goalsDone]);
  // 'ratings' now means the six ratings are done and the short first result is showing.
  useEffect(() => { if (preview) logStep('ratings'); }, [preview]);
  useEffect(() => { if (done) logStep('completed'); }, [done]);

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
  const style = decisionStyle(sAns);
  const styleInfo = style ? STYLES[style.main] : null;
  const styleAlso = style?.also ? STYLES[style.also] : null;
  const styleComplete = sAns.every(a => a >= 0);
  const hiIdx = scores.reduce((b, s, i) => (s > scores[b] ? i : b), 0);
  const loIdx = scores.reduce((b, s, i) => (s < scores[b] ? i : b), 0);
  const even = scores[hiIdx] === scores[loIdx];

  function reset() {
    setTrack(null); setGoal(null); setOutcome(''); setBlocker(''); setGoalsDone(false);
    setAns(Array(6).fill(0)); setSAns(Array(STYLE_QUESTIONS.length).fill(-1)); setStyleStep(false); setDone(false); setPreview(false); setDetailsStep(false); setErr(''); setTried(false);
  }
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF(p => ({ ...p, [k]: e.target.value }));
  const emailOk = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.trim());
  const waOk = /^\+?\d{7,15}$/.test(f.whatsapp.replace(/[\s()-]/g, ''));
  const saveReady = !!(f.name.trim() && f.country.trim() && emailOk && waOk && disclaimer && store);
  const missing = [
    !f.name.trim() && 'your name', !f.country.trim() && 'your country', !emailOk && 'a valid email',
    !waOk && 'a WhatsApp number with country code', !disclaimer && 'the disclaimer tick', !store && 'the consent tick',
  ].filter(Boolean) as string[];

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setTried(true);
    if (!saveReady || busy || !track || !goal) return;
    setBusy(true); setErr('');
    try {
      let tz = '';
      try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { /* ignore */ }
      const utm: Record<string, string> = {};
      const sp = new URLSearchParams(window.location.search);
      ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach(k => { const v = sp.get(k); if (v) utm[k] = v.slice(0, 100); });
      const referrer = (document.referrer || '').slice(0, 300);
      const r = await fetch(SAVE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          form_version: 2, source: 'website_discovery', utm, referrer, track, goal_area: goal, outcome, blocker, scores, style_answers: styleComplete ? sAns : [], decision_style: style?.main || '',
          name: f.name, country: f.country, tz, language: f.language, preferred_channel: channel,
          email: f.email, whatsapp: f.whatsapp.replace(/[\s()-]/g, ''), instagram: f.instagram, facebook: f.facebook, company: f.company,
          consent_store: store, disclaimer_accepted: disclaimer, optin_email_insights: opt.email, optin_whatsapp_insights: opt.whatsapp, optin_app_launch: opt.app, optin_fit_contact: opt.fit,
        }),
      });
      const d = await r.json().catch(() => ({}));
      if (d.error === 'rate_limited') { setErr('This email or WhatsApp number has already taken the Discovery several times today. Please come back tomorrow, or message us on WhatsApp.'); return; }
      // The result opens only once the server confirms a saved record (it returns the record's id).
      if (!r.ok || !d.ok || typeof d.id !== 'string' || !d.id) throw new Error(d.error || 'failed');
      setSavedId(d.id);
      setDone(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setErr('We could not prepare your result just now. Please try again in a minute, or message us on WhatsApp.');
    } finally { setBusy(false); }
  }

  const summary = () => {
    if (!track) return '';
    const lines = [
      'My MOMENT Discovery result (NAKSH369)',
      `Goal: ${goalInfo?.t || ''}${outcome.trim() ? ` - ${outcome.trim()}` : ''}`,
      `Idea for this week: ${goalInfo?.insight || ''}`,
      ...(styleInfo ? [`Decision style: ${styleInfo.name}${styleAlso ? ` (with ${styleAlso.name})` : ''}. ${styleInfo.tip}`] : []),
      '',
      'Scores:',
      ...ITEMS.map((it, i) => `${it.letter} ${it.name}: ${scores[i]} (${band(scores[i])})`),
      '',
      'Three actions for this week:',
      ...actions.map((a, i) => `${i + 1}. ${a}`),
      '',
      path === 'growth_blueprint' ? 'Next step: a free 20-minute fit call, https://www.naksh369.com/apply' : 'Next step: my free personal report, https://www.naksh369.com/free-chart',
    ];
    return lines.join('\n');
  };
  const ownWa = f.whatsapp.replace(/[^\d]/g, '');
  const copyWa = `https://wa.me/${ownWa}?text=${encodeURIComponent(summary())}`;
  const fromNaksh = `https://wa.me/${WA}?text=${encodeURIComponent(`Hello NAKSH369, please send me my MOMENT Discovery result on WhatsApp.\n\n${summary()}`)}`;
  const copyMail = `mailto:${encodeURIComponent(f.email.trim())}?subject=${encodeURIComponent('My MOMENT Discovery result')}&body=${encodeURIComponent(summary())}`;

  const waApp = `https://wa.me/${WA}?text=${encodeURIComponent('Hello NAKSH369, I took the MOMENT Discovery. Please tell me when the NAKSH369 app launches.')}`;

  return (
    <main style={{ maxWidth: '760px', margin: '0 auto', padding: 'clamp(40px,6vw,80px) 20px', fontFamily: 'var(--f-sans)', color: 'var(--warm-mid)' }}>
      <Link href="/" style={{ fontFamily: 'var(--f-caps)', fontSize: '11px', letterSpacing: '2px', color: 'var(--gold-deep)', textDecoration: 'none' }}>NAKSH369 · Know Your Moment®</Link>
      <h1 style={{ fontFamily: 'var(--f-display)', fontWeight: 300, fontSize: 'clamp(28px,4vw,44px)', lineHeight: 1.15, color: 'var(--teal-deep)', margin: '18px 0 12px' }}>The MOMENT Discovery</h1>
      <p style={{ fontSize: '17px', lineHeight: 1.6, margin: '0 0 8px', color: 'var(--ink, #1c1a17)' }}>For founders and professionals with a big decision or a growth goal in front of them. Free, about 3 minutes.</p>
      <p style={{ fontSize: '16px', lineHeight: 1.6, margin: '0 0 8px' }}>Pick the goal that matters to you, rate <strong>M</strong>indset, <strong>O</strong>bjectives, <strong>M</strong>arket, <strong>E</strong>xecution, <strong>N</strong>avigation and <strong>T</strong>echnology, then answer five quick questions on how you like to decide. You see your decision style, your strongest area, the area to explore first and one action straight away. Your full result, with all six scores and three actions, can follow by email or WhatsApp.</p>
      <p style={{ fontSize: '14px', lineHeight: 1.6, margin: '0 0 8px' }}>Built by Himanshou Mehtta, Life &amp; Growth Strategist, who spent a decade building services businesses for global technology companies.</p>
      <p style={{ fontSize: '14px', lineHeight: 1.6, margin: '0 0 8px' }}>Prefer to talk it through? <Link href="/apply" style={{ color: 'var(--gold-deep)' }}>Book a free 20-minute fit call</Link>.</p>
      <p style={{ fontSize: '13px', lineHeight: 1.6, margin: '0 0 24px', opacity: 0.8 }}>This is a guided questionnaire, not AI. It asks no birth details, and it says nothing about health or destiny. The decision-style questions are a light reflection, not a psychological or personality test.</p>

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

      {track && goalsDone && !styleStep && !preview && !detailsStep && !done && (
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
            <button type="button" disabled={!complete} onClick={() => { setStyleStep(true); window.scrollTo({ top: 0, behavior: 'smooth' }); }} style={{ ...btn(true), opacity: complete ? 1 : 0.5, padding: '12px 22px' }}>Next: your decision style</button>
            <button type="button" onClick={reset} style={btn(false)}>Start again</button>
          </div>
        </>
      )}

      {track && styleStep && !preview && !detailsStep && !done && (
        <>
          <section style={box}>
            <h2 style={h2}>Your decision style</h2>
            <p style={{ lineHeight: 1.6, margin: 0 }}>Five quick questions on how you like to make decisions. Pick the answer that sounds most like you. There are no right or wrong answers, and every style has its own strengths.</p>
            <p style={small}>A light reflection to help you decide well, not a psychological or personality test.</p>
          </section>
          {STYLE_QUESTIONS.map((sq, i) => (
            <section key={i} style={box}>
              <span style={q}>{i + 1}. {sq.q}</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }} role="radiogroup" aria-label={sq.q}>
                {sq.options.map((o, j) => (
                  <button key={j} type="button" role="radio" aria-checked={sAns[i] === j} style={{ ...btn(sAns[i] === j), textAlign: 'left', borderRadius: '12px' }}
                    onClick={() => setSAns(a => a.map((x, k) => (k === i ? j : x)))}>{o}</button>
                ))}
              </div>
            </section>
          ))}
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button type="button" disabled={!styleComplete} onClick={() => { setPreview(true); window.scrollTo({ top: 0, behavior: 'smooth' }); }} style={{ ...btn(true), opacity: styleComplete ? 1 : 0.5, padding: '12px 22px' }}>See my first result</button>
            <button type="button" onClick={() => setStyleStep(false)} style={btn(false)}>Back to my ratings</button>
          </div>
        </>
      )}

      {track && preview && !detailsStep && !done && (
        <section style={box}>
          <h2 style={h2}>Your first result</h2>
          {styleInfo && <p style={{ lineHeight: 1.6, margin: '0 0 8px', color: 'var(--ink, #1c1a17)' }}><strong>Your decision style: {styleInfo.name}.</strong> {styleInfo.line}</p>}
          {even ? (
            <p style={{ lineHeight: 1.6, margin: '0 0 8px', color: 'var(--ink, #1c1a17)' }}>You rated all six areas the same, at {scores[0]} ({band(scores[0])}). A good place to start is <strong>{ITEMS[loIdx].name}</strong>.</p>
          ) : (
            <>
              <p style={{ lineHeight: 1.6, margin: '0 0 8px', color: 'var(--ink, #1c1a17)' }}><strong>Your strongest area:</strong> {ITEMS[hiIdx].name}, at {scores[hiIdx]} ({band(scores[hiIdx])}).</p>
              <p style={{ lineHeight: 1.6, margin: '0 0 8px', color: 'var(--ink, #1c1a17)' }}><strong>The area to explore first:</strong> {ITEMS[loIdx].name}, at {scores[loIdx]} ({band(scores[loIdx])}).</p>
            </>
          )}
          <p style={{ lineHeight: 1.6, margin: '0 0 14px' }}><strong>One action for this week:</strong> {ITEMS[loIdx].action[track]}</p>
          <p style={{ lineHeight: 1.6, margin: '0 0 14px' }}>Your full result has your decision style in full, all six scores, three actions for this week and a free next step for your goal. Tell us where to send it, and we keep a copy for you.</p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button type="button" onClick={() => { setDetailsStep(true); window.scrollTo({ top: 0, behavior: 'smooth' }); }} style={{ ...btn(true), padding: '12px 22px' }}>Get my full result</button>
            <button type="button" onClick={() => setPreview(false)} style={btn(false)}>Change my answers</button>
          </div>
          {path === 'growth_blueprint' && <p style={{ lineHeight: 1.6, margin: '14px 0 0' }}>Prefer to talk it through? <Link href="/apply" style={{ color: 'var(--gold-deep)' }}>Book a free 20-minute fit call</Link> with Himanshou.</p>}
        </section>
      )}

      {track && detailsStep && !done && (
        <section style={box}>
          <h2 style={h2}>Where should we send your result?</h2>
          <p style={{ lineHeight: 1.6, margin: '0 0 14px' }}>Your full result is ready. Add your details so we can keep it for you and send you a copy. Optional extras are clearly marked, and nothing is ticked for you.</p>
              <form onSubmit={save} noValidate>
            <label htmlFor="s_name" style={q}>Your name</label>
            <input id="s_name" style={input} autoComplete="name" value={f.name} onChange={set('name')} maxLength={120} />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '12px', marginTop: '12px' }}>
              <div><label htmlFor="s_country" style={q}>Country you live in</label><input id="s_country" style={input} autoComplete="country-name" value={f.country} onChange={set('country')} maxLength={80} /></div>
              <div><label htmlFor="s_lang" style={q}>Preferred language</label>
                <select id="s_lang" style={input} value={f.language} onChange={set('language')}>{LANGS_OPT.map(l => <option key={l}>{l}</option>)}</select></div>
            </div>
            <span style={{ ...q, marginTop: '16px' }}>Where do you prefer to hear from us?</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }} role="radiogroup" aria-label="Preferred contact channel">
              <button type="button" role="radio" aria-checked={channel === 'email'} style={btn(channel === 'email')} onClick={() => setChannel('email')}>Email</button>
              <button type="button" role="radio" aria-checked={channel === 'whatsapp'} style={btn(channel === 'whatsapp')} onClick={() => setChannel('whatsapp')}>WhatsApp</button>
            </div>
            <p style={small}>Your result goes to both. This only sets which one we use first.</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '12px', marginTop: '12px' }}>
              <div><label htmlFor="s_email" style={q}>Email</label><input id="s_email" type="email" style={input} autoComplete="email" value={f.email} onChange={set('email')} maxLength={200} /></div>
              <div><label htmlFor="s_wa" style={q}>WhatsApp, with country code</label><input id="s_wa" type="tel" style={input} autoComplete="tel" placeholder="+971..." value={f.whatsapp} onChange={set('whatsapp')} maxLength={30} /></div>
              <div><label htmlFor="s_ig" style={q}>Instagram handle (optional)</label><input id="s_ig" style={input} placeholder="@yourname" value={f.instagram} onChange={set('instagram')} maxLength={80} /></div>
              <div><label htmlFor="s_fb" style={q}>Facebook profile or page link (optional)</label><input id="s_fb" style={input} value={f.facebook} onChange={set('facebook')} maxLength={200} /></div>
            </div>
            <p style={small}>Social handles help Himanshou understand your work or business before a call. We never ask for passwords, and a handle is not permission to message you there.</p>
            <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.company} onChange={set('company')} style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px' }} />
            <div style={{ marginTop: '14px' }}>
              <span style={q}>What would you like from us? Tick only what you want.</span>
              {<label style={check}><input type="checkbox" checked={opt.email} onChange={e => setOpt(o => ({ ...o, email: e.target.checked }))} /> <span>Free MOMENT insights by email, at most twice a week.</span></label>}
              {<label style={check}><input type="checkbox" checked={opt.whatsapp} onChange={e => setOpt(o => ({ ...o, whatsapp: e.target.checked }))} /> <span>Free MOMENT insights on WhatsApp, at most once a week. Reply STOP at any time.</span></label>}
              <label style={check}><input type="checkbox" checked={opt.app} onChange={e => setOpt(o => ({ ...o, app: e.target.checked }))} /> <span>Tell me when the NAKSH369 app launches.</span></label>
              <label style={check}><input type="checkbox" checked={opt.fit} onChange={e => setOpt(o => ({ ...o, fit: e.target.checked }))} /> <span>Contact me about a free fit call with Himanshou.</span></label>
            </div>
            <div style={{ marginTop: '18px', padding: '14px', borderRadius: '10px', background: '#faf6ee', border: '1px solid #eee6d8' }}>
              <span style={{ ...q, margin: '0 0 6px' }}>Please read before you see your full result</span>
              <p style={{ fontSize: '14px', lineHeight: 1.6, margin: 0 }}>The MOMENT Discovery is a self-reflection exercise to help you see your strengths and your next practical steps. It does not predict the future or guarantee any result. It is not medical, psychological, legal or financial advice, so for those please speak to a qualified professional. Your choices and your next steps stay yours.</p>
              <label style={check}><input type="checkbox" checked={disclaimer} onChange={e => setDisclaimer(e.target.checked)} /> <span>I have read and accept this disclaimer.</span></label>
              <label style={check}><input type="checkbox" checked={store} onChange={e => setStore(e.target.checked)} /> <span>I agree that NAKSH369 (Mehtta Nova FZCO, Dubai) may store my answers and contact details and send my result to my email and WhatsApp, as described in the <Link href="/privacy" style={{ color: 'var(--gold-deep)' }}>privacy policy</Link>. They are never sold or shared, and I can ask for them to be deleted at any time.</span></label>
            </div>
            {tried && missing.length > 0 && <p style={{ color: '#a33', fontSize: '14px' }}>To see your result, please add {missing.length > 1 ? `${missing.slice(0, -1).join(', ')} and ${missing[missing.length - 1]}` : missing[0]}.</p>}
            {err && <p style={{ color: '#a33', fontSize: '14px' }}>{err}</p>}
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '10px' }}>
              <button type="submit" disabled={busy} style={{ ...btn(true), opacity: saveReady && !busy ? 1 : 0.6, padding: '12px 22px' }}>{busy ? 'Preparing your result…' : 'See my full result'}</button>
              <button type="button" onClick={() => setDetailsStep(false)} style={btn(false)}>Back to my first result</button>
            </div>
          </form>
        </section>
      )}

      {track && done && (
        <>
          <section style={box}>
            <h2 style={h2}>Your goal</h2>
            <p style={{ lineHeight: 1.6, margin: 0, color: 'var(--ink, #1c1a17)' }}><strong>{goalInfo?.t}</strong>{outcome.trim() ? <>: “{outcome.trim()}”</> : null}</p>
            <p style={{ lineHeight: 1.6, margin: '10px 0 0' }}><strong>One idea for this week:</strong> {goalInfo?.insight}</p>
          </section>
          {styleInfo && (
            <section style={box}>
              <h2 style={h2}>Your decision style: {styleInfo.name}</h2>
              <p style={{ lineHeight: 1.6, margin: '0 0 8px', color: 'var(--ink, #1c1a17)' }}>{styleInfo.line}{styleAlso ? ` You also share a lot with ${styleAlso.name}.` : ''}</p>
              <p style={{ lineHeight: 1.6, margin: '0 0 8px' }}><strong>Your strength:</strong> {styleInfo.strength}</p>
              <p style={{ lineHeight: 1.6, margin: '0 0 8px' }}><strong>Worth watching:</strong> {styleInfo.watch}</p>
              <p style={{ lineHeight: 1.6, margin: 0 }}><strong>Try this:</strong> {styleInfo.tip}</p>
              <p style={small}>A light reflection on how you like to decide, not a psychological or personality assessment.</p>
            </section>
          )}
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
              {FIT_CALL_BOOKING_URL ? (<>
                <p style={{ lineHeight: 1.6, margin: '0 0 8px' }}><strong>Ready to act in the next 90 days?</strong> Book a free 20-minute fit call. Himanshou checks honestly whether the Growth Blueprint fits: AED 7,500 for 90 days and 12 weekly one-to-one sessions, with AI automation planned in.</p>
                <p style={{ margin: '0 0 10px' }}><a href={fitCallLink({ name: f.name, email: f.email, ref: savedId, source: 'discovery' })} target="_blank" rel="noopener noreferrer" style={{ ...btn(true), display: 'inline-block', textDecoration: 'none', padding: '12px 22px' }}>Choose a time in Himanshou's calendar</a></p>
              </>) : (
                <p style={{ lineHeight: 1.6, margin: '0 0 8px' }}><strong>Ready to act in the next 90 days?</strong> Apply for a free 20-minute fit call. Himanshou checks honestly whether the Growth Blueprint fits: AED 7,500 for 90 days and 12 weekly one-to-one sessions, with AI automation planned in. <Link href="/apply" style={{ color: 'var(--gold-deep)' }}>Apply for a fit call</Link>.</p>
              )}
              <p style={{ lineHeight: 1.6, margin: 0 }}><strong>Not ready yet?</strong> Keep the three actions above, and take the Discovery again in a week to see what moved.</p>
            </section>
          )}

          <section style={box}>
            <h2 style={h2}>Keep a copy</h2>
            <p style={{ lineHeight: 1.6, margin: '0 0 12px' }}>{AUTO_SEND
              ? 'Your result is saved, and a copy is on its way to your email and WhatsApp. You can also keep one now.'
              : 'Your result is saved. Keep a copy now with one tap.'}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              <a href={fromNaksh} target="_blank" rel="noopener noreferrer" style={{ ...btn(true), textDecoration: 'none' }}>Get it on WhatsApp from NAKSH369</a>
              {ownWa && <a href={copyWa} target="_blank" rel="noopener noreferrer" style={{ ...btn(false), textDecoration: 'none' }}>Save it in my own WhatsApp</a>}
              {f.email.trim() && <a href={copyMail} style={{ ...btn(false), textDecoration: 'none' }}>Email it to me</a>}
              <button type="button" onClick={() => window.print()} style={btn(false)}>Print or save as PDF</button>
            </div>
            <p style={small}>We only contact you for the topics you ticked, and you can ask us to delete your details at any time.</p>
          </section>

          <button type="button" onClick={reset} style={btn(false)}>Take it again</button>
        </>
      )}

      <p style={{ fontSize: '12px', marginTop: '32px', opacity: 0.75, lineHeight: 1.6 }}>The MOMENT Discovery is a self-reflection exercise from NAKSH369, a brand of Mehtta Nova FZCO, Dubai. It is not a psychological, medical, legal or financial assessment.</p>
    </main>
  );
}
