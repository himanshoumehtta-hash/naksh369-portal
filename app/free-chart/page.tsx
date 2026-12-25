'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { CURRENCIES, PRICES, detectCurrency, saveCurrency, type Cur } from '@/lib/currency';
import PaymentDisclaimer, { consentLine, nowUtc, CONSENT_VERSION } from '@/components/PaymentDisclaimer';
import ConsentCheck from '@/components/ConsentCheck';
import LegalLinks from '@/components/LegalLinks';
import { localClockInfo, fixedOffsetToUtc } from '@/lib/localTime';
import MomentReport from '@/components/MomentReport';
import YearMap from '@/components/YearMap';
import type { LifeMap as Report } from '@/lib/freeReport';
import { computeChart, localToUtc, SIGNS, SIGNS_HI, SIGN_LORDS, birthNumber, destinyNumber, type Chart } from '@/lib/jyotish';

// ── Settings ────────────────────────────────────────────────────────────────
const WA = '918355904017';
// Where a visitor in each currency can pay in advance on this page.
// 'aani' = Mehtta Nova FZCO Mashreq merchant QR (UAE bank apps), 'upi' = UPI QR (India), 'none' = not open yet.
const PAY: Record<Cur, 'aani' | 'upi' | 'none'> = { AED: 'aani', INR: 'none', USD: 'none', GBP: 'none', EUR: 'none', AUD: 'none', SGD: 'none' };
// Optional: the n8n lead-intake webhook. When set, consented leads are saved to the private leads sheet.
const LEAD_WEBHOOK = process.env.NEXT_PUBLIC_LEAD_WEBHOOK || '';
const PLACES = process.env.NEXT_PUBLIC_PLACES_BASE || '/places/';
// 25 Dec 2026: name, email, WhatsApp and consent are saved in NAKSH369's own Supabase before the report shows (birth details are not stored).
const LEAD_SAVE = 'https://kmngwicqfohaczxmpeyk.supabase.co/functions/v1/free-chart-lead';
const CUR_COUNTRY: Record<Cur, string> = { AED: 'UAE', INR: 'India', SGD: 'Singapore', GBP: 'UK', AUD: 'Australia', USD: 'USA', EUR: 'Other' };

const TIERS = [
  { id: 'ask', name: 'Ask', what: 'One specific question, with a chart-grounded answer on WhatsApp within 24 hours' },
  { id: 'spark', name: 'Spark', what: 'One focused reading with an Activation Stack, within 24 hours' },
  { id: 'bp', name: 'Life Map Reading', what: '9-page personal report with an Activation Stack, on WhatsApp within 24 hours' },
] as const;
const TYPES = ['Vedic astrology', 'Numerology', 'Tarot', 'Palmistry', 'Car numerology', 'Muhurat: property', 'Muhurat: marriage', 'Muhurat: interview'];
/** Timing reports are one fixed product each, priced like Spark. */
const TIMING = new Set(['Car numerology', 'Muhurat: property', 'Muhurat: marriage', 'Muhurat: interview']);
const dmy = (iso: string) => { const [y, m, d] = iso.split('-'); return iso ? `${d}/${m}/${y}` : ''; };
const LANGS = ['English', 'Hindi', 'Arabic (with translation support)', 'Spanish (with translation support)', 'French (with translation support)', 'German (with translation support)'];
const ABBR: Record<string, string> = { Sun: 'Su', Moon: 'Mo', Mars: 'Ma', Mercury: 'Me', Jupiter: 'Ju', Venus: 'Ve', Saturn: 'Sa', Rahu: 'Ra', Ketu: 'Ke' };
const NUM_WORDS: Record<number, string> = {
  1: 'The Leader — independent, pioneering, driven', 2: 'The Diplomat — cooperative, sensitive, harmonious', 3: 'The Creator — expressive, social, imaginative',
  4: 'The Builder — practical, disciplined, reliable', 5: 'The Explorer — adventurous, freedom-loving, adaptable', 6: 'The Nurturer — caring, responsible, family-oriented',
  7: 'The Seeker — introspective, analytical, spiritual', 8: 'The Achiever — ambitious, authoritative, material success', 9: 'The Humanitarian — compassionate, idealistic, universal',
};

// ── Places (GeoNames data, CC BY 4.0) ───────────────────────────────────────
type Place = { name: string; cc: string; lat: number; lon: number; tz: string; pop: number };
const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const cache: Record<string, any> = {};
async function loadJson(path: string) { if (!cache[path]) cache[path] = fetch(path).then(r => r.json()); return cache[path]; }
async function searchPlaces(q: string): Promise<Place[]> {
  const f = fold(q.split(',')[0]);
  if (f.length < 2) return [];
  const key = /[a-z]/.test(f[0]) ? f[0] : '_';
  const [rows, tzs] = await Promise.all([loadJson(`${PLACES}${key}.json`), loadJson(`${PLACES}tz.json`)]);
  const starts: Place[] = [], has: Place[] = [];
  for (const r of rows as any[]) {
    const n = fold(r[0]);
    const p = { name: r[0], cc: r[1], lat: r[2], lon: r[3], tz: tzs[r[4]], pop: r[5] };
    if (n.startsWith(f)) starts.push(p); else if (n.includes(f) && has.length < 8) has.push(p);
    if (starts.length >= 8) break;
  }
  return [...starts, ...has].slice(0, 8);
}
let regionNames: Intl.DisplayNames | null = null;
const countryName = (cc: string) => { try { regionNames ||= new Intl.DisplayNames(['en'], { type: 'region' }); return regionNames.of(cc) || cc; } catch { return cc; } };

