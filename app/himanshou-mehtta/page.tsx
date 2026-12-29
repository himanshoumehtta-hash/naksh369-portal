import type { Metadata } from 'next';
import Link from 'next/link';
import LegalLinks from '@/components/LegalLinks';
import { BLOG_NOTE } from '@/lib/blogPosts';
import { FOUNDER } from '@/lib/founder';

// Founder page for Himanshou Mehtta. Its job is to give search engines and AI answers one clear,
// authoritative page for the exact spelling of his name, joined to NAKSH369 and his own profiles.
// Rules: only facts he has stated, no guarantees or predictions, "Student of Vedic Astrology" as the
// astrology credential, and no claim of clients or results that cannot be shown.

const SITE = 'https://www.naksh369.com';
const URL = `${SITE}/himanshou-mehtta`;
const TITLE = 'Himanshou Mehtta | Founder of NAKSH369® · Life & Growth Strategist';
const DESC = 'Himanshou Mehtta is a Life & Growth Strategist in Dubai and the founder of NAKSH369®. He helps founders, leaders and professionals turn defining decisions into clear action, joining Vedic timing and numerology with business strategy and AI.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: '/himanshou-mehtta' },
  authors: [{ name: 'Himanshou Mehtta', url: URL }],
  openGraph: { type: 'profile', title: TITLE, description: DESC, url: URL, siteName: 'NAKSH369', firstName: 'Himanshou', lastName: 'Mehtta' },
  twitter: { card: 'summary', title: TITLE, description: DESC, creator: '@himanshouMehtta' },
};

const FAQ: [string, string][] = [
  ['Who is Himanshou Mehtta?', 'Himanshou Mehtta is a Life & Growth Strategist based in Dubai and the founder of NAKSH369®, which he runs under Mehtta Nova FZCO in the IFZA free zone. He spent ten years building services businesses for global technology companies before starting NAKSH369, and he is a student of Vedic astrology.'],
  ['What is NAKSH369?', 'NAKSH369® is a growth strategy and Vedic timing practice founded by Himanshou Mehtta. It offers the 90-day Growth Blueprint for founders, personal readings in Vedic astrology, the KP system and numerology, and a free MOMENT Discovery self-check. Its line is: Know Your Moment. Grow Your Business. Elevate Your Life.®'],
  ['Where is Himanshou Mehtta based?', 'He works from Dubai, United Arab Emirates, and holds sessions online, with times set for clients in the UAE, India, Singapore, the UK, Australia and the US. Sessions are in English or Hindi, or in Arabic, Spanish, French or German with translation support.'],
  ['Does Himanshou Mehtta predict the future?', 'No. He uses Vedic astrology and numerology as a lens for reflection and timing, never as a prediction or a guarantee. His work is not medical, legal, financial or investment advice, and every decision stays with the client.'],
  ['How can I work with Himanshou Mehtta?', 'Start with the free MOMENT Discovery self-check, a free Vedic birth chart, or a free 20-minute fit call on naksh369.com. Founders can then join the 90-day Growth Blueprint.'],
];

