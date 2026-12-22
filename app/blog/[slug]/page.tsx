import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BLOG_POSTS, BLOG_AUTHOR, BLOG_NOTE, blogBySlug } from '@/lib/blogPosts';
import BlogCta from '@/components/blog/BlogCta';
import LegalLinks from '@/components/LegalLinks';

const SITE = 'https://www.naksh369.com';

export function generateStaticParams() { return BLOG_POSTS.map(p => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = blogBySlug(slug);
  if (!p) return {};
  return {
    title: `${p.title} · NAKSH369`,
    description: p.description,
    alternates: { canonical: `/blog/${p.slug}` },
    authors: [{ name: BLOG_AUTHOR.name, url: BLOG_AUTHOR.url }],
    openGraph: { type: 'article', title: p.title, description: p.description, url: `${SITE}/blog/${p.slug}`, siteName: 'NAKSH369', publishedTime: p.published, modifiedTime: p.updated, authors: [BLOG_AUTHOR.name] },
  };
}

const fmt = (d: string) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = blogBySlug(slug);
  if (!p) notFound();
  const url = `${SITE}/blog/${p.slug}`;
  const ld = [
    {
      '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.description,
      datePublished: p.published, dateModified: p.updated, inLanguage: 'en', mainEntityOfPage: url, url,
      keywords: p.tags.join(', '), abstract: p.answer,
      author: { '@type': 'Person', name: BLOG_AUTHOR.name, url: BLOG_AUTHOR.url, description: BLOG_AUTHOR.bio, sameAs: BLOG_AUTHOR.sameAs },
      publisher: { '@type': 'Organization', name: 'NAKSH369', url: SITE, parentOrganization: { '@type': 'Organization', name: 'Mehtta Nova FZCO' } },
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'NAKSH369', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE}/blog` },
      { '@type': 'ListItem', position: 3, name: p.title, item: url },
    ] },
  ];
  const h2: React.CSSProperties = { fontFamily: 'var(--f-display)', fontWeight: 500, fontSize: 'clamp(22px,2.6vw,28px)', color: 'var(--teal-deep)', margin: '34px 0 10px' };
  const para: React.CSSProperties = { fontSize: '16px', lineHeight: 1.75, marginBottom: '14px' };
  const others = BLOG_POSTS.filter(x => x.slug !== p.slug && !p.related.some(r => r.href === `/blog/${x.slug}`)).slice(0, 3);
  return (
    <main style={{ maxWidth: '760px', margin: '0 auto', padding: 'clamp(40px,6vw,80px) 20px', fontFamily: 'var(--f-sans)', color: 'var(--warm-mid)' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <nav aria-label="Breadcrumb" style={{ fontFamily: 'var(--f-caps)', fontSize: '11px', letterSpacing: '2px' }}>
        <Link href="/" style={{ color: 'var(--gold-deep)', textDecoration: 'none' }}>NAKSH369</Link>
        <span style={{ color: 'var(--warm-muted)' }}> · </span>
        <Link href="/blog" style={{ color: 'var(--gold-deep)', textDecoration: 'none' }}>Guides</Link>
      </nav>
      <article>
        <h1 style={{ fontFamily: 'var(--f-display)', fontWeight: 300, fontSize: 'clamp(30px,4.4vw,46px)', lineHeight: 1.15, color: 'var(--teal-deep)', margin: '18px 0 14px' }}>{p.title}</h1>
        <p style={{ fontSize: '13px', color: 'var(--warm-muted)', marginBottom: '24px' }}>
          By <a href={BLOG_AUTHOR.url} rel="author" style={{ color: 'var(--teal-deep)' }}>{BLOG_AUTHOR.name}</a> · <time dateTime={p.published}>{fmt(p.published)}</time>{p.updated !== p.published ? <> · Updated <time dateTime={p.updated}>{fmt(p.updated)}</time></> : null} · {p.minutes} min read
        </p>
        <section aria-label="Short answer" style={{ borderLeft: '3px solid var(--gold)', background: 'var(--cream-2)', padding: '16px 20px', marginBottom: '10px' }}>
          <div style={{ fontFamily: 'var(--f-caps)', fontSize: '11px', letterSpacing: '2px', color: 'var(--gold-deep)', marginBottom: '6px' }}>The short answer</div>
          <p style={{ fontSize: '17px', lineHeight: 1.7, color: 'var(--warm-dark)', margin: 0 }}>{p.answer}</p>
        </section>
        {p.blocks.map((b, i) => (
          <section key={i}>
            <h2 style={h2}>{b.h}</h2>
            {b.p?.map((t, j) => <p key={j} style={para}>{t}</p>)}
            {b.list ? <ul style={{ paddingLeft: '22px', marginBottom: '14px' }}>{b.list.map((t, j) => <li key={j} style={{ fontSize: '16px', lineHeight: 1.7, marginBottom: '6px' }}>{t}</li>)}</ul> : null}
            {b.after?.map((t, j) => <p key={j} style={para}>{t}</p>)}
          </section>
        ))}
        <section>
          <h2 style={h2}>Questions people ask</h2>
          {p.faq.map(([q, a], i) => (
            <div key={i} style={{ borderTop: '1px solid var(--line-soft)', padding: '14px 0' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--teal-deep)', marginBottom: '6px' }}>{q}</h3>
              <p style={{ fontSize: '15px', lineHeight: 1.7, margin: 0 }}>{a}</p>
            </div>
          ))}
        </section>
        <BlogCta kind={p.cta} />
        <section style={{ marginTop: '32px' }}>
          <h2 style={{ ...h2, fontSize: '20px', marginTop: 0 }}>Read next</h2>
          <ul style={{ paddingLeft: '20px' }}>
            {[...p.related, ...others.map(o => ({ href: `/blog/${o.slug}`, label: o.title }))].map(r => (
              <li key={r.href} style={{ marginBottom: '8px', fontSize: '15px' }}><Link href={r.href} style={{ color: 'var(--teal-deep)' }}>{r.label}</Link></li>
            ))}
          </ul>
        </section>
        <footer style={{ marginTop: '30px', paddingTop: '18px', borderTop: '1px solid var(--line)' }}>
          <p style={{ fontSize: '14px', lineHeight: 1.65 }}><strong style={{ color: 'var(--teal-deep)' }}>About the author.</strong> {BLOG_AUTHOR.bio}</p>
        </footer>
      </article>
      <p style={{ fontSize: '12px', color: 'var(--warm-muted)', marginTop: '22px' }}>{BLOG_NOTE}</p>
      <p style={{ fontSize: '12px', color: 'var(--warm-muted)', marginTop: '8px' }}>NAKSH369 is a brand of Mehtta Nova FZCO, Premises 92937-001, IFZA Business Park, Building A1, Dubai Digital Park, Dubai Silicon Oasis, Dubai, UAE.</p>
      <div style={{ marginTop: '14px' }}><LegalLinks center={false} /></div>
    </main>
  );
}
