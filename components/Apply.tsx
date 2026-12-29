'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FIT_CALL_BOOKING_URL, fitCallLink } from '@/lib/booking';

// Fit-call application. Sends the answers to the NAKSH369 funnel (Supabase edge function), which scores and
// routes them in a private database. Test mode: answers are saved, follow-up emails are not sent yet.

const ENDPOINT = 'https://kmngwicqfohaczxmpeyk.supabase.co/functions/v1/funnel-intake';
const WA = '918355904017';

type Opt = { v: string; t: string };
const LIFE_AREA: Opt[] = [
  { v: 'career', t: 'Career or job' },
  { v: 'business', t: 'My business' },
  { v: 'money', t: 'Money and wealth planning' },
  { v: 'relationships', t: 'Relationships and family' },
  { v: 'wellbeing', t: 'Health and well-being habits' },
  { v: 'growth', t: 'Personal growth and purpose' },
  { v: 'other', t: 'Something else' },
];
// The work-role question is asked only where it helps: career, business, money or "something else".
const WORK_AREAS = ['career', 'business', 'money', 'other'];
const DECISION_HINT: Record<string, string> = {
  career: 'For example: whether to accept a new role, or move country for work',
  business: 'For example: expanding into a new market, or hiring my first leader',
  money: 'For example: planning a property purchase, or a career break',
  relationships: 'For example: a big family decision, or rebuilding a relationship',
  wellbeing: 'For example: building a steady routine for fitness, sleep or weight',
  growth: 'For example: finding my next direction, or starting something of my own',
  other: 'Tell us in a sentence or two',
};
const TRIED_HINT: Record<string, string> = {
  wellbeing: 'For example: walking, a gym plan, a diet app or a coach',
  relationships: 'For example: talking it through, a counsellor or a mentor',
};
const CONTACT: Opt[] = [{ v: 'email', t: 'Email' }, { v: 'whatsapp', t: 'WhatsApp' }, { v: 'both', t: 'Both' }];
const INCOME: Opt[] = [
  { v: 'under_25k', t: 'Under US$25k (about AED 90k)' },
  { v: '25_60k', t: 'US$25k to 60k (AED 90k to 220k)' },
  { v: '60_120k', t: 'US$60k to 120k (AED 220k to 440k)' },
  { v: '120_250k', t: 'US$120k to 250k (AED 440k to 920k)' },
  { v: 'over_250k', t: 'Over US$250k (AED 920k)' },
  { v: 'prefer_not', t: 'Prefer not to say' },
];
const PERSONA: Opt[] = [
  { v: 'professional', t: 'Corporate professional' },
  { v: 'leader', t: 'CXO or senior leader' },
  { v: 'sales_leader', t: 'Sales leader' },
  { v: 'founder', t: 'Founder or business owner' },
  { v: 'after_40', t: 'Reinventing after 40' },
  { v: 'other', t: 'Other' },
  { v: 'na', t: 'Not relevant to my question' },
];
const DURATION: Opt[] = [{ v: 'under_1m', t: 'Under a month' }, { v: '1_6m', t: '1 to 6 months' }, { v: 'over_6m', t: 'Longer' }];
const HOURS: Opt[] = [{ v: 'under_1', t: 'Under 1 hour' }, { v: '1_3', t: '1 to 3 hours' }, { v: 'over_3', t: 'More than 3 hours' }];
const BUDGET: Opt[] = [{ v: 'now', t: 'Yes, now' }, { v: '3_months', t: 'Within 3 months' }, { v: 'unsure', t: 'Not sure yet' }, { v: 'not_now', t: 'Not now' }];
const SEEKING: Opt[] = [
  { v: 'guidance', t: 'Strategy and guidance' },
  { v: 'done_for_you', t: 'Someone to do the work for me' },
  { v: 'predictions', t: 'Predictions of what will happen' },
];