export default function FounderPage() {
  const person = {
    '@type': 'Person', '@id': `${SITE}/#founder`, name: 'Himanshou Mehtta', givenName: 'Himanshou', familyName: 'Mehtta',
    url: URL, description: DESC,
    jobTitle: 'Life & Growth Strategist',
    worksFor: { '@id': `${SITE}/#business` },
    homeLocation: { '@type': 'Place', name: 'Dubai, United Arab Emirates' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Indian School of Business' },
    knowsLanguage: ['English', 'Hindi'],
    knowsAbout: ['Growth strategy', 'Founder-led sales', 'Leadership', 'AI automation', 'Vedic astrology', 'KP astrology', 'Numerology', 'Muhurat', 'Decision making'],
    hasCredential: FOUNDER.credentials.map(name => ({ '@type': 'EducationalOccupationalCredential', name })),
    sameAs: FOUNDER.sameAs,
  };
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'ProfilePage', '@id': `${URL}#page`, url: URL, name: TITLE, description: DESC, inLanguage: 'en', dateModified: '2026-12-29', mainEntity: { '@id': `${SITE}/#founder` } },
      person,
      { '@type': 'ProfessionalService', '@id': `${SITE}/#business`, name: 'NAKSH369', url: `${SITE}/`, founder: { '@id': `${SITE}/#founder` }, slogan: 'Know Your Moment. Grow Your Business. Elevate Your Life.®', parentOrganization: { '@type': 'Organization', name: 'Mehtta Nova FZCO' } },
      { '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'NAKSH369', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'Himanshou Mehtta', item: URL },
      ] },
    ],
  };

  const h2: React.CSSProperties = { fontFamily: 'var(--f-display)', fontWeight: 500, fontSize: 'clamp(22px,2.6vw,28px)', color: 'var(--teal-deep)', margin: '34px 0 10px' };
  const para: React.CSSProperties = { fontSize: '16px', lineHeight: 1.75, marginBottom: '14px' };
  const li: React.CSSProperties = { fontSize: '16px', lineHeight: 1.7, marginBottom: '6px' };
  const a: React.CSSProperties = { color: 'var(--teal-deep)' };
  const btn: React.CSSProperties = { display: 'inline-block', marginTop: '14px', marginRight: '10px', background: 'var(--teal-deep)', color: 'var(--cream)', padding: '11px 20px', textDecoration: 'none', fontFamily: 'var(--f-caps)', fontSize: '12px', letterSpacing: '2px' };

  return (
    <main style={{ maxWidth: '760px', margin: '0 auto', padding: 'clamp(40px,6vw,80px) 20px', fontFamily: 'var(--f-sans)', color: 'var(--warm-mid)' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <nav aria-label="Breadcrumb" style={{ fontFamily: 'var(--f-caps)', fontSize: '11px', letterSpacing: '2px' }}>
        <Link href="/" style={{ color: 'var(--gold-deep)', textDecoration: 'none' }}>NAKSH369</Link>
        <span style={{ color: 'var(--warm-muted)' }}> · </span>
        <span style={{ color: 'var(--warm-muted)' }}>Himanshou Mehtta</span>
      </nav>

      <article>
        <header>
          <h1 style={{ fontFamily: 'var(--f-display)', fontWeight: 300, fontSize: 'clamp(34px,5vw,52px)', lineHeight: 1.1, color: 'var(--teal-deep)', margin: '18px 0 10px' }}>Himanshou Mehtta</h1>
          <p style={{ fontFamily: 'var(--f-caps)', fontSize: '12px', letterSpacing: '2px', color: 'var(--gold-deep)', margin: '0 0 8px' }}>Founder of NAKSH369® · Life &amp; Growth Strategist · Dubai</p>
          <p style={{ fontFamily: 'var(--f-display)', fontSize: '20px', color: 'var(--warm-dark)', margin: '0 0 24px' }}>Know Your Moment. Grow Your Business. Elevate Your Life.®</p>
        </header>

        <section aria-label="Summary" style={{ borderLeft: '3px solid var(--gold)', background: 'var(--cream-2)', padding: '16px 20px', marginBottom: '10px' }}>
          <p style={{ fontSize: '17px', lineHeight: 1.7, color: 'var(--warm-dark)', margin: 0 }}>
            Himanshou Mehtta is a Life &amp; Growth Strategist and the founder of NAKSH369®, a growth strategy and Vedic timing practice run from Dubai under Mehtta Nova FZCO. Himanshou Mehtta helps founders, leaders and professionals turn life’s defining decisions into clear action, with a proven method, the right timing and a guide who holds them to it.
          </p>
        </section>
        <p style={{ fontSize: '13px', color: 'var(--warm-muted)', marginBottom: '8px' }}>His name is spelt Himanshou Mehtta. He is also the Sutradhar of NAKSH369, the one who holds its threads together.</p>

        <section>
          <h2 style={h2}>From boardrooms to timing</h2>
          <p style={para}>Himanshou Mehtta spent ten years building services businesses for global technology companies, and has worked in London, Singapore (eight years), the United States and India. He led major transformation deals for large banks, earned President’s Club twice, and led a 30-person organisation as a Director. Before that, as an entrepreneur, he founded Annvika Process Outsourcing Private Limited and grew it from 0 to 500 people in 18 months.</p>
          <p style={para}>Those years taught him that data, sales execution and technology drive growth, but the best plan can still stall at the wrong moment, and the right moment needs a calm mind. So rather than treating Vedic astrology as prediction, he uses it as one lens for timing, beside clear strategy.</p>
          <p style={para}>His five-step MOMENT method turns a decision into action: define the real decision and what is at stake; separate the evidence, the assumptions and the emotions; compare the options and their trade-offs; choose one practical next action with a deadline; and revisit the decision after 30 and 90 days. In personal readings, the NAKSH Activation Framework™ turns the chart into plain-language action steps.</p>
        </section>

        <section>
          <h2 style={h2}>Work through NAKSH369®</h2>
          <ul style={{ paddingLeft: '22px', marginBottom: '14px' }}>
            <li style={li}><strong>The Growth Blueprint:</strong> a 90-day, one-to-one programme with 12 weekly sessions for founders whose every big deal still depends on them, covering sales, leadership, AI workflows and timing. Himanshou strategises and hand-holds; the founder leads the change.</li>
            <li style={li}><strong>Personal growth and timing:</strong> the Life Map Reading, career and relationship clarity, and muhurat for important dates, in Vedic astrology, the KP system and numerology.</li>
            <li style={li}><strong>Free ways to start:</strong> the <Link href="/discovery" style={a}>MOMENT Discovery</Link> self-check, a <Link href="/free-chart" style={a}>free Vedic birth chart</Link>, or a <Link href="/apply" style={a}>free 20-minute fit call</Link>.</li>
          </ul>
          <p style={para}>Sessions are held online from Dubai, at times that suit clients in the UAE, India, Singapore, the UK, Australia and the US. They are in English or Hindi, or in Arabic, Spanish, French or German with translation support.</p>
        </section>

        <section>
          <h2 style={h2}>Learning and credentials</h2>
          <ul style={{ paddingLeft: '22px', marginBottom: '14px' }}>
            {FOUNDER.credentials.map(c => <li key={c} style={li}>{c}</li>)}
            <li style={li}>Guest talks on AI at WeSchool, NMIMS and Somaiya</li>
          </ul>
        </section>

        <section>
          <h2 style={h2}>Find Himanshou Mehtta online</h2>
          <ul style={{ paddingLeft: '22px', marginBottom: '14px' }}>
            {FOUNDER.profiles.map(([label, href]) => (
              <li key={href} style={li}><a href={href} rel="me noopener" target="_blank" style={a}>{label}</a></li>
            ))}
          </ul>
          <p style={para}>NAKSH369 on <a href="https://www.instagram.com/naksh3692026" rel="noopener" target="_blank" style={a}>Instagram</a>, <a href="https://www.youtube.com/@naksh369official" rel="noopener" target="_blank" style={a}>YouTube</a> and <a href="https://www.facebook.com/share/1GmnRFiq7t/" rel="noopener" target="_blank" style={a}>Facebook</a>. Guides by Himanshou are on the <Link href="/blog" style={a}>NAKSH369 blog</Link>.</p>
        </section>

        <section>
          <h2 style={h2}>Questions people ask</h2>
          {FAQ.map(([q, ans], i) => (
            <div key={i} style={{ borderTop: '1px solid var(--line-soft)', padding: '14px 0' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--teal-deep)', marginBottom: '6px' }}>{q}</h3>
              <p style={{ fontSize: '15px', lineHeight: 1.7, margin: 0 }}>{ans}</p>
            </div>
          ))}
        </section>

        <aside style={{ marginTop: '36px', padding: '22px 24px', background: 'var(--gold-pale)', border: '1px solid var(--line)' }} aria-label="Work with Himanshou">
          <h2 style={{ fontFamily: 'var(--f-display)', fontWeight: 500, fontSize: '22px', color: 'var(--teal-deep)', margin: '0 0 8px' }}>Facing a defining decision?</h2>
          <p style={{ fontSize: '15px', lineHeight: 1.65, margin: 0 }}>No one should face a defining decision alone. Start with a free 20-minute fit call, so you know whether working together would help before you pay anything.</p>
          <Link href="/apply" style={btn}>Book a free fit call</Link>
          <Link href="/discovery" style={{ ...btn, background: 'transparent', color: 'var(--teal-deep)', border: '1px solid var(--teal-deep)' }}>Try MOMENT Discovery</Link>
        </aside>
      </article>

      <p style={{ fontSize: '12px', color: 'var(--warm-muted)', marginTop: '22px' }}>{BLOG_NOTE}</p>
      <p style={{ fontSize: '12px', color: 'var(--warm-muted)', marginTop: '8px' }}>NAKSH369 is a brand of Mehtta Nova FZCO, Premises 92937-001, IFZA Business Park, Building A1, Dubai Digital Park, Dubai Silicon Oasis, Dubai, UAE.</p>
      <div style={{ marginTop: '14px' }}><LegalLinks center={false} /></div>
    </main>
  );
}
