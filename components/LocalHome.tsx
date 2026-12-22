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


const VM: Record<string, { vt: string; v: string; mt: string; m: string }> = {
  ar: { vt: 'رؤيتنا', v: 'لا ينبغي لأحد أن يواجه قراراً مصيرياً وحده. أن تصبح NAKSH369 المرشد الأكثر ثقة في العالم للّحظات الفاصلة في الحياة، بالجمع بين حكمة الهند القديمة والاستراتيجية الحديثة.', mt: 'رسالتنا', m: 'نساعد المهنيين والقادة ورواد الأعمال الطموحين على اتخاذ قراراتهم المصيرية بوضوح وهدوء، من خلال الجمع بين الحكمة الفيدية واستراتيجيات الأعمال المجرَّبة والذكاء الاصطناعي العملي، ونحافظ على هذه الحكمة ونعلّمها للأجيال القادمة.' },
  es: { vt: 'Visión', v: 'Nadie debería enfrentar solo una decisión decisiva. Que NAKSH369 sea la guía más confiable del mundo para los momentos decisivos de la vida, uniendo la sabiduría ancestral de la India con la estrategia moderna.', mt: 'Misión', m: 'Ayudamos a profesionales, líderes y fundadores ambiciosos a tomar sus decisiones clave con claridad y calma, uniendo la sabiduría védica, una estrategia empresarial probada y la IA práctica, y preservamos y enseñamos esa sabiduría para la próxima generación.' },
  fr: { vt: 'Vision', v: 'Personne ne devrait affronter seul une décision déterminante. Faire de NAKSH369 le guide le plus fiable au monde pour les moments décisifs de la vie, en alliant la sagesse ancestrale de l’Inde et la stratégie moderne.', mt: 'Mission', m: 'Nous aidons les professionnels, les dirigeants et les fondateurs ambitieux à prendre leurs décisions déterminantes avec clarté et sérénité, en alliant la sagesse védique, une stratégie d’entreprise éprouvée et une IA pratique, et nous préservons et transmettons cette sagesse à la prochaine génération.' },
  de: { vt: 'Vision', v: 'Niemand sollte eine entscheidende Weichenstellung allein treffen müssen. NAKSH369 soll der vertrauenswürdigste Begleiter der Welt für die entscheidenden Momente des Lebens werden und Indiens alte Weisheit mit moderner Strategie verbinden.', mt: 'Mission', m: 'Wir helfen ambitionierten Fachleuten, Führungskräften und Gründern, ihre entscheidenden Entscheidungen mit Klarheit und Ruhe zu treffen, indem wir vedische Weisheit, bewährte Geschäftsstrategie und praktische KI verbinden, und wir bewahren und vermitteln dieses Wissen für die nächste Generation.' },
  hi: { vt: 'विज़न', v: 'किसी को भी अपने जीवन का निर्णायक फ़ैसला अकेले नहीं लेना चाहिए। NAKSH369 जीवन के निर्णायक पलों के लिए दुनिया का सबसे भरोसेमंद मार्गदर्शक बने, जो भारत के प्राचीन ज्ञान को आधुनिक रणनीति से जोड़ता है।', mt: 'मिशन', m: 'हम महत्वाकांक्षी प्रोफ़ेशनल्स, लीडर्स और फ़ाउंडर्स को स्पष्टता और शांति के साथ अपने निर्णायक फ़ैसले लेने में मदद करते हैं, वैदिक ज्ञान, आज़माई हुई बिज़नेस रणनीति और व्यावहारिक AI को जोड़कर, और हम इस ज्ञान को अगली पीढ़ी के लिए संजोते और सिखाते हैं।' },
};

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

      {VM[lang] && (
        <section style={{ ...sec, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '16px', paddingTop: 0 }}>
          <div style={{ borderInlineStart: '3px solid var(--gold-deep)', padding: '4px 16px' }}><h2 style={{ ...h2, fontSize: '22px' }}>{VM[lang].vt}</h2><p style={{ fontSize: '15px', lineHeight: 1.8, margin: 0 }}>{VM[lang].v}</p></div>
          <div style={{ borderInlineStart: '3px solid var(--gold-deep)', padding: '4px 16px' }}><h2 style={{ ...h2, fontSize: '22px' }}>{VM[lang].mt}</h2><p style={{ fontSize: '15px', lineHeight: 1.8, margin: 0 }}>{VM[lang].m}</p></div>
        </section>
      )}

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
