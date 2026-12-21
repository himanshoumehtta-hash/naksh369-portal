'use client';
import { useEffect, useState } from 'react';
import { CURRENCIES, PRICES, detectCurrency, saveCurrency, type Cur } from '@/lib/currency';
import { LANGS, type Lang } from '@/lib/i18n';
import { DICTS } from '@/lib/dicts';
import PaymentDisclaimer, { type DLang, consentLine, nowUtc } from '@/components/PaymentDisclaimer';
import LegalLinks from '@/components/LegalLinks';

const SOCIAL: [string, string][] = [
  ['https://instagram.com/naksh3692026', 'Instagram @naksh3692026'],
  ['https://instagram.com/hims_mehta', 'Instagram @hims_mehta'],
  ['https://www.facebook.com/share/1GmnRFiq7t/', 'Facebook'],
  ['https://www.youtube.com/@HimanshouMehtta-y5r', 'YouTube'],
  ['https://www.linkedin.com/in/himanshou-m-165b7a5', 'LinkedIn'],
  ['https://x.com/himanshouMehtta', 'X @himanshouMehtta'],
];

export default function LocalHome({ lang }: { lang: Lang }) {
  const t = DICTS[lang];
  const [cur, setCur] = useState<Cur>(t.defaultCur as Cur);
  const [ok, setOk] = useState(false);
  const [okAt, setOkAt] = useState('');
  const waHref = `https://wa.me/918355904017?text=${encodeURIComponent(`MOMENT\n${consentLine(okAt)}`)}`;
  useEffect(() => { setCur(detectCurrency()); }, []);
  const P = PRICES[cur];
  const fill = (s: string) => s.replace('{ask}', P.ask);
  const h2 = { fontFamily: 'var(--f-display)', fontWeight: 400, fontSize: 'clamp(24px,3vw,34px)', color: 'var(--teal-deep)', margin: '0 0 18px' } as const;
  const sec = { padding: 'clamp(40px,6vw,72px) 20px', maxWidth: '900px', margin: '0 auto' } as const;
  const band = { background: 'var(--cream-2)' } as const;
  const offers: [string, string, string][] = [['Moment', t.free, t.moment], ['Ask', P.ask, t.ask], ['Spark', P.spark, t.spark], ['Blueprint', P.bp, t.bp]];
  const pickLang = (code: string, href: string) => { try { localStorage.setItem('naksh_lang', code); } catch {} window.location.href = href; };
  return (
    <main dir={t.dir} lang={lang} style={{ fontFamily: 'var(--f-sans)', color: 'var(--warm-mid)', background: 'var(--cream)' }}>
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap', padding: '16px 20px', borderBottom: '1px solid var(--line)' }}>
        <a href={`/${lang}`} dir="ltr" style={{ fontFamily: 'var(--f-caps)', fontSize: '20px', fontWeight: 600, color: 'var(--teal-deep)', textDecoration: 'none' }}>NAKSH<span style={{ color: 'var(--saffron)' }}>369</span></a>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <select aria-label="Currency" value={cur} onChange={e => { const c = e.target.value as Cur; setCur(c); saveCurrency(c); }} style={{ fontSize: '12px', border: '1px solid var(--line)', background: 'transparent', padding: '4px 6px', color: 'var(--teal-deep)' }}>
            {CURRENCIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select aria-label="Language" value={lang} onChange={e => { const l = LANGS.find(x => x.code === e.target.value)!; pickLang(l.code, l.href); }} style={{ fontSize: '12px', border: '1px solid var(--line)', background: 'transparent', padding: '4px 6px', color: 'var(--teal-deep)' }}>
            {LANGS.map(l => <option key={l.code} value={l.code}>{l.label}</option>)}
          </select>
        </div>
      </nav>

      <section style={{ ...sec, textAlign: 'center' }}>
        <div lang="en" style={{ fontFamily: 'var(--f-display)', fontStyle: 'italic', color: 'var(--gold-deep)', marginBottom: '10px' }}>Know Your Moment.®</div>
        <h1 style={{ fontFamily: 'var(--f-display)', fontWeight: 300, fontSize: 'clamp(30px,5vw,54px)', lineHeight: 1.2, color: 'var(--teal-deep)', margin: '0 0 18px' }}>{t.h1}</h1>
        <p style={{ fontSize: '17px', lineHeight: 1.8, maxWidth: '680px', margin: '0 auto 26px' }}>{t.intro}</p>
        <a href={ok ? waHref : '#consent'} style={{ display: 'inline-block', background: 'var(--teal-deep)', color: 'var(--cream)', padding: '13px 26px', textDecoration: 'none', fontSize: '15px' }}>{t.cta}</a>
      </section>

      <div style={band}><section style={sec}>
        <h2 style={h2}>{t.offersTitle}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(190px,1fr))', gap: '14px' }}>
          {offers.map(([name, price, desc]) => (
            <div key={name} style={{ background: 'var(--cream)', border: '1px solid var(--line-soft)', padding: '20px 18px' }}>
              <div lang="en" style={{ fontFamily: 'var(--f-display)', fontSize: '22px', color: 'var(--teal-deep)' }}>{name}</div>
              <div style={{ color: 'var(--saff-deep)', fontSize: '16px', margin: '6px 0 10px' }}>{price}</div>
              <div style={{ fontSize: '14px', lineHeight: 1.7 }}>{desc}</div>
            </div>
          ))}
        </div>
        <h3 style={{ fontFamily: 'var(--f-display)', fontWeight: 400, fontSize: '22px', color: 'var(--teal-deep)', margin: '30px 0 10px' }}>{t.alsoTitle}</h3>
        <p style={{ fontSize: '15px', lineHeight: 1.75, margin: '0 0 6px' }}>{t.tarot}</p>
        <p style={{ fontSize: '15px', lineHeight: 1.75, margin: '0 0 6px' }}>{t.palm}</p>
        <p style={{ fontSize: '14px', lineHeight: 1.7, color: 'var(--warm-muted)' }}>{t.alsoNote}</p>
      </section></div>

      <section style={sec}>
        <h2 style={h2}>{t.askTitle}</h2>
        <ol style={{ paddingInlineStart: '20px', lineHeight: 1.9, fontSize: '15px' }}>
          {t.steps.map(([a, b]) => <li key={a}><strong style={{ color: 'var(--teal-deep)' }}>{fill(a)}:</strong> {b}</li>)}
        </ol>
        <p style={{ marginTop: '18px', fontSize: '15px' }}>{t.refund}</p>
        <div id="consent" style={{ marginTop: '22px', scrollMarginTop: '20px' }}><PaymentDisclaimer id="lh_consent" lang={lang as DLang} checked={ok} onChange={v => { setOk(v); setOkAt(v ? nowUtc() : ''); }} /></div>
        <a href={ok ? waHref : undefined} aria-disabled={!ok} style={{ display: 'inline-block', background: 'var(--teal-deep)', color: 'var(--cream)', padding: '13px 26px', textDecoration: 'none', fontSize: '15px', opacity: ok ? 1 : 0.45, pointerEvents: ok ? 'auto' : 'none' }}>{t.cta}</a>
      </section>

      <div style={band}><section style={sec}>
        <h2 style={h2}>{t.faqTitle}</h2>
        {t.faq.map(([q, a]) => (
          <div key={q} style={{ borderTop: '1px solid var(--line-soft)', padding: '14px 0' }}>
            <h3 style={{ fontSize: '17px', fontWeight: 600, color: 'var(--teal-deep)', marginBottom: '6px' }}>{q}</h3>
            <p style={{ fontSize: '15px', lineHeight: 1.75 }}>{fill(a)}</p>
          </div>
        ))}
      </section></div>

      <section style={sec}>
        <h2 style={h2}>{t.neverTitle}</h2>
        <ul style={{ lineHeight: 1.9, fontSize: '15px', paddingInlineStart: '20px' }}>{t.never.map(n => <li key={n}>{n}</li>)}</ul>
        <p style={{ marginTop: '14px', fontSize: '13px', color: 'var(--warm-muted)', lineHeight: 1.8 }}>{t.disclaimer}</p>
      </section>

      <footer style={{ padding: '28px 20px', borderTop: '1px solid var(--line)', fontSize: '13px', color: 'var(--warm-muted)', textAlign: 'center', lineHeight: 1.9 }}>
        {t.company.map(c => <div key={c}>{c}</div>)}
        <div>{t.whatsapp}: <a dir="ltr" href="https://wa.me/918355904017" style={{ color: 'var(--teal-deep)' }}>+91 83559 04017</a></div>
        <div dir="ltr" style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '8px' }}>
          {SOCIAL.map(([h, l]) => <a key={h} href={h} style={{ color: 'var(--teal-deep)' }}>{l}</a>)}
        </div>
        <div style={{ marginTop: '10px' }}><LegalLinks /></div>
      </footer>
    </main>
  );
}
