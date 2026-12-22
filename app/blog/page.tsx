import type { Metadata } from 'next';
import Link from 'next/link';
import { BLOG_POSTS, BLOG_AUTHOR, BLOG_NOTE } from '@/lib/blogPosts';
import { QUESTION_PAGES } from '@/lib/questionPages';
import LegalLinks from '@/components/LegalLinks';

const SITE = 'https://www.naksh369.com';

export const metadata: Metadata = {
  title: 'Guides to Vedic astrology, KP and decision timing · NAKSH369',
  description: 'Plain-language guides by Himanshou Mehtta on Vedic astrology, the KP system, muhurat, dashas, transits and numerology, for leaders, founders and families in the UAE and worldwide.',
  alternates: { canonical: '/blog' },
};

export default function BlogIndex() {
  const posts = [...BLOG_POSTS].sort((a, b) => b.published.localeCompare(a.published));
  const questions = QUESTION_PAGES.filter(q => q.lang === 'en');
  const ld = {
    '@context': 'https://schema.org', '@type': 'Blog', name: 'NAKSH369 Guides', url: `${SITE}/blog`, inLanguage: 'en',
    author: { '@type': 'Person', name: BLOG_AUTHOR.name, url: BLOG_AUTHOR.url },
    blogPost: posts.map(p => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE}/blog/${p.slug}`, datePublished: p.published, dateModified: p.updated })),
  };
  return (
    <main style={{ maxWidth: '860px', margin: '0 auto', padding: 'clamp(40px,6vw,80px) 20px', fontFamily: 'var(--f-sans)', color: 'var(--warm-mid)' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Link href="/" style={{ fontFamily: 'var(--f-caps)', fontSize: '11px', letterSpacing: '2px', color: 'var(--gold-deep)', textDecoration: 'none' }}>NAKSH369 · Know Your Moment®</Link>
      <h1 style={{ fontFamily: 'var(--f-display)', fontWeight: 300, fontSize: 'clamp(32px,4.6vw,48px)', lineHeight: 1.12, color: 'var(--teal-deep)', margin: '18px 0 12px' }}>Guides to Vedic astrology, KP and decision timing</h1>
      <p style={{ fontSize: '17px', lineHeight: 1.65, color: 'var(--warm-dark)', marginBottom: '30px' }}>I write these guides to explain how a chart is read and how timing is chosen, in plain language. Each one starts with a short answer, shows the method, and says what astrology can and cannot do.</p>
      {posts.map(p => (
        <article key={p.slug} style={{ borderTop: '1px solid var(--line)', padding: '20px 0' }}>
          <h2 style={{ fontFamily: 'var(--f-display)', fontWeight: 500, fontSize: '24px', lineHeight: 1.25, margin: '0 0 6px' }}><Link href={`/blog/${p.slug}`} style={{ color: 'var(--teal-deep)', textDecoration: 'none' }}>{p.title}</Link></h2>
          <p style={{ fontSize: '15px', lineHeight: 1.65, margin: '0 0 6px' }}>{p.description}</p>
          <p style={{ fontSize: '12px', color: 'var(--warm-muted)', margin: 0 }}>{p.tags.join(' · ')} · {p.minutes} min read</p>
        </article>
      ))}
      <section style={{ marginTop: '36px' }}>
        <h2 style={{ fontFamily: 'var(--f-display)', fontWeight: 500, fontSize: '26px', color: 'var(--teal-deep)', margin: '0 0 10px' }}>Quick answers</h2>
        <ul style={{ paddingLeft: '20px', columns: '2 280px', columnGap: '28px' }}>
          {questions.map(q => <li key={q.slug} style={{ marginBottom: '8px', fontSize: '15px', breakInside: 'avoid' }}><Link href={`/q/${q.slug}`} style={{ color: 'var(--teal-deep)' }}>{q.q}</Link></li>)}
        </ul>
        {QUESTION_PAGES.some(q => q.lang === 'ar') ? (
          <ul dir="rtl" lang="ar" style={{ paddingRight: '20px', marginTop: '10px' }}>
            {QUESTION_PAGES.filter(q => q.lang === 'ar').map(q => <li key={q.slug} style={{ marginBottom: '8px', fontSize: '15px' }}><Link href={`/q/${q.slug}`} style={{ color: 'var(--teal-deep)' }}>{q.q}</Link></li>)}
          </ul>
        ) : null}
      </section>
      <p style={{ fontSize: '14px', lineHeight: 1.65, marginTop: '30px' }}><strong style={{ color: 'var(--teal-deep)' }}>About the author.</strong> {BLOG_AUTHOR.bio}</p>
      <p style={{ fontSize: '12px', color: 'var(--warm-muted)', marginTop: '18px' }}>{BLOG_NOTE}</p>
      <div style={{ marginTop: '14px' }}><LegalLinks center={false} /></div>
    </main>
  );
}
