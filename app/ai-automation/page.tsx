import type { Metadata } from 'next';
import Link from 'next/link';
import LegalLinks from '@/components/LegalLinks';
import RoiCalculator from '@/components/RoiCalculator';
import UseCaseFinder from '@/components/UseCaseFinder';
import { AUTOMATION_INDUSTRIES, AUTOMATION_CITIES, MORE_INDUSTRIES, timeValue } from '@/lib/automation';
import { FIT_CALL_BOOKING_URL } from '@/lib/booking';
import { DUBAI_PAGES } from '@/lib/dubaiPages';

// AI automation inside the Growth Blueprint. Rules for this page: sell outcomes, not technology;
// every figure is an illustrative estimate and says so; no case studies, testimonials or client
// results that cannot be shown; no guarantee of savings; the call to action is the free fit call.

const SITE = 'https://www.naksh369.com';
const URL = `${SITE}/ai-automation`;
const TITLE = 'AI Automation for Growing Businesses | NAKSH369® · Himanshou Mehtta';
const DESC = 'AI automation for property, real estate, IT services, recruitment and multi-location businesses in Dubai, Singapore, Australia, London and New York. Less admin, faster replies, better conversion and time back for founders, planned inside the 90-day Growth Blueprint. Free 20-minute fit call.';
const BOOK = FIT_CALL_BOOKING_URL || '/apply';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: '/ai-automation' },
  openGraph: { type: 'website', title: TITLE, description: DESC, url: URL, siteName: 'NAKSH369' },
  twitter: { card: 'summary', title: TITLE, description: DESC, creator: '@himanshouMehtta' },
};

const FAQ: [string, string][] = [
  ['What can AI automation do for my business?', 'It takes over the repetitive work that sits between your customers and your team: first replies to enquiries, booking and reminders, chasing documents and timesheets, sorting requests and drafting reports or proposals for someone to check. The aim is simple: less admin, faster responses, more enquiries turned into business and more time for you as the founder.'],
  ['Which industries do you work with?', 'Three first: property management and real estate, IT services and consulting, and recruitment and staffing. Salons, fitness studios and restaurants with three or more locations are a good fit too, and so are company formation and professional services firms, logistics and freight, home services and the front desk of clinics. These businesses have recurring work, enough volume to make automation worth it and staff time that costs real money.'],
  ['Which countries do you work in?', 'Clients are in Dubai and the wider UAE, Singapore, Sydney and Melbourne, London and New York. Sessions are online from Dubai, at times that suit your time zone, in English or Hindi, with translation support for Arabic, Spanish, French and German.'],
  ['How much time and money could we save?', 'For the example firms on this page, the estimate is roughly 65 to 107 hours a month, depending on the industry. That is an illustration, not a promise. Before anything is built, we measure one week of your real workload, then run a two-week pilot and compare the two, so you see your own numbers.'],
  ['How do you work out the return?', 'Hours saved a month, multiplied by what an hour of that work costs you. We start from public wage data for your city and replace it with your own salary bands. Time saved becomes a cash saving only when it avoids overtime, a new hire, a temp or an outsourced service. Otherwise it is time back for sales, clients and decisions, which is often worth more. We then take off the monthly cost of the tools and their upkeep, and we show you honestly if that leaves the numbers negative, because then the automation is not worth it yet.'],
  ['What won’t you automate, and what can’t you promise?', 'We never send unsolicited bulk emails, messages or calls, scrape personal data, write fake reviews, pretend to be a customer or get around a platform’s security or rules. Automations never make hiring, medical, legal, financial or other regulated decisions on their own; a qualified person on your team decides. We can’t promise a number of leads, a saving or a return, only that we measure honestly against your own baseline.'],
  ['What does it cost?', 'AI automation is planned inside the Growth Blueprint, the 90-day programme with 12 weekly one-to-one sessions, at AED 7,500 (about US$2,050, £1,575, S$2,650 or A$3,150). Tool, hosting and WhatsApp Business message fees depend on your set-up and are priced with you before you commit. Any larger build is scoped and priced in writing first.'],
  ['How long until the first automation is working?', 'Usually within the first month. Your Growth Map in week 1 names the one task to automate first, and we aim to have it running as a pilot within the first month, measured against your baseline, and we review it with you at day 30 and day 90. The timing depends on your systems and your team’s availability, so it is agreed with you, not promised.'],
  ['Do I need new software?', 'Usually not. Automations connect to what you already use, such as WhatsApp, Gmail or Outlook, Google Sheets, your CRM, or your property, booking or ticketing system. Where possible we use open-source and free tools, kept up to date, in accounts you own.'],
  ['Will AI talk to my customers without supervision?', 'Only for simple, low-risk replies you approve in advance, like a first acknowledgement or a booking confirmation. Anything about money, contracts, arrears, hiring decisions or health waits for a person on your team to approve. Your existing systems stay the record of truth.'],
  ['Is my data safe?', 'Yes, because security is built in from day one. Each client has their own set-up with the least access needed. Passwords, card details and ID documents never pass through an automation. No automation can change bank details or payee instructions; any such request is flagged for a phone check. Tools are kept patched, and every approval is logged.'],
  ['Will Himanshou build the automations himself?', 'Yes. He maps the work with you, chooses the first automations, then designs and builds them himself in your tools, tests them with your team and measures the result. If you have your own developers or a preferred builder, he can work alongside them instead. Either way, your team stays in charge of the business and approves anything sensitive.'],
  ['Who is this not for?', 'Businesses that only need a basic website, buyers looking for the cheapest quote, and teams without an owner or manager ready to make changes. It works best for a business with recurring work, a real cost of staff time and a founder ready to act within the next 90 days.'],
  ['Where does astrology come in?', 'It doesn’t have to. AI automation is a business service and stands on its own. Vedic timing is an optional lens inside the Growth Blueprint, for founders who want it, and it is never a prediction.'],
  ['How do I start?', 'Book a free 20-minute fit call. Tell Himanshou where your team loses the most time, and he will tell you honestly whether automation would help, which task to start with and whether the Growth Blueprint fits. There is no cost and no obligation.'],
];

