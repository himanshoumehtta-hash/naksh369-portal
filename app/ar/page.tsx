'use client';
import { useEffect, useState } from 'react';
import { CURRENCIES, PRICES, detectCurrency, saveCurrency, type Cur } from '@/lib/currency';

const WA = 'https://wa.me/918355904017?text=MOMENT';

export default function ArabicHome() {
  const [cur, setCur] = useState<Cur>('AED');
  useEffect(() => { setCur(detectCurrency()); }, []);
  const P = PRICES[cur];
  const h2 = { fontFamily: 'var(--f-display)', fontWeight: 400, fontSize: 'clamp(24px,3vw,34px)', color: 'var(--teal-deep)', margin: '0 0 18px' } as const;
  const sec = { padding: 'clamp(40px,6vw,72px) 20px', maxWidth: '900px', margin: '0 auto' } as const;
  const offers = [
    ['Moment', 'مجانية', 'خريطتك الفلكية، وهوية نكشترا القمر، وسؤال واحد كل شهر.'],
    ['Ask', P.ask, 'سؤال واحد محدد، وإجابة مبنية على خريطتك خلال ساعتين عبر واتساب.'],
    ['Spark', P.spark, 'قراءة مركّزة واحدة مع Activation Stack، خلال 24 ساعة.'],
    ['Blueprint', P.bp, '15 صفحة مع Activation Stack ومكالمة متابعة ورسائل صوتية.'],
  ];
  const steps = [
    ['أرسل', 'بيانات ميلادك وسؤالك.'],
    [`ادفع ${P.ask}`, 'عبر UPI (الهند) أو Mashreq QR (الإمارات).'],
    ['قراءة الخريطة', 'تحليل بنظام KP للحظة سؤالك.'],
    ['الإجابة', 'نعم · لا · انتظر، مع الشرح.'],
  ];
  const faq = [
    ['ما هي NAKSH369؟', 'NAKSH369 ممارسة في التنجيم الفيدي وعلم الأرقام، وهي علامة تجارية لشركة Mehtta Nova FZCO في دبي، أسسها هيمانشو ميهتا. تعتمد القراءات على خرائط فيدية دقيقة ونظام KP وإطار NAKSH Activation Framework™، وهي متاحة حول العالم.'],
    ['هل يمكن أن تكون الجلسة بالعربية؟', 'نعم. مدة الاستشارة 30 دقيقة، بالإنجليزية أو بالعربية بدعم الترجمة.'],
    ['كيف تعمل قراءة السؤال الواحد Ask؟', `ترسل بيانات ميلادك وسؤالك، وتدفع ${P.ask} عبر UPI (الهند) أو Mashreq QR (الإمارات)، وتصلك إجابة مبنية على خريطتك عبر واتساب خلال ساعتين.`],
    ['هل يمكنني الحصول على قراءة إذا كنت خارج الهند؟', 'نعم. تُقدَّم القراءات أونلاين، من دبي ومومباي، لعملاء حول العالم.'],
    ['كيف أدفع؟', 'في الهند عبر UPI، وفي الإمارات عبر Mashreq QR.'],
    ['ما سياسة الاسترداد؟', 'ضمان استرداد كامل لمدة 7 أيام. يُعاد المبلغ إلى وسيلة الدفع الأصلية خلال 48 ساعة، دون أسئلة.'],
  ];
  return (
    <main dir="rtl" lang="ar" style={{ fontFamily: 'var(--f-sans)', color: 'var(--warm-mid)', background: 'var(--cream)' }}>
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', borderBottom: '1px solid var(--line)' }}>
        <div style={{ fontFamily: 'var(--f-caps)', fontSize: '20px', fontWeight: 600, color: 'var(--teal-deep)' }}>NAKSH<span style={{ color: 'var(--saffron)' }}>369</span></div>
        <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
          <select aria-label="العملة" value={cur} onChange={e => { const c = e.target.value as Cur; setCur(c); saveCurrency(c); }} style={{ fontSize: '12px', border: '1px solid var(--line)', background: 'transparent', padding: '4px 6px', color: 'var(--teal-deep)' }}>
            {CURRENCIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <a href="/" lang="en" onClick={() => { try { localStorage.setItem('naksh_lang', 'en'); } catch {} }} style={{ fontSize: '13px', color: 'var(--teal-deep)', textDecoration: 'none' }}>English</a>
        </div>
      </nav>

      <section style={{ ...sec, textAlign: 'center' }}>
        <div style={{ fontFamily: 'var(--f-display)', fontStyle: 'italic', color: 'var(--gold-deep)', marginBottom: '10px' }} lang="en">Know Your Moment.®</div>
        <h1 style={{ fontFamily: 'var(--f-display)', fontWeight: 300, fontSize: 'clamp(30px,5vw,54px)', lineHeight: 1.2, color: 'var(--teal-deep)', margin: '0 0 18px' }}>خريطتك الفلكية، دليل عملي لحياتك.</h1>
        <p style={{ fontSize: '17px', lineHeight: 1.8, maxWidth: '680px', margin: '0 auto 26px' }}>قراءات في التنجيم الفيدي وعلم الأرقام يقدّمها هيمانشو ميهتا من دبي، متاحة حول العالم. نعتمد خرائط فيدية دقيقة ونظام KP وإطار NAKSH Activation Framework™. مدة الاستشارة 30 دقيقة، بالإنجليزية أو بالعربية بدعم الترجمة.</p>
        <a href={WA} style={{ display: 'inline-block', background: 'var(--teal-deep)', color: 'var(--cream)', padding: '13px 26px', textDecoration: 'none', fontSize: '15px' }}>ابدأ بقراءة مجانية على واتساب</a>
      </section>

      <section style={{ ...sec, background: 'var(--cream-2)', maxWidth: 'none' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h2 style={h2}>القراءات والأسعار</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(190px,1fr))', gap: '14px' }}>
            {offers.map(([name, price, desc]) => (
              <div key={name} style={{ background: 'var(--cream)', border: '1px solid var(--line-soft)', padding: '20px 18px' }}>
                <div lang="en" style={{ fontFamily: 'var(--f-display)', fontSize: '22px', color: 'var(--teal-deep)' }}>{name}</div>
                <div style={{ color: 'var(--saff-deep)', fontSize: '16px', margin: '6px 0 10px' }}>{price}</div>
                <div style={{ fontSize: '14px', lineHeight: 1.7 }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={sec}>
        <h2 style={h2}>سؤال واحد، وإجابة خلال ساعتين.</h2>
        <ol style={{ paddingInlineStart: '20px', lineHeight: 1.9, fontSize: '15px' }}>
          {steps.map(([t, d]) => <li key={t}><strong style={{ color: 'var(--teal-deep)' }}>{t}:</strong> {d}</li>)}
        </ol>
        <p style={{ marginTop: '18px', fontSize: '15px' }}>ضمان استرداد كامل لمدة 7 أيام. يُعاد المبلغ إلى وسيلة الدفع الأصلية خلال 48 ساعة، دون أسئلة.</p>
      </section>

      <section style={{ ...sec, background: 'var(--cream-2)', maxWidth: 'none' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h2 style={h2}>أسئلة شائعة</h2>
          {faq.map(([q, a]) => (
            <div key={q} style={{ borderTop: '1px solid var(--line-soft)', padding: '14px 0' }}>
              <h3 style={{ fontSize: '17px', fontWeight: 600, color: 'var(--teal-deep)', marginBottom: '6px' }}>{q}</h3>
              <p style={{ fontSize: '15px', lineHeight: 1.75 }}>{a}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={sec}>
        <h2 style={h2}>ما لا تتنبأ به NAKSH369</h2>
        <ul style={{ lineHeight: 1.9, fontSize: '15px', paddingInlineStart: '20px' }}>
          <li>لا نتنبأ بموعد الوفاة أو طول العمر.</li>
          <li>نتحدث عن توقيت الثروة، ولا نتحدث أبداً عن أسهم أو أوراق مالية بعينها.</li>
          <li>نتائج الانتخابات والرياضة خارج نطاقنا الأخلاقي.</li>
          <li>لا نتنبأ بجنس الجنين.</li>
        </ul>
        <p style={{ marginTop: '14px', fontSize: '13px', color: 'var(--warm-muted)', lineHeight: 1.8 }}>قراءات NAKSH369 للإرشاد الروحي والتأمل الشخصي فقط، وليست نصيحة مالية أو طبية أو قانونية أو استثمارية متخصصة. تُستخدم بيانات ميلادك لإعداد قراءتك فقط، ولا تُباع ولا تُشارك.</p>
      </section>

      <footer style={{ padding: '28px 20px', borderTop: '1px solid var(--line)', fontSize: '13px', color: 'var(--warm-muted)', textAlign: 'center', lineHeight: 1.9 }}>
        NAKSH369 علامة تجارية لشركة Mehtta Nova FZCO<br />
        المنطقة الحرة IFZA، واحة دبي للسيليكون، دبي، الإمارات العربية المتحدة<br />
        رخصة تجارية رقم 92937 · واتساب: <span dir="ltr">+91 83559 04017</span><br />
        <span dir="ltr" style={{ display: 'inline-flex', gap: '14px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '8px' }}>
          {[['https://instagram.com/naksh3692026','Instagram @naksh3692026'],['https://instagram.com/hims_mehta','Instagram @hims_mehta'],['https://www.facebook.com/share/1GmnRFiq7t/','Facebook'],['https://www.youtube.com/@HimanshouMehtta','YouTube'],['https://www.linkedin.com/in/himanshou-m-165b7a5','LinkedIn']].map(([h,l])=><a key={h} href={h} style={{ color: 'var(--teal-deep)' }}>{l}</a>)}
        </span>
      </footer>
    </main>
  );
}
