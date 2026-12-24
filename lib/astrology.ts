// Birth chart from NAKSH369's own KP engine (free, hosted on the NAKSH369 Supabase project).
// No paid astrology API is used. The engine is called from the server only.
//   KP_SERVICE_URL    e.g. https://<project>.supabase.co/functions/v1/kp-engine
//   KP_SERVICE_KEY    Supabase anon key of that project (falls back to NEXT_PUBLIC_SUPABASE_ANON_KEY)
//   KP_SERVICE_TOKEN  shared secret the engine checks in the x-service-token header

export interface BirthData {
  name: string;
  dob: string;            // YYYY-MM-DD
  birthTime?: string;     // HH:MM, local clock; empty when unknown
  birthPlace: string;     // as shown to the client, e.g. "Mumbai, India"
  lat: number | null;
  lng: number | null;
  tz: string | null;      // IANA zone, or a fixed offset such as +04:51
}

export interface AstrologyChart {
  source: 'naksh369-kp-engine';
  timeKnown: boolean;
  place: { name: string; lat: number; lng: number; tz: string };
  blueprint: any;
}

export class ChartError extends Error {}

export async function fetchAstrologyChart(birth: BirthData): Promise<AstrologyChart> {
  const url = (process.env.KP_SERVICE_URL || '').replace(/\/+$/, '');
  const key = process.env.KP_SERVICE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
  if (!url || !key) throw new ChartError('The chart engine is not configured (KP_SERVICE_URL).');

  // Fail closed: never draw a chart for a guessed place or time zone.
  if (birth.lat == null || birth.lng == null || !birth.tz) {
    throw new ChartError(`No verified coordinates and time zone are saved for "${birth.birthPlace}". Ask the client to pick the birth place from the list, then try again.`);
  }
  const timeKnown = /^\d{1,2}:\d{2}$/.test(birth.birthTime || '');
  const body: Record<string, unknown> = {
    date: birth.dob,
    time: timeKnown ? birth.birthTime : '12:00',
    lat: Number(birth.lat),
    lon: Number(birth.lng),
    ...(/^[+-]\d{2}:\d{2}/.test(birth.tz) ? { utcOffset: birth.tz } : { tz: birth.tz }),
    options: { birthTimeApproximate: !timeKnown },
  };

  const res = await fetch(`${url}/v1/blueprint`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${key}`,
      apikey: key,
      'x-service-token': process.env.KP_SERVICE_TOKEN || '',
    },
    body: JSON.stringify(body),
    cache: 'no-store',
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data || data.error) {
    throw new ChartError(`The chart engine could not draw this chart: ${data?.error || `HTTP ${res.status}`}`);
  }
  return {
    source: 'naksh369-kp-engine',
    timeKnown,
    place: { name: birth.birthPlace, lat: Number(birth.lat), lng: Number(birth.lng), tz: birth.tz },
    blueprint: data,
  };
}
