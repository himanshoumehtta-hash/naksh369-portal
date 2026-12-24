import { NextResponse } from 'next/server';
import { fetchAstrologyChart, ChartError } from '@/lib/astrology';
import { buildMomentReport } from '@/lib/freeReport';
import { rateLimit, getClientIP, rateLimitResponse, sanitizeString } from '@/lib/security';

export const dynamic = 'force-dynamic';

// Free Moment Report for website visitors.
// Birth details are sent to NAKSH369's own KP engine to draw the chart and are NOT stored here.
// No paid API or AI model is used: the wording comes from lib/reportText.ts.
const validTz = (tz: string) => { try { new Intl.DateTimeFormat('en', { timeZone: tz }); return true; } catch { return false; } };

export async function POST(req: Request) {
  if (!rateLimit(`free-report:${getClientIP(req)}`, 6, 60000)) return rateLimitResponse();
  const b = await req.json().catch(() => null);
  if (!b || typeof b !== 'object') return NextResponse.json({ error: 'Please send your birth details.' }, { status: 400 });

  const name = sanitizeString(String(b.name || '')).slice(0, 80);
  const dob = String(b.dob || '');
  const time = b.time ? String(b.time) : '';
  const place = sanitizeString(String(b.place || '')).slice(0, 120);
  const lat = Number(b.lat), lon = Number(b.lon);
  const tz = String(b.tz || '');
  const year = Number(dob.slice(0, 4));

  if (!/^\d{4}-\d{2}-\d{2}$/.test(dob) || isNaN(Date.parse(dob)) || year < 1900 || Date.parse(dob) > Date.now()) return NextResponse.json({ error: 'Please check your date of birth.' }, { status: 400 });
  if (time && !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return NextResponse.json({ error: 'Please check your time of birth.' }, { status: 400 });
  if (!isFinite(lat) || !isFinite(lon) || Math.abs(lat) > 66 || Math.abs(lon) > 180) return NextResponse.json({ error: 'Please choose your place of birth from the list.' }, { status: 400 });
  if (!(/^[+-]\d{2}:\d{2}(:\d{2})?$/.test(tz) || validTz(tz))) return NextResponse.json({ error: 'Please choose your place of birth from the list.' }, { status: 400 });
  if (b.consent !== true) return NextResponse.json({ error: 'Please accept the Legal Disclaimer, Terms and Privacy Policy first.' }, { status: 400 });

  try {
    const chart = await fetchAstrologyChart({ name, dob, birthTime: time, birthPlace: place, lat, lng: lon, tz });
    const report = buildMomentReport(chart.blueprint, { name, dob, time: time || null, place, tz });
    return NextResponse.json({ report }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (e: any) {
    console.error('free-report', e instanceof ChartError ? e.message : e);
    return NextResponse.json({ error: 'Your report could not be prepared just now. Please try again in a minute.' }, { status: 502 });
  }
}
