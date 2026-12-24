import { NextResponse } from 'next/server';
import { fetchAstrologyChart } from '@/lib/astrology';

export const dynamic = 'force-dynamic';

// Checks that the site can reach NAKSH369's own KP engine, with a fixed public test chart (no client data).
// The answer is kept for 10 minutes so this check cannot run up engine calls.
let last: { at: number; body: any; status: number } | null = null;

export async function GET() {
  if (last && Date.now() - last.at < 600000) return NextResponse.json(last.body, { status: last.status });
  let body: any, status = 200;
  try {
    const c = await fetchAstrologyChart({ name: 'Test', dob: '1978-08-23', birthTime: '23:53', birthPlace: 'New Delhi, India', lat: 28.6139, lng: 77.209, tz: 'Asia/Kolkata' });
    body = { ok: true, engine: c.blueprint.engine?.name, version: c.blueprint.engine?.version, testChart: { lagna: c.blueprint.lagna?.sign, moonNakshatra: c.blueprint.luminaries?.moon?.nakshatra } };
  } catch (e: any) {
    body = { ok: false, error: String(e?.message || e).slice(0, 200) }; status = 503;
  }
  last = { at: Date.now(), body, status };
  return NextResponse.json(body, { status });
}