const box: React.CSSProperties = { background: '#fff', border: '1px solid var(--line, #e5ddd0)', borderRadius: '14px', padding: '20px', marginBottom: '16px' };
const h2: React.CSSProperties = { fontFamily: 'var(--f-display)', fontWeight: 400, fontSize: '24px', color: 'var(--teal-deep)', margin: '0 0 10px' };
const q: React.CSSProperties = { fontSize: '16px', lineHeight: 1.5, color: 'var(--ink, #1c1a17)', margin: '0 0 10px', display: 'block' };
const input: React.CSSProperties = { width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #d9d2c5', fontSize: '15px', fontFamily: 'inherit', boxSizing: 'border-box' };
const pill = (on: boolean): React.CSSProperties => ({ padding: '9px 12px', borderRadius: '999px', border: on ? '1px solid var(--gold-deep, #B8862B)' : '1px solid #d9d2c5', background: on ? 'var(--gold-deep, #B8862B)' : '#fff', color: on ? '#fff' : 'var(--ink, #1c1a17)', fontSize: '13px', cursor: 'pointer' });
const link: React.CSSProperties = { color: 'var(--gold-deep)' };

function Pills({ label, opts, value, onChange }: { label: string; opts: Opt[]; value: string; onChange: (v: string) => void }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }} role="radiogroup" aria-label={label}>
      {opts.map(o => (
        <button key={o.v} type="button" role="radio" aria-checked={value === o.v} style={pill(value === o.v)} onClick={() => onChange(o.v)}>{o.t}</button>
      ))}
    </div>
  );
}

type Result = { route: string; id?: string };

