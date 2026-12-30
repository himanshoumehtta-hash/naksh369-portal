// Free 20-minute fit call: Himanshou's booking page.
// Cal.com (free plan) is the booking tool. Paste the event's public link below once it exists, for example
// https://cal.com/<his-username>/fit-call. A Google Calendar appointment-schedule link still works as a fallback.
// Only these two kinds of link are accepted; until one is set, the site keeps offering WhatsApp to choose a time.
export const FIT_CALL_BOOKING_URL_RAW = 'https://calendar.app.google/WdStwwBPnsmKo1BP6';

const CAL_COM = /^https:\/\/cal\.com\/[A-Za-z0-9_-]+\/[A-Za-z0-9_-]+\/?$/;
const GOOGLE_BOOKING = /^https:\/\/(calendar\.app\.google\/[A-Za-z0-9]+|calendar\.google\.com\/calendar\/(u\/\d+\/)?appointments\/schedules\/[A-Za-z0-9_-]+)\/?$/;

export const FIT_CALL_BOOKING_URL =
  CAL_COM.test(FIT_CALL_BOOKING_URL_RAW) || GOOGLE_BOOKING.test(FIT_CALL_BOOKING_URL_RAW) ? FIT_CALL_BOOKING_URL_RAW : '';

const IS_CAL = CAL_COM.test(FIT_CALL_BOOKING_URL);

// Cal.com only: fill in the visitor's name and email so they don't type them twice, and pass a short reference
// (Discovery or application id) so a booking can be matched to the lead in Supabase. No birth details, ever.
export function fitCallLink(opts: { name?: string; email?: string; ref?: string; source?: 'discovery' | 'apply' } = {}): string {
  if (!FIT_CALL_BOOKING_URL || !IS_CAL) return FIT_CALL_BOOKING_URL;
  const u = new URL(FIT_CALL_BOOKING_URL);
  const name = (opts.name || '').trim().slice(0, 80);
  const email = (opts.email || '').trim().slice(0, 120);
  const ref = (opts.ref || '').replace(/[^A-Za-z0-9-]/g, '').slice(0, 40);
  if (name) u.searchParams.set('name', name);
  if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) u.searchParams.set('email', email);
  if (ref) { u.searchParams.set('ref', ref); u.searchParams.set('metadata[ref]', ref); }
  if (opts.source) u.searchParams.set('metadata[source]', opts.source);
  return u.toString();
}
