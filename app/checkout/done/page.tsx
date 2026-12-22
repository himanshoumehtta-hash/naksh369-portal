import Link from 'next/link';

export const metadata = { title: 'Payment · NAKSH369', robots: { index: false } };

export default async function Done({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const paid = status === 'paid';
  return (
    <main style={{ maxWidth: '640px', margin: '0 auto', padding: 'clamp(40px,6vw,80px) 20px', fontFamily: 'var(--f-sans)', color: 'var(--warm-mid)' }}>
      <Link href="/" style={{ fontFamily: 'var(--f-caps)', fontSize: '11px', letterSpacing: '2px', color: 'var(--gold-deep)', textDecoration: 'none' }}>NAKSH369 · Know Your Moment®</Link>
      <h1 style={{ fontFamily: 'var(--f-display)', fontWeight: 300, fontSize: 'clamp(28px,4vw,40px)', color: 'var(--teal-deep)', margin: '18px 0 14px' }}>{paid ? 'Thank you, your payment went through.' : 'Your payment was cancelled.'}</h1>
      <p style={{ lineHeight: 1.7 }}>{paid ? 'Please send your birth details on WhatsApp if you have not already, and your reading will follow there.' : 'Nothing was charged. You can try again from the readings page, or message us on WhatsApp.'}</p>
      <p><Link href="/readings" style={{ color: 'var(--gold-deep)' }}>Back to readings</Link></p>
    </main>
  );
}
