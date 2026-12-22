// Payment step. 'stripe' is fully no-touch: a Stripe Checkout link, confirmed by Stripe's webhook.
// 'manual' keeps your Mashreq QR: the client sends a reference and you confirm with one Telegram tap.
import crypto from 'node:crypto';
import { CFG, PRICE } from './config.mjs';
export async function paymentLink(order) {
  const amount = PRICE[order.cur][order.tier];
  if (CFG.payProvider !== 'stripe') return { url: null, amount };
  if (CFG.testMode) return { url: `https://checkout.stripe.test/${order.id}`, amount };
  const p = new URLSearchParams({
    mode: 'payment', 'line_items[0][quantity]': '1',
    'line_items[0][price_data][currency]': order.cur.toLowerCase(),
    'line_items[0][price_data][unit_amount]': String(Math.round(amount * 100)),
    'line_items[0][price_data][product_data][name]': `NAKSH369 ${order.tierName} reading (${order.type}, AI-generated)`,
    'metadata[order_id]': order.id, client_reference_id: order.id,
    success_url: `${CFG.publicUrl}/paid`, cancel_url: `${CFG.publicUrl}/cancelled`,
    expires_at: String(Math.floor(Date.now() / 1000) + 23 * 3600), // inside WhatsApp's 24-hour reply window
  });
  const r = await fetch('https://api.stripe.com/v1/checkout/sessions', { method: 'POST', headers: { Authorization: 'Bearer ' + CFG.stripeKey, 'Content-Type': 'application/x-www-form-urlencoded' }, body: p });
  if (!r.ok) throw new Error('Stripe ' + r.status + ' ' + (await r.text()).slice(0, 300));
  return { url: (await r.json()).url, amount };
}
/** Stripe-Signature check (t=...,v1=...), 5-minute tolerance. */
export function stripeEvent(raw, header, now = Date.now()) {
  const parts = Object.fromEntries((header || '').split(',').map(kv => kv.split('=')));
  if (!parts.t || !parts.v1 || !CFG.stripeWebhookSecret) return null;
  if (Math.abs(now / 1000 - Number(parts.t)) > 300) return null;
  const want = crypto.createHmac('sha256', CFG.stripeWebhookSecret).update(`${parts.t}.${raw}`).digest('hex');
  if (want.length !== parts.v1.length || !crypto.timingSafeEqual(Buffer.from(want), Buffer.from(parts.v1))) return null;
  return JSON.parse(raw);
}