export default function Apply() {
  const [f, setF] = useState({ name: '', email: '', whatsapp: '', contact_pref: 'email', instagram: '', facebook: '', country: '', life_area: '', persona: '', decision: '', duration: '', tried: '', hours: '', budget: '', income_range: '', seeking: '', company: '' });
  const [optin, setOptin] = useState(false);
  const [consent, setConsent] = useState(false);
  const [disclaimer, setDisclaimer] = useState(false);
  const [tz, setTz] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [res, setRes] = useState<Result | null>(null);

  useEffect(() => { try { setTz(Intl.DateTimeFormat().resolvedOptions().timeZone || ''); } catch { /* ignore */ } }, []);
  const set = (k: keyof typeof f) => (v: string) => setF(p => ({ ...p, [k]: v }));

  const askRole = WORK_AREAS.includes(f.life_area);
  const persona = askRole ? f.persona : 'na';
  const wantsWa = f.contact_pref !== 'email';
  const waOk = !wantsWa || (f.whatsapp.replace(/\D/g, '').length >= 7 && optin);
  const ready = f.name.trim() && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.trim()) && waOk && f.life_area && persona && f.decision.trim() && f.duration && f.hours && f.budget && f.seeking && consent && disclaimer;
  let n = 0; const num = () => `${++n}. `;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!ready || busy) return;
    setBusy(true); setErr('');
    try {
      const utm: Record<string, string> = {};
      const sp = new URLSearchParams(window.location.search);
      ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach(k => { const v = sp.get(k); if (v) utm[k] = v.slice(0, 100); });
      const r = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...f, persona, tz, utm, source: 'website_apply', whatsapp_optin: optin, consent, disclaimer_accepted: disclaimer }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d.ok) throw new Error(d.error || 'failed');
      setRes({ route: d.route || 'thank_you', id: d.id });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setErr('Your application could not be sent just now. Please try again, or message us on WhatsApp.');
    } finally { setBusy(false); }
  }

  const ref = res?.id ? res.id.slice(0, 8).toUpperCase() : '';
  const waCall = `https://wa.me/${WA}?text=${encodeURIComponent(`Hello NAKSH369, I applied for a fit call (reference ${ref}). Please share a time for my free 20-minute call with Himanshou.`)}`;
  const waNova = `https://wa.me/${WA}?text=${encodeURIComponent(`Hello NAKSH369, I applied (reference ${ref}) and would like help building my systems and automation.`)}`;

  return (
    <main style={{ maxWidth: '760px', margin: '0 auto', padding: 'clamp(40px,6vw,80px) 20px', fontFamily: 'var(--f-sans)', color: 'var(--warm-mid)' }}>
      <Link href="/" style={{ fontFamily: 'var(--f-caps)', fontSize: '11px', letterSpacing: '2px', color: 'var(--gold-deep)', textDecoration: 'none' }}>NAKSH369 · Know Your Moment®</Link>

      {!res && (<>
        <h1 style={{ fontFamily: 'var(--f-display)', fontWeight: 300, fontSize: 'clamp(28px,4vw,44px)', lineHeight: 1.15, color: 'var(--teal-deep)', margin: '18px 0 12px' }}>Apply for a free 20-minute fit call</h1>
        <p style={{ fontSize: '16px', lineHeight: 1.6, margin: '0 0 8px' }}>A few short questions, about two minutes. Himanshou keeps his fit calls for people who are ready to act on a decision in the next 90 days, so everyone gets an honest next step, even if a call isn't the right one yet.</p>
        <p style={{ fontSize: '13px', lineHeight: 1.6, margin: '0 0 24px', opacity: 0.8 }}>The call is free, with no obligation. The Growth Blueprint, a 90-day programme, is AED 7,500 if it fits. No birth details are asked here.</p>

        <form onSubmit={submit} noValidate>
          <section style={box}>
            <h2 style={h2}>About you</h2>
            <label style={q}>Your name<input style={{ ...input, marginTop: '6px' }} value={f.name} maxLength={120} onChange={e => set('name')(e.target.value)} autoComplete="name" required /></label>
            <label style={q}>Email<input style={{ ...input, marginTop: '6px' }} type="email" value={f.email} maxLength={200} onChange={e => set('email')(e.target.value)} autoComplete="email" required /></label>
            <label style={q}>WhatsApp number, with country code (optional)<input style={{ ...input, marginTop: '6px' }} type="tel" value={f.whatsapp} maxLength={30} onChange={e => set('whatsapp')(e.target.value)} autoComplete="tel" /></label>
            <span style={q}>How would you like us to reply?</span>
            <Pills label="How would you like us to reply" opts={CONTACT} value={f.contact_pref} onChange={v => { set('contact_pref')(v); if (v !== 'email') setOptin(true); }} />
            <label style={{ ...q, fontSize: '14px', display: 'flex', gap: '8px', alignItems: 'flex-start', marginTop: '12px' }}><input type="checkbox" checked={optin} onChange={e => setOptin(e.target.checked)} style={{ marginTop: '4px' }} />You may contact me on WhatsApp about my application.</label>
            {wantsWa && !waOk && <p style={{ fontSize: '13px', margin: '0 0 10px', color: '#9b2c2c' }}>For WhatsApp, please add your number with country code and tick the box above.</p>}
            <label style={q}>Instagram handle (optional)<input style={{ ...input, marginTop: '6px' }} value={f.instagram} maxLength={100} placeholder="@yourname" onChange={e => set('instagram')(e.target.value)} autoComplete="off" /></label>
            <label style={{ ...q, margin: 0 }}>Facebook profile or page (optional)<input style={{ ...input, marginTop: '6px' }} value={f.facebook} maxLength={200} placeholder="facebook.com/yourname" onChange={e => set('facebook')(e.target.value)} autoComplete="off" /></label>
            {/* Hidden from people; bots tend to fill it. */}
            <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
              <label>Company<input tabIndex={-1} autoComplete="off" value={f.company} onChange={e => set('company')(e.target.value)} /></label>
            </div>
          </section>

          <section style={box}>
            <span style={q}>{num()}Which part of your life is this decision about?</span>
            <Pills label="Which part of your life is this about" opts={LIFE_AREA} value={f.life_area} onChange={set('life_area')} />
            {f.life_area === 'wellbeing' && <p style={{ fontSize: '12px', margin: '10px 0 0', opacity: 0.8 }}>Himanshou helps with the plan and the habits around it. He is not a doctor, so for any medical condition please keep following your doctor's advice.</p>}
          </section>
          {askRole && (
            <section style={box}>
              <span style={q}>{num()}Which describes you best?</span>
              <Pills label="Which describes you best" opts={PERSONA} value={f.persona} onChange={set('persona')} />
            </section>
          )}
          <section style={box}>
            <label style={q}>{num()}Which country are you in?<input style={{ ...input, marginTop: '6px' }} value={f.country} maxLength={80} onChange={e => set('country')(e.target.value)} autoComplete="country-name" /></label>
            <p style={{ fontSize: '12px', margin: 0, opacity: 0.75 }}>Your time zone{tz ? ` (${tz})` : ''} is picked up from your device so a call can be offered at a sensible hour.</p>
          </section>
          <section style={box}>
            <label style={q}>{num()}What is the one decision or change you're facing in the next 90 days?<textarea style={{ ...input, marginTop: '6px', minHeight: '90px' }} value={f.decision} maxLength={1000} placeholder={DECISION_HINT[f.life_area] || ''} onChange={e => set('decision')(e.target.value)} required /></label>
          </section>
          <section style={box}>
            <span style={q}>{num()}How long has it been on your mind?</span>
            <Pills label="How long has it been on your mind" opts={DURATION} value={f.duration} onChange={set('duration')} />
          </section>
          <section style={box}>
            <label style={q}>{num()}What have you already tried? (optional)<textarea style={{ ...input, marginTop: '6px', minHeight: '70px' }} value={f.tried} maxLength={1000} placeholder={TRIED_HINT[f.life_area] || ''} onChange={e => set('tried')(e.target.value)} /></label>
          </section>
          <section style={box}>
            <span style={q}>{num()}How many hours a week could you give to a plan?</span>
            <Pills label="Hours a week" opts={HOURS} value={f.hours} onChange={set('hours')} />
          </section>
          <section style={box}>
            <span style={q}>{num()}Himanshou's 90-day programme, the Growth Blueprint, is AED 7,500. Is that possible for you?</span>
            <Pills label="Programme budget" opts={BUDGET} value={f.budget} onChange={set('budget')} />
          </section>
          <section style={box}>
            <span style={q}>{num()}Roughly, what is your yearly income? (optional)</span>
            <p style={{ fontSize: '12px', margin: '0 0 10px', opacity: 0.8 }}>This helps Himanshou suggest the right option for you. It stays private, is never shared, and you can choose "Prefer not to say".</p>
            <Pills label="Yearly income range" opts={INCOME} value={f.income_range} onChange={set('income_range')} />
          </section>
          <section style={box}>
            <span style={q}>{num()}What are you looking for?</span>
            <Pills label="What are you looking for" opts={SEEKING} value={f.seeking} onChange={set('seeking')} />
          </section>

          <section style={box}>
            <label style={{ ...q, fontSize: '14px', display: 'flex', gap: '8px', alignItems: 'flex-start' }}><input type="checkbox" checked={disclaimer} onChange={e => setDisclaimer(e.target.checked)} style={{ marginTop: '4px' }} /><span>I have read the <Link href="/disclaimer" style={link}>NAKSH369 disclaimer</Link>. I understand this is guidance for reflection and planning, not a prediction, and not medical, legal or financial advice.</span></label>
            <label style={{ ...q, fontSize: '14px', display: 'flex', gap: '8px', alignItems: 'flex-start', margin: 0 }}><input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} style={{ marginTop: '4px' }} /><span>I agree that NAKSH369 (Mehtta Nova FZCO, Dubai) may store my answers, including any income range or social handles I chose to share, to review my application and contact me about it by the way I picked, as described in the <Link href="/privacy" style={link}>privacy policy</Link>.</span></label>
          </section>

          {err && <p role="alert" style={{ color: '#9b2c2c', fontSize: '14px' }}>{err}</p>}
          <button type="submit" disabled={!ready || busy} style={{ ...pill(true), padding: '12px 22px', fontSize: '15px', opacity: ready && !busy ? 1 : 0.5 }}>{busy ? 'Sending…' : 'Send my application'}</button>
        </form>
      </>)}

      {res && (
        <section style={{ ...box, marginTop: '24px' }}>
          {res.route === 'fit_call' && (<>
            <h1 style={h2}>You're a good fit for a call</h1>
            {FIT_CALL_BOOKING_URL ? (<>
              <p style={{ lineHeight: 1.6 }}>Thank you. Based on your answers, a free 20-minute fit call is the right next step. Pick a time that suits you in Himanshou's calendar, and you'll get a confirmation by email.</p>
              <p style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <a href={fitCallLink({ name: f.name, email: f.email, ref: res.id, source: 'apply' })} target="_blank" rel="noopener noreferrer" style={{ ...pill(true), display: 'inline-block', textDecoration: 'none', padding: '12px 22px' }}>Choose my time</a>
                <a href={waCall} style={{ ...pill(false), display: 'inline-block', textDecoration: 'none', padding: '12px 22px' }}>Or ask on WhatsApp</a>
              </p>
            </>) : (<>
              <p style={{ lineHeight: 1.6 }}>Thank you. Based on your answers, a free 20-minute fit call is the right next step. Please message us on WhatsApp to choose a time, and Himanshou will confirm it.</p>
              <p><a href={waCall} style={{ ...pill(true), display: 'inline-block', textDecoration: 'none', padding: '12px 22px' }}>Choose my time on WhatsApp</a></p>
            </>)}
          </>)}
          {res.route === 'masterclass' && (<>
            <h1 style={h2}>Thank you for applying</h1>
            <p style={{ lineHeight: 1.6 }}>A call may come a little later. The best next step now is Himanshou's live MOMENT Masterclass, and you'll hear about the next date. Meanwhile, the free <Link href="/discovery" style={link}>MOMENT Discovery</Link> gives you three actions for this week.</p>
          </>)}
          {res.route === 'ai_reports' && (<>
            <h1 style={h2}>Thank you for applying</h1>
            <p style={{ lineHeight: 1.6 }}>A good place to start is one of our <Link href="/readings" style={link}>timing reports and readings</Link>, or a 30-minute session with a NAKSH369 astrologer. You can come back and apply again whenever the time is right.</p>
          </>)}
          {res.route === 'mehtta_nova' && (<>
            <h1 style={h2}>Thank you for applying</h1>
            <p style={{ lineHeight: 1.6 }}>Himanshou's own work is strategy and guidance. For building systems and automation, our Mehtta Nova team can help.</p>
            <p><a href={waNova} style={link}>Message the team on WhatsApp</a></p>
          </>)}
          {res.route === 'guidance_note' && (<>
            <h1 style={h2}>Thank you for applying</h1>
            <p style={{ lineHeight: 1.6 }}>NAKSH369 offers guidance on timing and decisions, rather than predictions of what will happen. Many people start with one of our <Link href="/readings" style={link}>readings</Link>, or with the free <Link href="/discovery" style={link}>MOMENT Discovery</Link>, which gives you three practical actions for this week.</p>
            <p style={{ lineHeight: 1.6 }}>If you are facing a specific decision, you are welcome to apply again and choose "Strategy and guidance".</p>
          </>)}
          {res.route === 'decline_predictions' && (<>
            <h1 style={h2}>Thank you for applying</h1>
            <p style={{ lineHeight: 1.6 }}>NAKSH369 offers guidance for reflection and planning. We don't predict death, gambling, share prices, or legal or financial outcomes, so we're not able to help with this request.</p>
          </>)}
          {res.route === 'care_referral' && (<>
            <h1 style={h2}>Thank you for sharing this</h1>
            <p style={{ lineHeight: 1.6 }}>What you describe deserves proper care, and Himanshou is not a doctor or counsellor. Please speak with a doctor, a counsellor or someone you trust. If you are in danger right now, please call your local emergency number.</p>
          </>)}
          {!['fit_call', 'masterclass', 'ai_reports', 'mehtta_nova', 'guidance_note', 'decline_predictions', 'care_referral'].includes(res.route) && (<>
            <h1 style={h2}>Thank you for applying</h1>
            <p style={{ lineHeight: 1.6 }}>We've received your application.</p>
          </>)}
          {ref && <p style={{ fontSize: '12px', opacity: 0.75, marginBottom: 0 }}>Your reference: {ref}</p>}
        </section>
      )}

      <p style={{ fontSize: '12px', marginTop: '32px', opacity: 0.75, lineHeight: 1.6 }}>NAKSH369 is a brand of Mehtta Nova FZCO, Dubai. Guidance for reflection, never a prediction.</p>
    </main>
  );
}