// ── Styles ──────────────────────────────────────────────────────────────────
const input: React.CSSProperties = { width: '100%', padding: '11px 13px', fontFamily: 'var(--f-sans)', fontSize: '15px', color: 'var(--warm-dark)', background: 'var(--cream-2)', border: '1px solid var(--line)', outline: 'none', display: 'block' };
const label: React.CSSProperties = { fontFamily: 'var(--f-caps)', fontSize: '10px', letterSpacing: '2px', color: 'var(--gold-deep)', marginBottom: '6px', display: 'block' };
const card: React.CSSProperties = { background: 'var(--cream)', border: '1px solid var(--line)', padding: 'clamp(20px,4vw,32px)', marginBottom: '20px' };
const h2: React.CSSProperties = { fontFamily: 'var(--f-display)', fontWeight: 400, fontSize: 'clamp(22px,3vw,30px)', color: 'var(--teal-deep)', margin: '0 0 14px' };
const btn: React.CSSProperties = { background: 'var(--teal-deep)', color: 'var(--cream)', border: 'none', padding: '14px 26px', fontFamily: 'var(--f-caps)', fontSize: '12px', letterSpacing: '2.5px', cursor: 'pointer' };
const small: React.CSSProperties = { fontFamily: 'var(--f-sans)', fontSize: '12px', lineHeight: 1.6, color: 'var(--warm-muted)' };
const fmtDate = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const offsetText = (min: number) => { const sec = Math.round(Math.abs(min) * 60); const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s2 = sec % 60; return `${min < 0 ? '-' : '+'}${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}${s2 ? `:${String(s2).padStart(2, '0')}` : ''}`; };
const dms = (deg: number) => { const d = Math.floor(deg); const m = Math.floor((deg - d) * 60); return `${d}°${String(m).padStart(2, '0')}′`; };

// ── North Indian D1 chart ───────────────────────────────────────────────────
const HOUSE_XY: [number, number][] = [[200, 108], [100, 50], [48, 100], [108, 200], [48, 300], [100, 352], [200, 300], [300, 352], [352, 300], [292, 200], [352, 100], [300, 50]];
const SIGN_XY: [number, number][] = [[200, 178], [100, 18], [18, 100], [178, 200], [18, 300], [100, 384], [200, 222], [300, 384], [382, 300], [222, 200], [382, 100], [300, 18]];
function NorthChart({ chart, firstSign, title }: { chart: Chart; firstSign: number; title: string }) {
  const byHouse: string[][] = Array.from({ length: 12 }, () => []);
  for (const p of chart.planets) byHouse[(p.sign - firstSign + 12) % 12].push(ABBR[p.name] + (p.retro ? '℞' : ''));
  if (chart.lagna && firstSign === chart.lagna.sign) byHouse[0].unshift('Asc');
  const stroke = 'var(--gold-deep)';
  return (
    <figure style={{ margin: 0 }}>
      <svg viewBox="0 0 400 400" style={{ width: '100%', maxWidth: '400px', display: 'block', margin: '0 auto', background: 'var(--cream-2)' }} role="img" aria-label={title}>
        <rect x="1" y="1" width="398" height="398" fill="none" stroke={stroke} strokeWidth="1.5" />
        <path d="M1 1 L399 399 M399 1 L1 399 M200 1 L399 200 L200 399 L1 200 Z" fill="none" stroke={stroke} strokeWidth="1" />
        {HOUSE_XY.map(([x, y], h) => (
          <g key={h}>
            <text x={SIGN_XY[h][0]} y={SIGN_XY[h][1]} textAnchor="middle" dominantBaseline="middle" fontSize="12" fill="var(--warm-muted)" fontFamily="var(--f-sans)">{((firstSign + h) % 12) + 1}</text>
            {byHouse[h].map((t, i) => (
              <text key={t} x={x} y={y + (i - (byHouse[h].length - 1) / 2) * 16} textAnchor="middle" dominantBaseline="middle" fontSize="14" fontWeight={t === 'Asc' ? 700 : 600} fill={t === 'Asc' ? 'var(--saff-deep)' : 'var(--teal-deep)'} fontFamily="var(--f-sans)">{t}</text>
            ))}
          </g>
        ))}
      </svg>
      <figcaption style={{ ...small, textAlign: 'center', marginTop: '8px' }}>{title}</figcaption>
    </figure>
  );
}

