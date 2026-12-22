import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

// Receives Stripe events. Verifies the signature with STRIPE_WEBHOOK_SECRET and acknowledges paid checkouts.
// Fulfilment (marking a reading paid and sending it) is added once the AI reading flow goes live.
export async function POST(req: NextRequest) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET || '';
  if (!secret) return NextResponse.json({ ok: false }, { status: 503 });
  const payload = await req.text();
  const sig = req.headers.get('stripe-signature') || '';
  const parts = Object.fromEntries(sig.split(',').map(p => p.split('=') as [string, string]));
  const t = parts.t, v1 = parts.v1;
  if (!t || !v1) return NextResponse.json({ ok: false }, { status: 400 });
  if (Math.abs(Date.now() / 1000 - Number(t)) > 300) return NextResponse.json({ ok: false }, { status: 400 });
  const expected = crypto.createHmac('sha256', secret).update(`${t}.${payload}`).digest('hex');
  const a = Buffer.from(expected), b = Buffer.from(v1);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return NextResponse.json({ ok: false }, { status: 400 });

  let event: { type?: string; data?: { object?: { id?: string; metadata?: Record<string, string>; amount_total?: number; currency?: string } } };
  try { event = JSON.parse(payload); } catch { return NextResponse.json({ ok: false }, { status: 400 }); }
  if (event.type === 'checkout.session.completed') {
    const o = event.data?.object;
    console.log('stripe paid', o?.id, o?.metadata?.item, o?.amount_total, o?.currency);
  }
  return NextResponse.json({ received: true });
}
