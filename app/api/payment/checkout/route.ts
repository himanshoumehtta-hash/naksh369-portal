import { NextRequest, NextResponse } from 'next/server';
import { stripeKey, amountMinor, isCur, isItem, ITEM_NAMES } from '@/lib/stripe';

// Creates a Stripe Checkout session for one reading. Returns 503 until a Stripe key is set in Netlify.
export async function POST(req: NextRequest) {
  const k = stripeKey();
  if (!k) return NextResponse.json({ ok: false, error: 'Card payments are not open yet.' }, { status: 503 });
  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false, error: 'Bad request' }, { status: 400 }); }
  const { item, currency } = (body || {}) as { item?: unknown; currency?: unknown };
  if (!isItem(item) || !isCur(currency)) return NextResponse.json({ ok: false, error: 'Bad request' }, { status: 400 });

  const site = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.naksh369.com';
  const form = new URLSearchParams({
    mode: 'payment',
    'line_items[0][quantity]': '1',
    'line_items[0][price_data][currency]': currency.toLowerCase(),
    'line_items[0][price_data][unit_amount]': String(amountMinor(item, currency)),
    'line_items[0][price_data][product_data][name]': ITEM_NAMES[item],
    'metadata[item]': item,
    success_url: `${site}/checkout/done?status=paid&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${site}/checkout/done?status=cancelled`,
  });
  const r = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${k.key}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: form,
  });
  if (!r.ok) return NextResponse.json({ ok: false, error: 'Could not start the payment. Please try again.' }, { status: 502 });
  const s = (await r.json()) as { url?: string };
  if (!s.url) return NextResponse.json({ ok: false, error: 'Could not start the payment. Please try again.' }, { status: 502 });
  return NextResponse.json({ ok: true, url: s.url, test: !k.live });
}
