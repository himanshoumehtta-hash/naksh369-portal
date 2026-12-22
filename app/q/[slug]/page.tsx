import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { QUESTION_PAGES } from '@/lib/questionPages';
import LegalLinks from '@/components/LegalLinks';

export function generateStaticParams() { return QUESTION_PAGES.map(p => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = QUESTION_PAGES.find(x => x.slug === slug);
  if (!p) return {};
  return { title: `${p.q} · NAKSH369`, description: p.short, alternates: { canonical: `/q/${p.slug}` } };
}

export default async function QuestionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = QUESTION_PAGES.find(x => x.slug === slug);
  if (!p) notFound();
  const ar = p.lang === 'ar';
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [[p.q, p.short], ...p.faq].map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  const note = ar ? 'التنجيم أداة للتأمل. القراءة ليست تنبؤاً، وليست نصيحة طبية أو قانونية أو مالية أو تتعلق بالهجرة.' : 'Astrology is a tool for reflection. A reading is not a prediction, and it is not medical, legal, financial or immigration advice.';
  return (
    <main dir={ar ? 'rtl' : 'ltr'} lang={ar ? 'ar' : 'en'} style={{ maxWidth: '760px', margin: '0 auto', padding: 'clamp(40px,6vw,80px) 20px', fontFamily: 'var(--f-sans)', color: 'var(--warm-mid)' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Link href="/" style={{ fontFamily: 'var(--f-caps)', fontSize: '11px', letterSpacing: '2px', color: 'var(--gold-deep)', textDecoration: 'none' }}>NAKSH369 · Know Your Moment®</Link>
      <h1 style={{ fontFamily: 'var(--f-display)', fontWeight: 300, fontSize: 'clamp(28px,4vw,44px)', lineHeight: 1.15, color: 'var(--teal-deep)', margin: '18px 0 20px' }}>{p.q}</h1>
      <p style={{ fontSize: '17px', lineHeight: 1.65, color: 'var(--warm-dark)', marginBottom: '22px' }}>{p.short}</p>
      {p.detail.map((d, i) => <p key={i} style={{ fontSize: '15px', lineHeight: 1.7, marginBottom: '16px' }}>{d}</p>)}
      <h2 style={{ fontFamily: 'var(--f-display)', fontWeight: 400, fontSize: '22px', color: 'var(--teal-deep)', margin: '28px 0 8px' }}>{ar ? 'أسئلة شائعة' : 'Questions'}</h2>
      {p.faq.map(([q, a], i) => (
        <div key={i} style={{ borderTop: '1px solid var(--line-soft)', padding: '14px 0' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--teal-deep)', marginBottom: '6px' }}>{q}</h3>
          <p style={{ fontSize: '14px', lineHeight: 1.65 }}>{a}</p>
        </div>
      ))}
      <a href="https://wa.me/918355904017?text=MOMENT" style={{ display: 'inline-block', marginTop: '24px', background: 'var(--teal-deep)', color: 'var(--cream)', padding: '12px 22px', textDecoration: 'none', fontFamily: 'var(--f-caps)', fontSize: '12px', letterSpacing: '2px' }}>{ar ? 'ابدأ على واتساب' : 'Start on WhatsApp'}</a>
      <p style={{ fontSize: '12px', color: 'var(--warm-muted)', marginTop: '28px' }}>{note}</p>
      <p style={{ fontSize: '12px', color: 'var(--warm-muted)', marginTop: '8px' }}>NAKSH369 is a brand of Mehtta Nova FZCO, Premises 92937-001, IFZA Business Park, Building A1, Dubai Digital Park, Dubai Silicon Oasis, Dubai, UAE.</p>
      <div style={{ marginTop: '14px' }}><LegalLinks center={false} /></div>
    </main>
  );
}