// FAQ groups for the page, by position in FAQ. Every question sits in exactly one group.
const FAQ_GROUPS: [string, number[]][] = [
  ['Getting started', [0, 1, 2, 12, 14]],
  ['Savings, cost and timing', [3, 4, 6, 7]],
  ['How it works', [8, 11, 13]],
  ['Safety and limits', [5, 9, 10]],
];

const STEPS: [string, string][] = [
  ['Measure', 'One week of your real workload: what comes in, who handles it and how long it takes. This is your baseline.'],
  ['Map', 'Your Growth Map picks the one task to automate first, the one with the clearest return and the lowest risk.'],
  ['Build and pilot', 'I build the workflow into the tools you already use, with a person approving anything sensitive, then we pilot it for two weeks.'],
  ['Review and grow', 'We compare the pilot with your baseline at day 30 and day 90, keep what works, and plan the next automation.'],
];

const MARKETS: [string, string][] = [
  ['Dubai', 'property management, real estate, IT services and company formation'],
  ['Singapore', 'logistics, recruitment, corporate secretarial firms and IT consultancies'],
  ['Sydney and Melbourne', 'property management, construction contractors, home services and accounting firms'],
  ['London', 'recruitment, estate agents, accounting and professional services'],
  ['New York', 'IT managed services, property management, digital agencies and multi-location restaurants'],
];

