// Stripe (UAE) card payments for NAKSH369 readings. Test mode only by default.
// Nothing here runs until STRIPE_SECRET_KEY is set in Netlify (Site configuration > Environment variables).
// A live key (sk_live_...) is refused unless STRIPE_ALLOW_LIVE is set to 'true' there as well, which is Himanshou's decision.
import { PRICES, CURRENCIES, type Cur } from '@/lib/currency';

export type Item = 'ask' | 'spark' | 'bp';
export const ITEM_NAMES: Record<Item, string> = { ask: 'NAKSH369 Ask reading', spark: 'NAKSH369 Spark reading', bp: 'NAKSH369 Blueprint reading' };

export function stripeKey(): { key: string; live: boolean } | null {
  const key = process.env.STRIPE_SECRET_KEY || '';
  if (key.startsWith('sk_test_')) return { key, live: false };
  if (key.startsWith('sk_live_') && process.env.STRIPE_ALLOW_LIVE === 'true') return { key, live: true };
  return null;
}

/** Amount in the currency's smallest unit, from the price shown on the site. */
export function amountMinor(item: Item, cur: Cur): number {
  const shown = PRICES[cur][item];
  const n = parseFloat(shown.replace(/[^0-9.]/g, ''));
  return Math.round(n * 100);
}

export function isCur(c: unknown): c is Cur { return typeof c === 'string' && (CURRENCIES as string[]).includes(c); }
export function isItem(i: unknown): i is Item { return i === 'ask' || i === 'spark' || i === 'bp'; }
