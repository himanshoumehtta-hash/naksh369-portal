import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import LegalLinks from '@/components/LegalLinks';
import RoiCalculator from '@/components/RoiCalculator';
import { DUBAI_PAGES } from '@/lib/dubaiPages';
import { AUTOMATION_INDUSTRIES, DEFAULT_TOOL_COST, timeValue } from '@/lib/automation';
import { FIT_CALL_BOOKING_URL } from '@/lib/booking';
import { FOUNDER } from '@/lib/founder';

// Dubai industry landing pages. Rules: original copy, illustrative figures labelled as estimates,
// no client results or guarantees, one call to action (the free fit call), fast and light on mobile.

const SITE = 'https://www.naksh369.com';
const BOOK = FIT_CALL_BOOKING_URL || '/apply';
const RATE = 40; // AED an hour, the Dubai floor used across the AI automation pages

export const dynamicParams = false;
export function generateStaticParams() { return DUBAI_PAGES.map(p => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = DUBAI_PAGES.find(x => x.slug === slug);
  if (!p) return {};
  const url = `${SITE}/ai-automation/${p.slug}`;
  return {
    title: { absolute: p.title },
    description: p.description,
    alternates: { canonical: `/ai-automation/${p.slug}` },
    openGraph: { type: 'website', title: p.title, description: p.description, url, siteName: 'NAKSH369' },
    twitter: { card: 'summary', title: p.title, description: p.description, creator: '@himanshouMehtta' },
  };
}

export default async function DubaiIndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = DUBAI_PAGES.find(x => x.slug === slug);
  if (!p) notFound();
  const ind = AUTOMATION_INDUSTRIES.find(i => i.id === p.industryId);
  if (!ind) notFound();
  const url = `${SITE}/ai-automation/${p.slug}`;
  const gross = timeValue(ind.hoursPerMonth, RATE);
  const tools = DEFAULT_TOOL_COST.AED;
  const net = gross - tools;

  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${url}#page`, url, name: p.title, description: p.description, inLanguage: 'en', dateModified: '2027-01-01', author: { '@id': `${SITE}/#founder` }, reviewedBy: { '@id': `${SITE}/#founder` }, about: { '@id': `${url}#service` } },
      {
        '@type': 'Service', '@id': `${url}#service`, name: p.h1, serviceType: 'AI automation consulting', url, description: p.description,
        provider: { '@type': 'ProfessionalService', '@id': `${SITE}/#business`, name: 'NAKSH369', url: `${SITE}/` },
        areaServed: { '@type': 'City', name: 'Dubai', containedInPlace: { '@type': 'Country', name: 'United Arab Emirates' } },
        audience: { '@type': 'BusinessAudience', name: ind.name },
      },
      { '@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'NAKSH369', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'AI automation', item: `${SITE}/ai-automation` },
        { '@type': 'ListItem', position: 3, name: p.short, item: url },
      ] },
    ],
  };

  const caps: React.CSSProperties = { fontFamily: 'var(--f-caps)', fontSize: '11px', letterSpacing: '2px', color: 'var(--gold-deep)' };
  const h2: React.CSSProperties = { fontFamily: 'var(--f-display)', fontWeight: 500, fontSize: 'clamp(24px,2.8vw,30px)', color: 'var(--teal-deep)', margin: '40px 0 10px' };
  const para: React.CSSProperties = { fontSize: '16px', lineHeight: 1.75, marginBottom: '14px' };
  const li: React.CSSProperties = { fontSize: '15px', lineHeight: 1.65, marginBottom: '8px' };
  const card: React.CSSProperties = { background: 'var(--cream-2)', border: '1px solid var(--line)', padding: '20px 22px', marginBottom: '16px' };
  const btn: React.CSSProperties = { display: 'inline-block', marginTop: '14px', marginRight: '10px', background: 'var(--teal-deep)', color: 'var(--cream)', padding: '12px 22px', textDecoration: 'none', fontFamily: 'var(--f-caps)', fontSize: '12px', letterSpacing: '2px' };
  const th: React.CSSProperties = { textAlign: 'left', padding: '8px 10px', borderBottom: '1px solid var(--line)', fontFamily: 'var(--f-caps)', fontSize: '11px', letterSpacing: '1px', color: 'var(--gold-deep)', fontWeight: 500 };
  const td: React.CSSProperties = { padding: '8px 10px', borderBottom: '1px solid var(--line-soft)', fontSize: '14px', verticalAlign: 'top' };
  const ext = BOOK.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  const fmt = (n: number) => `AED ${n.toLocaleString('en-US')}`;

  return (
    <main style={{ maxWidth: '860px', margin: '0 auto', padding: 'clamp(40px,6vw,80px) 20px', fontFamily: 'var(--f-sans)', color: 'var(--warm-mid)' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <nav aria-label="Breadcrumb" style={caps}>
        <Link href="/" style={{ color: 'var(--gold-deep)', textDecoration: 'none' }}>NAKSH369</Link>
        <span style={{ color: 'var(--warm-muted)' }}> · </span>
        <Link href="/ai-automation" style={{ color: 'var(--gold-deep)', textDecoration: 'none' }}>AI automation</Link>
        <span style={{ color: 'var(--warm-muted)' }}> · Dubai</span>
      </nav>

      <header>
        <h1 style={{ fontFamily: 'var(--f-display)', fontWeight: 300, fontSize: 'clamp(32px,4.6vw,50px)', lineHeight: 1.12, color: 'var(--teal-deep)', margin: '18px 0 12px' }}>{p.h1}</h1>
        <p style={{ ...caps, fontSize: '12px', margin: '0 0 14px' }}>Himanshou Mehtta · Life &amp; Growth Strategist · Dubai</p>
        <p style={{ fontSize: '18px', lineHeight: 1.7, color: 'var(--warm-dark)', margin: 0 }}>{p.intro}</p>
        <a href={BOOK} {...ext} style={btn}>Book a free 20-minute fit call</a>
      </header>

      <section aria-labelledby="dubai">
        <h2 id="dubai" style={h2}>What is different in Dubai</h2>
        <ul style={{ paddingLeft: '22px' }}>
          {p.localContext.map(c => <li key={c} style={li}>{c}</li>)}
        </ul>
      </section>

      <section aria-labelledby="uses">
        <h2 id="uses" style={h2}>Where AI automation saves time</h2>
        <p style={para}>The hours are estimates for {ind.modelFirm}. Read them as a starting point, not a result.</p>
        <table style={{ width: '100%', borderCollapse: 'collapse', margin: '6px 0 10px' }}>
          <thead><tr><th style={th}>Automation</th><th style={{ ...th, textAlign: 'right', whiteSpace: 'nowrap' }}>Hours back a month (est.)</th></tr></thead>
          <tbody>
            {ind.tasks.map(([t, h]) => <tr key={t}><td style={td}>{t}</td><td style={{ ...td, textAlign: 'right' }}>{h}</td></tr>)}
            <tr><td style={{ ...td, fontWeight: 600 }}>Total</td><td style={{ ...td, textAlign: 'right', fontWeight: 600 }}>about {Math.round(ind.hoursPerMonth)}</td></tr>
          </tbody>
        </table>
        <p style={{ fontSize: '14px', lineHeight: 1.6 }}><strong>Safeguards:</strong> {ind.guardrail}</p>
      </section>

      <section aria-labelledby="roi">
        <h2 id="roi" style={h2}>The return, worked out in the open</h2>
        <div style={card}>
          <ol style={{ paddingLeft: '20px', margin: 0 }}>
            <li style={li}><strong>Hours back:</strong> about {Math.round(ind.hoursPerMonth)} a month for the example firm.</li>
            <li style={li}><strong>Value of an hour:</strong> AED {RATE}, a conservative estimate from SME receptionist pay guides in Dubai, before visas, insurance and other employer costs.</li>
            <li style={li}><strong>Time value:</strong> {Math.round(ind.hoursPerMonth)} × AED {RATE} ≈ {fmt(gross)} a month.</li>
            <li style={li}><strong>Less tools and running costs:</strong> an assumed {fmt(tools)} a month, leaving about {fmt(net)} a month, or {fmt(net * 12)} a year.</li>
          </ol>
          <p style={{ fontSize: '13px', lineHeight: 1.6, margin: '12px 0 0' }}>An illustrative estimate, not a result for any client. Time value becomes a cash saving only when it avoids overtime, a new hire or an outsourced service. One-off set-up costs are not included, and nothing is guaranteed.</p>
        </div>
        <p style={para}>Try your own numbers. Nothing you enter is sent or stored.</p>
        <RoiCalculator initialIndustry={ind.id} initialCity="dubai" />
      </section>

      <section aria-labelledby="first">
        <h2 id="first" style={h2}>A good first automation: {/^[A-Z]{2}/.test(p.firstWorkflow.name) ? p.firstWorkflow.name : p.firstWorkflow.name.charAt(0).toLowerCase() + p.firstWorkflow.name.slice(1)}</h2>
        <ol style={{ paddingLeft: '22px' }}>
          {p.firstWorkflow.steps.map(s => <li key={s} style={li}>{s}</li>)}
        </ol>
        <p style={para}>{p.firstWorkflow.why}</p>
        <p style={para}>Himanshou designs and builds it in your own tools inside the 90-day <Link href="/ai-automation" style={{ color: 'var(--teal-deep)' }}>Growth Blueprint</Link>: one week to measure your baseline, a two-week pilot, then reviews at day 30 and day 90.</p>
      </section>

      <aside style={{ ...card, background: 'var(--gold-pale)', marginTop: '26px' }} aria-label="Book a fit call">
        <h2 style={{ fontFamily: 'var(--f-display)', fontWeight: 500, fontSize: '24px', color: 'var(--teal-deep)', margin: '0 0 8px' }}>Find out what your firm could get back</h2>
        <p style={{ fontSize: '15px', lineHeight: 1.65, margin: 0 }}>In a free 20-minute fit call, tell Himanshou where your team loses the most time. You’ll leave knowing whether automation would help and where to start, with no cost and no obligation.</p>
        <a href={BOOK} {...ext} style={btn}>Book a free fit call</a>
      </aside>

      <section aria-labelledby="author" style={card}>
        <h2 id="author" style={{ ...h2, margin: '0 0 8px', fontSize: '22px' }}>Who writes and builds this</h2>
        <p style={para}><Link href="/himanshou-mehtta" style={{ color: 'var(--teal-deep)' }}>Himanshou Mehtta</Link> is based in Dubai and spent ten years building services businesses for global technology companies, leading transformation deals for large banks. Earlier, he founded a process outsourcing company and grew it from 0 to 500 people in 18 months, so he knows first-hand where admin time goes as a team grows.</p>
        <p style={{ ...para, fontSize: '14px', marginBottom: 0 }}>{FOUNDER.credentials.filter((c) => /CISM|PMP|AWS|n8n/.test(c)).join(' · ')}. Page reviewed and updated 1 January 2027.</p>
      </section>

      <section aria-labelledby="faq">
        <h2 id="faq" style={h2}>Questions Dubai founders ask</h2>
        {p.faq.map(([q, a]) => (
          <div key={q} style={{ borderTop: '1px solid var(--line-soft)', padding: '14px 0' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--teal-deep)', margin: '0 0 6px' }}>{q}</h3>
            <p style={{ fontSize: '15px', lineHeight: 1.7, margin: 0 }}>{a}</p>
          </div>
        ))}
      </section>

      <nav aria-label="Other industries" style={{ marginTop: '30px', fontSize: '14px' }}>
        <p style={{ ...caps, margin: '0 0 6px' }}>Other industries in Dubai</p>
        {DUBAI_PAGES.filter(o => o.slug !== p.slug).map(o => (
          <div key={o.slug}><Link href={`/ai-automation/${o.slug}`} style={{ color: 'var(--teal-deep)' }}>{o.short}</Link></div>
        ))}
        <div><Link href="/ai-automation" style={{ color: 'var(--teal-deep)' }}>All AI automation use cases</Link></div>
      </nav>

      <p style={{ fontSize: '12px', lineHeight: 1.6, color: 'var(--warm-muted)', marginTop: '22px' }}>All hours, savings and values on this page are illustrative estimates for an example firm, built from public pay data and assumed task volumes. They are not results achieved for any client, and no specific saving, revenue or outcome is guaranteed. Nothing here is legal, financial or tax advice.</p>
      <p style={{ fontSize: '12px', color: 'var(--warm-muted)', marginTop: '8px' }}>NAKSH369 is a brand of Mehtta Nova FZCO, Premises 92937-001, IFZA Business Park, Building A1, Dubai Digital Park, Dubai Silicon Oasis, Dubai, UAE.</p>
      <div style={{ marginTop: '14px' }}><LegalLinks center={false} /></div>
    </main>
  );
}
