'use client';
import { useState } from 'react';
import Link from 'next/link';

// Shared details form for the free NAKSH369 tools (29 Dec 2026). Name, country, email and WhatsApp, the disclaimer
// and consent are required before the full result or the planner opens. Saved in the private funnel.tool_results table
// through the tool-lead edge function; the page opens only once the server confirms a saved record (it returns an id).
const TOOL_SAVE = 'https://kmngwicqfohaczxmpeyk.supabase.co/functions/v1/tool-lead';

const box: React.CSSProperties = { background: '#fff', border: '1px solid var(--line, #e5ddd0)', borderRadius: '14px', padding: '20px', marginBottom: '16px' };
const h2: React.CSSProperties = { fontFamily: 'var(--f-display)', fontWeight: 400, fontSize: '24px', color: 'var(--teal-deep)', margin: '0 0 10px' };
const q: React.CSSProperties = { fontSize: '15px', lineHeight: 1.5, color: 'var(--ink, #1c1a17)', margin: '0 0 8px', display: 'block' };
const input: React.CSSProperties = { width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #d9d2c5', fontSize: '15px', fontFamily: 'inherit', boxSizing: 'border-box' };
const check: React.CSSProperties = { display: 'flex', gap: '10px', alignItems: 'flex-start', fontSize: '14px', lineHeight: 1.5, margin: '8px 0' };
export const pill = (on: boolean): React.CSSProperties => ({ padding: '10px 16px', borderRadius: '999px', border: on ? '1px solid var(--gold-deep, #B8862B)' : '1px solid #d9d2c5', background: on ? 'var(--gold-deep, #B8862B)' : '#fff', color: on ? '#fff' : 'var(--ink, #1c1a17)', fontSize: '14px', cursor: 'pointer', textDecoration: 'none', display: 'inline-block' });

export type SavedLead = { id: string; name: string; email: string; whatsapp: string };

export default function ToolLeadForm({ tool, answers, title, intro, button, onSaved, onBack }: {
  tool: string; answers: number[]; title: string; intro: string; button: string;
  onSaved: (lead: SavedLead) => void; onBack?: () => void;
}) {
  const [f, setF] = useState({ name: '', country: '', email: '', whatsapp: '', company: '' });
  const [fit, setFit] = useState(false);
  const [insights, setInsights] = useState(false);
  const [disclaimer, setDisclaimer] = useState(false);
  const [store, setStore] = useState(false);
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF(p => ({ ...p, [k]: e.target.value }));
  const emailOk = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.trim());
  const wa = f.whatsapp.replace(/[\s()-]/g, '');
  const waOk = /^\+?\d{7,15}$/.test(wa);
  const missing = [
    !f.name.trim() && 'your name', !f.country.trim() && 'your country', !emailOk && 'a valid email',
    !waOk && 'a WhatsApp number with country code', !disclaimer && 'the disclaimer tick', !store && 'the consent tick',
  ].filter(Boolean) as string[];

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setTried(true);
    if (missing.length || busy) return;
    setBusy(true); setErr('');
    try {
      const utm: Record<string, string> = {};
      const sp = new URLSearchParams(window.location.search);
      ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach(k => { const v = sp.get(k); if (v) utm[k] = v.slice(0, 100); });
      const r = await fetch(TOOL_SAVE, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tool, answers, name: f.name, country: f.country, email: f.email, whatsapp: wa, company: f.company,
          consent: store, disclaimer_accepted: disclaimer, optin_fit_contact: fit, optin_email_insights: insights,
          utm, referrer: (document.referrer || '').slice(0, 300),
        }),
      });
      const d = await r.json().catch(() => ({}));
      if (d.error === 'rate_limited') { setErr('This email or WhatsApp number has already used this tool several times today. Please come back tomorrow, or message us on WhatsApp.'); return; }
      if (!r.ok || !d.ok || typeof d.id !== 'string' || !d.id) throw new Error('failed');
      onSaved({ id: d.id, name: f.name.trim(), email: f.email.trim(), whatsapp: wa });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setErr('We could not save your details just now. Please try again in a minute, or message us on WhatsApp.');
    } finally { setBusy(false); }
  }

  return (
    <section style={box}>
      <h2 style={h2}>{title}</h2>
      <p style={{ lineHeight: 1.6, margin: '0 0 14px' }}>{intro}</p>
      <form onSubmit={submit} noValidate>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '12px' }}>
          <div><label htmlFor="t_name" style={q}>Your name</label><input id="t_name" style={input} autoComplete="name" maxLength={120} value={f.name} onChange={set('name')} /></div>
          <div><label htmlFor="t_country" style={q}>Country you live in</label><input id="t_country" style={input} autoComplete="country-name" maxLength={80} value={f.country} onChange={set('country')} /></div>
          <div><label htmlFor="t_email" style={q}>Email</label><input id="t_email" type="email" style={input} autoComplete="email" maxLength={200} value={f.email} onChange={set('email')} /></div>
          <div><label htmlFor="t_wa" style={q}>WhatsApp, with country code</label><input id="t_wa" type="tel" style={input} autoComplete="tel" placeholder="+971..." maxLength={30} value={f.whatsapp} onChange={set('whatsapp')} /></div>
        </div>
        <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.company} onChange={set('company')} style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px' }} />
        <div style={{ marginTop: '14px' }}>
          <span style={q}>Tick only what you want.</span>
          <label style={check}><input type="checkbox" checked={insights} onChange={e => setInsights(e.target.checked)} /> <span>Free MOMENT insights by email, at most twice a week.</span></label>
          <label style={check}><input type="checkbox" checked={fit} onChange={e => setFit(e.target.checked)} /> <span>Contact me about a free 20-minute fit call with Himanshou.</span></label>
        </div>
        <div style={{ marginTop: '14px', padding: '14px', borderRadius: '10px', background: '#faf6ee', border: '1px solid #eee6d8' }}>
          <p style={{ fontSize: '14px', lineHeight: 1.6, margin: 0 }}>This free tool is a self-reflection exercise to help you see your strengths and your next practical steps. It does not predict the future or guarantee any result, and it is not medical, psychological, legal or financial advice. Your choices stay yours.</p>
          <label style={check}><input type="checkbox" checked={disclaimer} onChange={e => setDisclaimer(e.target.checked)} /> <span>I have read and accept this disclaimer.</span></label>
          <label style={check}><input type="checkbox" checked={store} onChange={e => setStore(e.target.checked)} /> <span>I agree that NAKSH369 (Mehtta Nova FZCO, Dubai) may store my answers and contact details and send my result to my email and WhatsApp, as described in the <Link href="/privacy" style={{ color: 'var(--gold-deep)' }}>privacy policy</Link>. They are never sold or shared, and I can ask for them to be deleted at any time.</span></label>
        </div>
        {tried && missing.length > 0 && <p style={{ color: '#a33', fontSize: '14px' }}>Please add {missing.length > 1 ? `${missing.slice(0, -1).join(', ')} and ${missing[missing.length - 1]}` : missing[0]}.</p>}
        {err && <p style={{ color: '#a33', fontSize: '14px' }}>{err}</p>}
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '10px' }}>
          <button type="submit" disabled={busy} style={{ ...pill(true), opacity: missing.length || busy ? 0.6 : 1 }}>{busy ? 'Saving…' : button}</button>
          {onBack && <button type="button" onClick={onBack} style={pill(false)}>Back</button>}
        </div>
      </form>
    </section>
  );
}