// ── Page ────────────────────────────────────────────────────────────────────
export default function FreeChartPage() {
  const [cur, setCur] = useState<Cur>('USD');
  useEffect(() => { setCur(detectCurrency()); }, []);

  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [tob, setTob] = useState('');
  const [noTime, setNoTime] = useState(false);
  const [placeText, setPlaceText] = useState('');
  const [place, setPlace] = useState<Place | null>(null);
  const [options, setOptions] = useState<Place[]>([]);
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [hp, setHp] = useState('');
  const [saving, setSaving] = useState(false);
  const [consent, setConsent] = useState(false);
  const [consentAt, setConsentAt] = useState('');
  const [err, setErr] = useState('');
  const [chart, setChart] = useState<Chart | null>(null);
  const [clockPick, setClockPick] = useState('');
  const [clockUsed, setClockUsed] = useState('');
  const [report, setReport] = useState<Report | null>(null);
  const [reportState, setReportState] = useState<'idle' | 'loading' | 'failed'>('idle');

  const [tier, setTier] = useState<'ask' | 'spark' | 'bp'>('ask');
  const [rtype, setRtype] = useState(TYPES[0]);
  const [lang, setLang] = useState(LANGS[0]);
  const [question, setQuestion] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [eventPlace, setEventPlace] = useState('');
  const [plates, setPlates] = useState('');
  const [pName, setPName] = useState('');
  const [pDob, setPDob] = useState('');
  const [pTob, setPTob] = useState('');
  const [pPlace, setPPlace] = useState('');
  const [payRef, setPayRef] = useState('');
  const [useUaeQr, setUseUaeQr] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [acceptedAt, setAcceptedAt] = useState('');
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (place && placeText === `${place.name}, ${countryName(place.cc)}`) { setOptions([]); return; }
    let live = true;
    const t = setTimeout(() => { searchPlaces(placeText).then(o => { if (live) setOptions(o); }).catch(() => {}); }, 150);
    return () => { live = false; clearTimeout(t); };
  }, [placeText, place]);

  const nums = useMemo(() => {
    if (!dob) return null;
    const [y, m, d] = dob.split('-').map(Number);
    return { birth: birthNumber(d), destiny: destinyNumber(y, m, d) };
  }, [dob]);

  // Mumbai and Kolkata kept their own clock time after IST began; offer that choice for those births.
  const clockInfo = useMemo(() => (place ? localClockInfo(place.cc, place.lat, place.lon, dob) : null), [place, dob]);
  const clockId = clockInfo ? (clockInfo.choices.some(c => c.id === clockPick) ? clockPick : clockInfo.defaultId) : '';

  function sendLead(offer: string) {
    if (!LEAD_WEBHOOK || !consent) return;
    fetch(LEAD_WEBHOOK, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, whatsapp: phone, country: CUR_COUNTRY[cur], topic: rtype, dob, tob: noTime ? '' : tob, pob: place ? `${place.name}, ${countryName(place.cc)}` : placeText, consent: true, consent_version: CONSENT_VERSION, consent_at: consentAt, offer, language: lang.split(' ')[0] }),
    }).catch(() => {});
  }

  async function calculate(e: React.FormEvent) {
    e.preventDefault();
    if (saving) return;
    setErr('');
    if (!name.trim()) return setErr('Please enter your name, so your report can be kept for you.');
    if (!dob) return setErr('Please enter your date of birth.');
    if (!noTime && !tob) return setErr('Please enter your time of birth, or tick “I don’t know my exact birth time”.');
    if (!place) return setErr('Please choose your place of birth from the list. If your town isn’t there, choose the nearest city.');
    const digits = phone.replace(/[^0-9]/g, '');
    if (!phone.trim().startsWith('+') || digits.length < 8 || digits.length > 15) return setErr('Please enter your mobile number with the country code, for example +971 50 123 4567.');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) return setErr('Please enter a valid email address, so a copy of your report can reach you.');
    if (!consent) return setErr('Please tick the box to accept the Legal Disclaimer, Terms and Conditions and Privacy Policy.');
    const [y, m, d] = dob.split('-').map(Number);
    const [hh, mm] = noTime ? [12, 0] : tob.split(':').map(Number);
    if (y < 1900 || y > new Date().getFullYear()) return setErr('Please check the year of birth.');
    // Save the lead first. The report opens only once the server confirms a saved record.
    setSaving(true);
    try {
      const utm: Record<string, string> = {};
      const sp = new URLSearchParams(window.location.search);
      ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach(k => { const v = sp.get(k); if (v) utm[k] = v.slice(0, 100); });
      const r = await fetch(LEAD_SAVE, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), whatsapp: phone.trim(), country: CUR_COUNTRY[cur], language: lang.split(' ')[0],
          consent: true, consent_version: CONSENT_VERSION, consent_at: consentAt, utm, referrer: (document.referrer || '').slice(0, 300), company: hp }),
      });
      const j = await r.json().catch(() => ({}));
      if (j?.error === 'rate_limited') { setSaving(false); return setErr('This email or number has already been used several times today. Please try again tomorrow, or message us on WhatsApp.'); }
      if (!r.ok || !j?.ok || typeof j.id !== 'string') throw new Error('save');
    } catch {
      setSaving(false);
      return setErr('We could not prepare your report just now. Please try again in a minute, or message us on WhatsApp.');
    }
    setSaving(false);
    try {
      const pick = noTime ? undefined : clockInfo?.choices.find(c => c.id === clockId);
      const utc = pick && pick.offsetMin !== null ? fixedOffsetToUtc(y, m, d, hh, mm, pick.offsetMin) : localToUtc(y, m, d, hh, mm, place.tz);
      setClockUsed(pick ? pick.label : '');
      setChart(computeChart(utc, place.lat, place.lon, !noTime));
      sendLead('free_moment');
      // The full Moment Report comes from NAKSH369's own KP engine on the server. Nothing is stored.
      setReport(null); setReportState('loading');
      fetch('/api/free-report', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, dob, time: noTime ? '' : tob, place: `${place.name}, ${countryName(place.cc)}`, lat: place.lat, lon: place.lon, tz: pick && pick.offsetMin !== null ? offsetText(pick.offsetMin) : place.tz, consent: true }),
      }).then(r => r.json()).then(j => { if (j?.report) { setReport(j.report); setReportState('idle'); } else setReportState('failed'); }).catch(() => setReportState('failed'));
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
    } catch {
      setErr('Something went wrong with the calculation. Please check the details and try again.');
    }
  }

  const timing = TIMING.has(rtype);
  const effTier = timing ? 'spark' : tier;
  const price = PRICES[cur][effTier];
  const aedPrice = PRICES.AED[effTier];
  const method = PAY[cur] !== 'none' ? PAY[cur] : (useUaeQr ? 'aani' : 'none');

  function bookingText() {
    if (!chart || !place) return '';
    const [y, m, d] = dob.split('-');
    const tierName = TIERS.find(t => t.id === effTier)!.name;
    const paid = method === 'aani' ? `Paid ${aedPrice} by UAE QR (Mehtta Nova FZCO)` : method === 'upi' ? `Paid ${PRICES.INR[effTier]} by UPI` : 'Not paid yet: please tell me how to pay';
    return [
      `*NAKSH369 · ${tierName} · ${rtype}*`, '',
      `*Name:* ${name || '-'}`,
      `*Date of birth:* ${d}/${m}/${y}`,
      `*Time of birth:* ${noTime ? 'Not known' : tob}${!noTime && clockUsed ? ` (${clockUsed})` : ''}`,
      `*Place of birth:* ${place.name}, ${countryName(place.cc)}`,
      `*Mobile:* ${phone}`,
      `*Language:* ${lang}`,
      ...(timing && from ? [`*From:* ${dmy(from)}`, `*To:* ${dmy(to || from)}`] : []),
      ...(timing && eventPlace.trim() ? [`*Event place:* ${eventPlace.trim()}`] : []),
      ...(rtype === 'Car numerology' && plates.trim() ? [`*Plates:* ${plates.trim()}`] : []),
      ...(rtype === 'Muhurat: marriage' ? [`*Partner:* ${pName || '-'}`, `*Partner DOB:* ${dmy(pDob)}`, `*Partner time:* ${pTob || 'Not known'}`, `*Partner place:* ${pPlace}`] : []),
      `*Price:* ${method === 'aani' ? aedPrice : method === 'upi' ? PRICES.INR[effTier] : price}`,
      `*Payment:* ${paid}${payRef.trim() ? ` · Ref ${payRef.trim()}` : ''}`,
      `*Consent:* ${consentLine(consentAt || acceptedAt)}`,
      `*Notice before payment:* read and accepted on the website (${acceptedAt})`,
      '', question.trim() ? `*Question:*\n${question.trim()}` : '',
      '', `Free chart: ${chart.lagna ? `Lagna ${SIGNS[chart.lagna.sign]}, ` : ''}Moon ${SIGNS[chart.moon.sign]}, ${chart.nakshatra.name} pada ${chart.nakshatra.pada}`,
      '— naksh369.com/free-chart',
    ].filter((l, i, a) => !(l === '' && a[i - 1] === '')).join('\n');
  }
  const waHref = `https://wa.me/${WA}?text=${encodeURIComponent(bookingText())}`;

  const firstSign = chart ? (chart.lagna ? chart.lagna.sign : chart.moon.sign) : 0;

  return (
    <main style={{ background: 'var(--cream-2)', minHeight: '100vh', padding: 'clamp(28px,5vw,64px) 16px', fontFamily: 'var(--f-sans)', color: 'var(--warm-mid)' }}>
      <div style={{ maxWidth: '760px', margin: '0 auto' }}>
        <Link href="/" style={{ fontFamily: 'var(--f-caps)', fontSize: '11px', letterSpacing: '2px', color: 'var(--gold-deep)', textDecoration: 'none' }}>NAKSH369 · Know Your Moment®</Link>
        <h1 style={{ fontFamily: 'var(--f-display)', fontWeight: 300, fontSize: 'clamp(30px,5vw,48px)', lineHeight: 1.1, color: 'var(--teal-deep)', margin: '14px 0 10px' }}>Your free Golden Life Map.</h1>
        <p style={{ fontSize: '16px', lineHeight: 1.65, color: 'var(--warm-dark)', marginBottom: '24px' }}>Enter your birth details for a free, personal Golden Life Map from NAKSH369’s own chart engine: your strengths and best times for career, business, wealth, marriage, family, education, happiness and well-being, and your golden period, plus your free 2027 Personal Year Map. It takes a few seconds, costs nothing, and you can save it as a PDF. When you want the full picture, you can book a reading below.</p>

        {/* ── Step 1: details ── */}
        <form onSubmit={calculate} style={card} noValidate>
          <h2 style={h2}>1 · Your birth details</h2>
          <label style={label} htmlFor="fc_name">Your name</label>
          <input id="fc_name" style={{ ...input, marginBottom: '14px' }} value={name} onChange={e => setName(e.target.value)} autoComplete="name" placeholder="Your name" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '14px', marginBottom: '8px' }}>
            <div>
              <label style={label} htmlFor="fc_dob">Date of birth</label>
              <input id="fc_dob" type="date" style={input} value={dob} onChange={e => setDob(e.target.value)} max={new Date().toISOString().slice(0, 10)} />
            </div>
            <div>
              <label style={label} htmlFor="fc_tob">Time of birth</label>
              <input id="fc_tob" type="time" style={{ ...input, opacity: noTime ? 0.4 : 1 }} value={tob} onChange={e => setTob(e.target.value)} disabled={noTime} />
            </div>
          </div>
          <label style={{ ...small, display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '14px', color: 'var(--warm-mid)' }}>
            <input type="checkbox" checked={noTime} onChange={e => setNoTime(e.target.checked)} /> I don’t know my exact birth time (your chart is then drawn from the Moon, without a Lagna)
          </label>
          <label style={label} htmlFor="fc_pob">Place of birth</label>
          <div style={{ position: 'relative', marginBottom: '14px' }}>
            <input id="fc_pob" style={input} value={placeText} autoComplete="off" placeholder="Start typing your city, e.g. Mumbai" onChange={e => { setPlaceText(e.target.value); setPlace(null); }} />
            {options.length > 0 && (
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, position: 'absolute', zIndex: 5, left: 0, right: 0, background: 'var(--cream)', border: '1px solid var(--line)', boxShadow: '0 6px 18px rgba(61,43,26,0.12)' }}>
                {options.map(o => (
                  <li key={`${o.name}${o.lat}${o.lon}`}>
                    <button type="button" onClick={() => { setPlace(o); setPlaceText(`${o.name}, ${countryName(o.cc)}`); setOptions([]); }} style={{ width: '100%', textAlign: 'left', padding: '10px 13px', background: 'none', border: 'none', borderBottom: '1px solid var(--line-soft)', cursor: 'pointer', fontFamily: 'var(--f-sans)', fontSize: '14px', color: 'var(--warm-dark)' }}>
                      {o.name}, {countryName(o.cc)} <span style={{ color: 'var(--warm-muted)', fontSize: '12px' }}>· {o.lat.toFixed(2)}, {o.lon.toFixed(2)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {clockInfo && !noTime && (
            <div style={{ marginBottom: '14px' }}>
              <label style={label} htmlFor="fc_clock">Clock time on your birth record</label>
              <select id="fc_clock" style={input} value={clockId} onChange={e => setClockPick(e.target.value)}>
                {clockInfo.choices.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
              </select>
              <p style={{ ...small, marginTop: '6px' }}>{clockInfo.note}</p>
            </div>
          )}
          <label style={label} htmlFor="fc_phone">Mobile number (WhatsApp)</label>
          <input id="fc_phone" type="tel" style={{ ...input, marginBottom: '14px' }} value={phone} onChange={e => setPhone(e.target.value)} autoComplete="tel" placeholder="+971 50 123 4567" />
          <label style={label} htmlFor="fc_email">Email</label>
          <input id="fc_email" type="email" style={{ ...input, marginBottom: '16px' }} value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" placeholder="you@example.com" />
          <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={hp} onChange={e => setHp(e.target.value)} style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px' }} />

          <ConsentCheck id="fc_consent" checked={consent} onChange={v => { setConsent(v); setConsentAt(v ? nowUtc() : ''); }} />
          <p style={{ ...small, marginBottom: '18px' }}>
            <strong>How your details are used.</strong> Your birth details are sent to NAKSH369’s own chart engine to prepare your free report, and are not stored. When you press the button, your name, email and WhatsApp number are saved in NAKSH369’s private records, so we can keep your report for you and follow up about it. They are never sold or shared. To have them deleted, message us on WhatsApp at +91 83559 04017. See also our <Link href="/privacy" style={{ color: 'var(--gold-deep)' }}>Privacy Policy</Link>.
          </p>
          {err && <p role="alert" style={{ fontSize: '13px', color: 'var(--saff-deep)', marginBottom: '12px' }}>{err}</p>}
          <button type="submit" disabled={!consent || saving} style={{ ...btn, opacity: consent && !saving ? 1 : 0.45, cursor: consent && !saving ? 'pointer' : 'not-allowed' }}>{saving ? 'Preparing your Life Map…' : 'Show my free Life Map →'}</button>
        </form>

        {/* ── Step 2: result ── */}
        {chart && place && (
          <div ref={resultRef}>
            {reportState === 'loading' && <section style={card}><p style={{ ...small, margin: 0 }}>Preparing your Golden Life Map from NAKSH369’s chart engine…</p></section>}
            {report && <MomentReport report={report} priceLifeMap={PRICES[cur].bp} bookHref="#book" />}
            {report?.year2027 && <YearMap map={report.year2027} firstName={report.firstName} />}
            {!report && reportState !== 'loading' && (<>
            {reportState === 'failed' && <p style={{ ...small, color: 'var(--saff-deep)' }}>Your Golden Life Map couldn’t be prepared just now, so here is your basic chart. Please try again in a minute.</p>}
            <section style={card}>
              <h2 style={h2}>2 · Your chart{name ? `, ${name.split(' ')[0]}` : ''}</h2>
              <p style={{ ...small, marginTop: '-6px', marginBottom: '18px' }}>
                Born {fmtDate(new Date(dob + 'T00:00:00'))}{noTime ? '' : ` at ${tob}`}, {place.name}, {countryName(place.cc)} ({clockUsed || place.tz}). Sidereal zodiac, Lahiri ayanamsa {dms(chart.ayanamsa)}, whole-sign houses.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: '12px', marginBottom: '22px' }}>
                {[
                  ['Lagna (D1)', chart.lagna ? `${SIGNS[chart.lagna.sign]} · ${SIGNS_HI[chart.lagna.sign]}` : 'Needs birth time', chart.lagna ? `${dms(chart.lagna.deg)} · lord ${SIGN_LORDS[chart.lagna.sign]}` : ''],
                  ['Moon sign (D1)', `${SIGNS[chart.moon.sign]} · ${SIGNS_HI[chart.moon.sign]}`, `${dms(chart.moon.deg)} · lord ${SIGN_LORDS[chart.moon.sign]}`],
                  ['Nakshatra', chart.nakshatra.name, `Pada ${chart.nakshatra.pada} · lord ${chart.nakshatra.lord}`],
                  ['Sun sign (D1)', `${SIGNS[chart.planets[0].sign]} · ${SIGNS_HI[chart.planets[0].sign]}`, dms(chart.planets[0].deg)],
                ].map(([k, v, s]) => (
                  <div key={k} style={{ border: '1px solid var(--line-soft)', padding: '14px', background: 'var(--cream-2)' }}>
                    <div style={label}>{k}</div>
                    <div style={{ fontFamily: 'var(--f-display)', fontSize: '20px', color: 'var(--teal-deep)', lineHeight: 1.2 }}>{v}</div>
                    {s && <div style={{ ...small, marginTop: '4px' }}>{s}</div>}
                  </div>
                ))}
              </div>

              <NorthChart chart={chart} firstSign={firstSign} title={chart.lagna ? 'D1 Rashi chart (North Indian style). Numbers are signs: 1 Aries … 12 Pisces.' : 'D1 chart drawn from the Moon (Chandra Lagna), as birth time is not known.'} />

              <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '22px', fontSize: '14px' }}>
                <thead><tr>{['Planet', 'Sign (D1)', 'Degree', chart.lagna ? 'House' : ''].map(h => <th key={h} style={{ ...label, textAlign: 'left', padding: '6px 4px', borderBottom: '1px solid var(--line)' }}>{h}</th>)}</tr></thead>
                <tbody>
                  {chart.planets.map(p => (
                    <tr key={p.name}>
                      <td style={{ padding: '7px 4px', borderBottom: '1px solid var(--line-soft)', color: 'var(--warm-dark)' }}>{p.name}{p.retro ? ' ℞' : ''}</td>
                      <td style={{ padding: '7px 4px', borderBottom: '1px solid var(--line-soft)' }}>{SIGNS[p.sign]}</td>
                      <td style={{ padding: '7px 4px', borderBottom: '1px solid var(--line-soft)' }}>{dms(p.deg)}</td>
                      <td style={{ padding: '7px 4px', borderBottom: '1px solid var(--line-soft)' }}>{p.house ?? ''}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p style={{ ...small, marginTop: '8px' }}>℞ = retrograde. Rahu and Ketu are the mean nodes.</p>

              {chart.dasha && (
                <div style={{ marginTop: '22px', borderTop: '1px solid var(--line-soft)', paddingTop: '18px' }}>
                  <div style={label}>Vimshottari dasha running now</div>
                  <div style={{ fontFamily: 'var(--f-display)', fontSize: '22px', color: 'var(--teal-deep)' }}>{chart.dasha.md} Mahadasha · {chart.dasha.ad} Antardasha</div>
                  <div style={small}>{chart.dasha.md} Mahadasha {fmtDate(chart.dasha.mdStart)} to {fmtDate(chart.dasha.mdEnd)}; {chart.dasha.ad} Antardasha {fmtDate(chart.dasha.adStart)} to {fmtDate(chart.dasha.adEnd)}.{noTime ? ' Without a birth time these dates can be out by several months.' : ''}</div>
                </div>
              )}

              {nums && (
                <div style={{ marginTop: '22px', borderTop: '1px solid var(--line-soft)', paddingTop: '18px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '12px' }}>
                  {[['Birth number (Moolank)', nums.birth, 'The day of birth, reduced to one digit'], ['Destiny number (Bhagyank)', nums.destiny, 'All digits of the birth date, reduced to one digit']].map(([k, n, how]) => (
                    <div key={k as string}>
                      <div style={label}>{k}</div>
                      <div style={{ fontFamily: 'var(--f-display)', fontSize: '34px', color: 'var(--saff-deep)', lineHeight: 1 }}>{n}</div>
                      <div style={{ fontSize: '13px', color: 'var(--warm-dark)', marginTop: '4px' }}>{NUM_WORDS[n as number]}</div>
                      <div style={small}>{how}</div>
                    </div>
                  ))}
                </div>
              )}
              <p style={{ ...small, marginTop: '20px' }}>These are the building blocks. A reading puts them together with your divisional charts, KP sub-lords and the timing of your dashas to answer your question.</p>
            </section>
            </>)}

            {/* ── Step 3: book and pay ── */}
            <section id="book" style={card}>
              <h2 style={h2}>3 · Book a reading and pay in advance</h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                <span style={label}>Prices in</span>
                <select value={cur} onChange={e => { const c = e.target.value as Cur; setCur(c); saveCurrency(c); }} style={{ ...input, width: 'auto', padding: '6px 10px', fontSize: '13px' }}>
                  {CURRENCIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(190px,1fr))', gap: '10px', marginBottom: '16px' }}>
                {TIERS.map(t => (
                  <button type="button" key={t.id} onClick={() => setTier(t.id)} style={{ textAlign: 'left', padding: '14px', cursor: 'pointer', background: tier === t.id ? 'var(--teal-deep)' : 'var(--cream-2)', color: tier === t.id ? 'var(--cream)' : 'var(--warm-dark)', border: `1px solid ${tier === t.id ? 'var(--teal-deep)' : 'var(--line)'}` }}>
                    <div style={{ fontFamily: 'var(--f-caps)', fontSize: '12px', letterSpacing: '2px' }}>{t.name} · {PRICES[cur][t.id]}</div>
                    <div style={{ fontSize: '12px', lineHeight: 1.5, marginTop: '6px', opacity: 0.85 }}>{t.what}</div>
                  </button>
                ))}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '14px', marginBottom: '14px' }}>
                <div><label style={label} htmlFor="fc_type">Reading</label><select id="fc_type" style={input} value={rtype} onChange={e => setRtype(e.target.value)}>{TYPES.map(t => <option key={t}>{t}</option>)}</select></div>
                <div><label style={label} htmlFor="fc_lang">Language</label><select id="fc_lang" style={input} value={lang} onChange={e => setLang(e.target.value)}>{LANGS.map(t => <option key={t}>{t}</option>)}</select></div>
              </div>
              {timing && (
                <div style={{ border: '1px solid var(--line)', padding: '16px', marginBottom: '16px', background: 'var(--cream-2)' }}>
                  <p style={{ ...small, marginTop: 0 }}>{rtype === 'Car numerology' ? 'Your numbers, the plate numbers you are choosing between, good colours and, if you give dates, the best days to take delivery.' : 'We check every day in your range for weekday, nakshatra, tithi, Rahu Kaal and your own Tara bala, and lists the best windows. Up to 90 days.'} {PRICES[cur].spark}, a PDF report on WhatsApp within 24 hours. A muhurat is a traditional aid for choosing a time, not a promise of any result.</p>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(170px,1fr))', gap: '12px' }}>
                    <div><label style={label} htmlFor="fc_from">{rtype === 'Muhurat: interview' ? 'Interview date (or first possible date)' : rtype === 'Car numerology' ? 'Delivery from (optional)' : 'From'}</label><input id="fc_from" type="date" style={input} value={from} onChange={e => setFrom(e.target.value)} /></div>
                    <div><label style={label} htmlFor="fc_to">{rtype === 'Muhurat: interview' ? 'Last possible date' : rtype === 'Car numerology' ? 'Delivery to (optional)' : 'To'}</label><input id="fc_to" type="date" style={input} value={to} onChange={e => setTo(e.target.value)} /></div>
                    <div><label style={label} htmlFor="fc_ev">{rtype === 'Muhurat: property' ? 'City of the registry office' : 'City where it happens'}</label><input id="fc_ev" style={input} value={eventPlace} onChange={e => setEventPlace(e.target.value)} placeholder="e.g. Dubai, UAE" /></div>
                  </div>
                  {rtype === 'Car numerology' && (<><label style={label} htmlFor="fc_plates">Plate numbers to check (optional, comma separated)</label><input id="fc_plates" style={input} value={plates} onChange={e => setPlates(e.target.value)} placeholder="e.g. Dubai T 55555, MH 02 AB 1234" /></>)}
                  {rtype === 'Muhurat: marriage' && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(170px,1fr))', gap: '12px', marginTop: '12px' }}>
                      <div><label style={label} htmlFor="fc_pn">Partner&apos;s first name</label><input id="fc_pn" style={input} value={pName} onChange={e => setPName(e.target.value)} /></div>
                      <div><label style={label} htmlFor="fc_pd">Partner&apos;s date of birth</label><input id="fc_pd" type="date" style={input} value={pDob} onChange={e => setPDob(e.target.value)} /></div>
                      <div><label style={label} htmlFor="fc_pt">Partner&apos;s time of birth (if known)</label><input id="fc_pt" type="time" style={input} value={pTob} onChange={e => setPTob(e.target.value)} /></div>
                      <div><label style={label} htmlFor="fc_pp">Partner&apos;s place of birth</label><input id="fc_pp" style={input} value={pPlace} onChange={e => setPPlace(e.target.value)} placeholder="City, country" /></div>
                    </div>
                  )}
                </div>
              )}
              <label style={label} htmlFor="fc_q">Your question (optional)</label>
              <textarea id="fc_q" rows={3} style={{ ...input, resize: 'vertical', marginBottom: '20px' }} value={question} onChange={e => setQuestion(e.target.value)} placeholder="Be specific: for example, should I take the job offer in Dubai this year?" />

              <PaymentDisclaimer checked={accepted} onChange={v => { setAccepted(v); setAcceptedAt(v ? new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC' : ''); }} />
              {!accepted ? (
                <p style={{ ...small, color: 'var(--saff-deep)' }}>Tick the box above to see how to pay and send your booking.</p>
              ) : (<>
              <div style={{ border: '1px solid var(--line)', background: 'var(--cream-2)', padding: '18px', marginBottom: '18px' }}>
                {method === 'aani' && (
                  <div style={{ display: 'flex', gap: '18px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
                    <img src="/mashreq-qr.jpg" alt="UAE payment QR code for MEHTTA NOVA FZCO" style={{ width: '200px', maxWidth: '100%', border: '1px solid var(--line-soft)' }} />
                    <div style={{ flex: '1 1 220px', fontSize: '14px', lineHeight: 1.6, color: 'var(--warm-dark)' }}>
                      <div style={label}>Pay {aedPrice} by UAE bank QR</div>
                      Scan the code with your UAE bank app and pay <strong>{aedPrice}</strong> to <strong>MEHTTA NOVA FZCO</strong> (merchant tag SB613HI). This works with UAE bank accounts only.
                    </div>
                  </div>
                )}
                {method === 'upi' && (
                  <div style={{ display: 'flex', gap: '18px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
                    <img src="/paytm-qr.jpg" alt="UPI payment QR code" style={{ width: '200px', maxWidth: '100%', border: '1px solid var(--line-soft)' }} />
                    <div style={{ flex: '1 1 220px', fontSize: '14px', lineHeight: 1.6, color: 'var(--warm-dark)' }}>
                      <div style={label}>Pay {PRICES.INR[effTier]} by UPI</div>
                      Scan the code with any UPI app (GPay, PhonePe, Paytm, BHIM) and pay <strong>{PRICES.INR[effTier]}</strong>.
                    </div>
                  </div>
                )}
                {method === 'none' && (
                  <div style={{ fontSize: '14px', lineHeight: 1.6, color: 'var(--warm-dark)' }}>
                    <div style={label}>Payment</div>
                    Online payment in {cur} isn’t open on the site yet. Send your booking on WhatsApp and we’ll reply with how to pay the {price}.
                    <label style={{ display: 'flex', gap: '8px', alignItems: 'center', marginTop: '10px' }}>
                      <input type="checkbox" checked={useUaeQr} onChange={e => setUseUaeQr(e.target.checked)} /> I have a UAE bank account and will pay {aedPrice} by UAE QR now
                    </label>
                  </div>
                )}
                {method !== 'none' && (
                  <div style={{ marginTop: '14px' }}>
                    <label style={label} htmlFor="fc_ref">Payment reference (from your bank or UPI app)</label>
                    <input id="fc_ref" style={input} value={payRef} onChange={e => setPayRef(e.target.value)} placeholder="Transaction or reference number" />
                  </div>
                )}
              </div>
              <a href={waHref} target="_blank" rel="noopener noreferrer" onClick={() => sendLead(effTier === 'bp' ? 'blueprint' : effTier)} style={{ ...btn, display: 'inline-block', textDecoration: 'none' }}>{method === 'none' ? 'Send my booking on WhatsApp →' : 'I’ve paid · send my booking on WhatsApp →'}</a>
              </>)}
              <p style={{ ...small, marginTop: '12px' }}>Your booking opens in WhatsApp with your details filled in, ready for you to send. We confirm your payment and your reading time there. 7-day full refund assurance.</p>
            </section>
          </div>
        )}

        <p style={{ ...small, marginTop: '8px' }}>Astrology is a tool for reflection. A reading is not a prediction, and it is not medical, legal, financial or immigration advice. Positions are calculated with Astronomy Engine (MIT licence); place data from GeoNames (CC BY 4.0).</p>
        <p style={{ ...small, marginTop: '6px' }}>NAKSH369 is a brand of Mehtta Nova FZCO, Premises 92937-001, IFZA Business Park, Building A1, Dubai Digital Park, Dubai Silicon Oasis, Dubai, UAE. Trade Licence No. 92937.</p>
        <div style={{ marginTop: '12px' }}><LegalLinks center={false} /></div>
      </div>
    </main>
  );
}