export default function AiAutomationPage() {
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${URL}#page`, url: URL, name: TITLE, description: DESC, inLanguage: 'en', dateModified: '2026-12-30', about: { '@id': `${URL}#service` } },
      {
        '@type': 'Service', '@id': `${URL}#service`, name: 'AI automation inside the Growth Blueprint', serviceType: 'AI automation consulting',
        provider: { '@id': `${SITE}/#business` }, url: URL, description: DESC,
        areaServed: ['Dubai', 'United Arab Emirates', 'Singapore', 'Sydney', 'Melbourne', 'London', 'New York'],
        audience: { '@type': 'BusinessAudience', name: 'Founders of property, real estate, IT services, recruitment and multi-location businesses' },
      },
      { '@type': 'ProfessionalService', '@id': `${SITE}/#business`, name: 'NAKSH369', url: `${SITE}/`, slogan: 'Know Your Moment. Grow Your Business. Elevate Your Life.®', parentOrganization: { '@type': 'Organization', name: 'Mehtta Nova FZCO' } },
      { '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'NAKSH369', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'AI automation', item: URL },
      ] },
    ],
  };

  const h2: React.CSSProperties = { fontFamily: 'var(--f-display)', fontWeight: 500, fontSize: 'clamp(24px,2.8vw,32px)', color: 'var(--teal-deep)', margin: '44px 0 10px' };
  const h3: React.CSSProperties = { fontFamily: 'var(--f-display)', fontWeight: 600, fontSize: '22px', color: 'var(--teal-deep)', margin: '0 0 6px' };
  const para: React.CSSProperties = { fontSize: '16px', lineHeight: 1.75, marginBottom: '14px' };
  const li: React.CSSProperties = { fontSize: '15px', lineHeight: 1.65, marginBottom: '6px' };
  const card: React.CSSProperties = { background: 'var(--cream-2)', border: '1px solid var(--line)', padding: '20px 22px', marginBottom: '16px' };
  const btn: React.CSSProperties = { display: 'inline-block', marginTop: '14px', marginRight: '10px', background: 'var(--teal-deep)', color: 'var(--cream)', padding: '12px 22px', textDecoration: 'none', fontFamily: 'var(--f-caps)', fontSize: '12px', letterSpacing: '2px' };
  const ghost: React.CSSProperties = { ...btn, background: 'transparent', color: 'var(--teal-deep)', border: '1px solid var(--teal-deep)' };
  const caps: React.CSSProperties = { fontFamily: 'var(--f-caps)', fontSize: '11px', letterSpacing: '2px', color: 'var(--gold-deep)' };
  const th: React.CSSProperties = { textAlign: 'left', padding: '8px 10px', borderBottom: '1px solid var(--line)', fontFamily: 'var(--f-caps)', fontSize: '11px', letterSpacing: '1px', color: 'var(--gold-deep)', fontWeight: 500 };
  const td: React.CSSProperties = { padding: '8px 10px', borderBottom: '1px solid var(--line-soft)', fontSize: '14px', verticalAlign: 'top' };
  const ext = BOOK.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};

  return (
    <main style={{ maxWidth: '900px', margin: '0 auto', padding: 'clamp(40px,6vw,80px) 20px', fontFamily: 'var(--f-sans)', color: 'var(--warm-mid)' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <nav aria-label="Breadcrumb" style={caps}>
        <Link href="/" style={{ color: 'var(--gold-deep)', textDecoration: 'none' }}>NAKSH369</Link>
        <span style={{ color: 'var(--warm-muted)' }}> · </span>
        <span style={{ color: 'var(--warm-muted)' }}>AI automation</span>
      </nav>

      <header>
        <h1 style={{ fontFamily: 'var(--f-display)', fontWeight: 300, fontSize: 'clamp(34px,5vw,54px)', lineHeight: 1.1, color: 'var(--teal-deep)', margin: '18px 0 12px' }}>
          Less admin, faster replies and your time back, with AI that works inside your business
        </h1>
        <p style={{ ...caps, fontSize: '12px', margin: '0 0 14px' }}>Himanshou Mehtta · Life &amp; Growth Strategist · Dubai, Singapore, Australia, London, New York</p>
        <p style={{ fontSize: '18px', lineHeight: 1.7, color: 'var(--warm-dark)', margin: '0 0 6px' }}>
          Most growing businesses lose hours every week to the same work: answering the same questions, booking and rebooking, chasing documents and writing the same reports. I help founders find that work, build the automation for the right part of it safely, and measure what it gives back, so your team spends its time on customers and you spend yours on growth.
        </p>
        <a href={BOOK} {...ext} style={btn}>Book a free 20-minute fit call</a>
        <a href="#roi" style={ghost}>Estimate your time back</a>
        <p style={{ fontSize: '13px', marginTop: '12px', color: 'var(--warm-muted)' }}>Know Your Moment. Grow Your Business. Elevate Your Life.®</p>
      </header>

      <section aria-labelledby="outcomes">
        <h2 id="outcomes" style={h2}>What you get, in plain terms</h2>
        <ul style={{ paddingLeft: '22px' }}>
          <li style={li}><strong>Less administration:</strong> the repetitive steps run on their own, and your team checks rather than types.</li>
          <li style={li}><strong>Faster customer response:</strong> every enquiry gets a first reply in minutes, day or night, in the customer’s language.</li>
          <li style={li}><strong>Better sales conversion:</strong> fewer leads go cold, and your people speak to the ones who are ready.</li>
          <li style={li}><strong>More time for the founder:</strong> fewer things wait for you, and you get one clear summary instead of twenty updates.</li>
        </ul>
        <p style={para}>The technology matters less than the result, so we start from the outcome and pick the simplest tool that gets you there.</p>
      </section>

      <section id="find" aria-labelledby="find-h">
        <h2 id="find-h" style={h2}>Find the use cases for your business</h2>
        <p style={para}>Pick your industry and answer a few quick questions. You’ll see where automation would help first, with an illustrative estimate of the time it could give back.</p>
        <UseCaseFinder />
      </section>

      <section aria-labelledby="industries">
        <h2 id="industries" style={h2}>Use cases by industry</h2>
        <p style={para}>One repeatable approach, tuned to each industry. The hours below are estimates for an example firm, so read them as a starting point, not a result.</p>
        <p style={{ ...para, fontSize: '15px' }}><strong>Industry guides for Dubai:</strong>{' '}
          {DUBAI_PAGES.map((d, i) => <span key={d.slug}>{i > 0 ? ' · ' : ''}<Link href={`/ai-automation/${d.slug}`} style={{ color: 'var(--teal-deep)' }}>{d.short.replace(', Dubai', '')}</Link></span>)}
        </p>
        {AUTOMATION_INDUSTRIES.map(ind => (
          <article key={ind.id} style={card} aria-label={ind.name}>
            <div style={{ ...caps, marginBottom: '6px' }}>{ind.tier === 'primary' ? 'Priority industry' : 'Also a good fit'}</div>
            <h3 style={h3}>{ind.name}</h3>
            <p style={{ fontSize: '15px', lineHeight: 1.65, margin: '0 0 10px', color: 'var(--warm-dark)' }}>{ind.outcome}</p>
            <table style={{ width: '100%', borderCollapse: 'collapse', margin: '6px 0 10px' }}>
              <thead><tr><th style={th}>Automation</th><th style={{ ...th, textAlign: 'right', whiteSpace: 'nowrap' }}>Hours back a month (est.)</th></tr></thead>
              <tbody>
                {ind.tasks.map(([t, h]) => (
                  <tr key={t}><td style={td}>{t}</td><td style={{ ...td, textAlign: 'right' }}>{h}</td></tr>
                ))}
                <tr><td style={{ ...td, fontWeight: 600 }}>Total for {ind.modelFirm}</td><td style={{ ...td, textAlign: 'right', fontWeight: 600 }}>about {Math.round(ind.hoursPerMonth)}</td></tr>
              </tbody>
            </table>
            <p style={{ fontSize: '14px', lineHeight: 1.6, margin: '0 0 6px' }}>
              <strong>Time value a month, before tools:</strong>{' '}
              {AUTOMATION_CITIES.map(c => `${c.name} ${c.currency} ${timeValue(ind.hoursPerMonth, c.rate).toLocaleString('en-US')}`).join(' · ')}
            </p>
            <p style={{ fontSize: '14px', lineHeight: 1.6, margin: '0 0 6px' }}><strong>Strongest markets:</strong> {ind.markets}.</p>
            <p style={{ fontSize: '14px', lineHeight: 1.6, margin: 0 }}><strong>Safeguards:</strong> {ind.guardrail}</p>
          </article>
        ))}
      </section>

      <section aria-labelledby="more">
        <h2 id="more" style={h2}>More industries the same approach fits</h2>
        <p style={para}>These follow the same method. Their hours are measured on the fit call, so they have no estimate here yet.</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
          {MORE_INDUSTRIES.map(m => (
            <article key={m.id} style={{ ...card, flex: '1 1 380px' }} aria-label={m.name}>
              <h3 style={{ ...h3, fontSize: '20px' }}>{m.name}</h3>
              <p style={{ fontSize: '15px', lineHeight: 1.6, margin: '0 0 8px', color: 'var(--warm-dark)' }}>{m.useCase}</p>
              <ol style={{ paddingLeft: '20px', margin: '0 0 8px' }}>
                {m.workflow.map(w => <li key={w} style={{ ...li, fontSize: '14px' }}>{w}</li>)}
              </ol>
              <p style={{ fontSize: '14px', lineHeight: 1.6, margin: 0 }}><strong>Safeguards:</strong> {m.safeguard}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="markets">
        <h2 id="markets" style={h2}>Where it fits best, market by market</h2>
        <p style={para}>The best clients have higher staff costs, recurring work and enough scale to make a 90-day programme worth it.</p>
        <ul style={{ paddingLeft: '22px' }}>
          {MARKETS.map(([m, s]) => <li key={m} style={li}><strong>{m}:</strong> {s}.</li>)}
        </ul>
      </section>

      <section id="roi" aria-labelledby="roi-h">
        <h2 id="roi-h" style={h2}>Estimate your time back</h2>
        <p style={para}>A quick, honest estimate. It multiplies the hours an example firm could save by a conservative hourly cost in your city, then takes off your monthly tool and running costs, so it can show a loss. Your real numbers come from measuring your own workload.</p>
        <RoiCalculator />
        <p style={{ fontSize: '13px', lineHeight: 1.6, marginTop: '12px' }}>
          Hourly costs used: Dubai AED 40 (estimate from SME receptionist pay guides, the weakest source here), Singapore SGD 16 (estimate from the Ministry of Manpower Occupational Wage Survey 2025), Sydney and Melbourne AUD 26.44 (Fair Work national minimum wage from 1 July 2026), London GBP 15.45 (London Living Wage 2026-27), New York USD 28.72 (US Bureau of Labor Statistics, office and administrative support, May 2025). These are wage-only floors before employer costs, so real costs are usually higher.
        </p>
      </section>

      <section aria-labelledby="how">
        <h2 id="how" style={h2}>How it works</h2>
        <ol style={{ paddingLeft: '22px' }}>
          {STEPS.map(([t, d], i) => <li key={t} style={li}><strong>{i + 1}. {t}:</strong> {d}</li>)}
        </ol>
        <p style={para}>This runs inside the <Link href="/#growth-blueprint" style={{ color: 'var(--teal-deep)' }}>Growth Blueprint</Link>: 90 days and 12 weekly one-to-one sessions at AED 7,500, with sales, leadership and execution alongside the automation.</p>
      </section>

      <aside style={{ ...card, background: 'var(--gold-pale)', marginTop: '30px' }} aria-label="Book a fit call">
        <h2 style={{ ...h3, fontSize: '24px' }}>Where does your team lose the most time?</h2>
        <p style={{ fontSize: '15px', lineHeight: 1.65, margin: 0 }}>Bring that one task to a free 20-minute fit call. You’ll leave knowing whether automation would help, where to start and whether the Growth Blueprint is right for you.</p>
        <a href={BOOK} {...ext} style={btn}>Book a free fit call</a>
      </aside>

      <section aria-labelledby="fit">
        <h2 id="fit" style={h2}>Is this right for you?</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ ...card, flex: '1 1 300px' }}>
            <h3 style={h3}>A good fit</h3>
            <ul style={{ paddingLeft: '20px', margin: 0 }}>
              <li style={li}>A growing team where staff time costs real money</li>
              <li style={li}>Recurring work: enquiries, bookings, tickets, documents, reports</li>
              <li style={li}>A founder who still has to step in to keep things moving</li>
              <li style={li}>Ready to act within the next 90 days</li>
            </ul>
          </div>
          <div style={{ ...card, flex: '1 1 300px' }}>
            <h3 style={h3}>Probably not a fit</h3>
            <ul style={{ paddingLeft: '20px', margin: 0 }}>
              <li style={li}>You only need a basic website or a one-off chatbot</li>
              <li style={li}>The lowest price matters more than the result</li>
              <li style={li}>No one in the business can own the change</li>
              <li style={li}>You want mass unsolicited outreach or fake reviews</li>
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="security">
        <h2 id="security" style={h2}>Built safely from the start</h2>
        <p style={para}>I hold CISM and AWS security certifications, so security is part of the design, not an afterthought.</p>
        <ul style={{ paddingLeft: '22px' }}>
          <li style={li}><strong>A person approves the important things:</strong> money, contracts, arrears, hiring and health questions always go to your team.</li>
          <li style={li}><strong>Least access:</strong> each client has their own set-up, with read-only access wherever possible and keys stored securely, never in plain text.</li>
          <li style={li}><strong>Fraud checks:</strong> no automation can change bank details or payee instructions. Any such request is flagged for a phone check.</li>
          <li style={li}><strong>Minimum data:</strong> passwords, card details and ID documents never pass through a workflow, and every approval is logged.</li>
          <li style={li}><strong>Kept up to date:</strong> tools are patched and checked against security advisories every month.</li>
          <li style={li}><strong>Your rules:</strong> customer messages follow local privacy and marketing law, and reminders go only to people who agreed to them.</li>
        </ul>
      </section>

      <section aria-labelledby="faq">
        <h2 id="faq" style={h2}>Questions founders ask</h2>
        {FAQ_GROUPS.map(([group, idx], g) => (
          <div key={group} style={{ marginTop: '18px' }}>
            <p style={{ ...caps, fontSize: '12px', margin: '0 0 6px' }}>{group}</p>
            {idx.map((i, n) => (
              <details key={i} open={g === 0 && n === 0} style={{ borderTop: '1px solid var(--line-soft)', padding: '12px 0' }}>
                <summary style={{ cursor: 'pointer' }}><h3 style={{ display: 'inline', fontSize: '16px', fontWeight: 600, color: 'var(--teal-deep)', margin: 0 }}>{FAQ[i][0]}</h3></summary>
                <p style={{ fontSize: '15px', lineHeight: 1.7, margin: '8px 0 0' }}>{FAQ[i][1]}</p>
              </details>
            ))}
          </div>
        ))}
      </section>

      <aside style={{ ...card, background: 'var(--gold-pale)', marginTop: '30px' }} aria-label="Start">
        <h2 style={{ ...h3, fontSize: '24px' }}>Start with one task</h2>
        <p style={{ fontSize: '15px', lineHeight: 1.65, margin: 0 }}>No one should face a defining decision alone, and that includes how to bring AI into your business. A free 20-minute fit call is the first step, with no cost and no obligation.</p>
        <a href={BOOK} {...ext} style={btn}>Book a free fit call</a>
        <Link href="/himanshou-mehtta" style={ghost}>About Himanshou Mehtta</Link>
      </aside>

      <p style={{ fontSize: '12px', lineHeight: 1.6, color: 'var(--warm-muted)', marginTop: '22px' }}>
        All hours, savings and time values on this page are illustrative estimates for example firms, built from public wage data and assumed task volumes. They are not results achieved for any client, and no specific saving, revenue or outcome is guaranteed. Actual results depend on your workload, data, systems and how your team adopts the changes. Nothing here is legal, financial or tax advice.
      </p>
      <p style={{ fontSize: '12px', color: 'var(--warm-muted)', marginTop: '8px' }}>NAKSH369 is a brand of Mehtta Nova FZCO, Premises 92937-001, IFZA Business Park, Building A1, Dubai Digital Park, Dubai Silicon Oasis, Dubai, UAE.</p>
      <div style={{ marginTop: '14px' }}><LegalLinks center={false} /></div>
    </main>
  );
}
