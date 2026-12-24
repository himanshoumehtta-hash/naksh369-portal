// Birth places from the site's own GeoNames list (CC BY 4.0) in public/places/.
// Each row is [name, country code, lat, lon, index into tz.json, population].
export type Place = { name: string; cc: string; lat: number; lon: number; tz: string; pop: number };

export const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

const PLACES = process.env.NEXT_PUBLIC_PLACES_BASE || '/places/';
const cache: Record<string, Promise<any>> = {};
function loadJson(path: string) { if (!cache[path]) cache[path] = fetch(path).then(r => r.json()); return cache[path]; }

/** Browser search for the place picker: up to 8 places whose name starts with, then contains, the text. */
export async function searchPlaces(q: string): Promise<Place[]> {
  const f = fold(q.split(',')[0]);
  if (f.length < 2) return [];
  const key = /[a-z]/.test(f[0]) ? f[0] : '_';
  const [rows, tzs] = await Promise.all([loadJson(`${PLACES}${key}.json`), loadJson(`${PLACES}tz.json`)]);
  const starts: Place[] = [], has: Place[] = [];
  for (const r of rows as any[]) {
    const n = fold(r[0]);
    const p = { name: r[0], cc: r[1], lat: r[2], lon: r[3], tz: tzs[r[4]], pop: r[5] };
    if (n.startsWith(f)) starts.push(p); else if (n.includes(f) && has.length < 8) has.push(p);
    if (starts.length >= 8) break;
  }
  return [...starts, ...has].slice(0, 8);
}

let regionNames: Intl.DisplayNames | null = null;
export const countryName = (cc: string) => { try { regionNames ||= new Intl.DisplayNames(['en'], { type: 'region' }); return regionNames.of(cc) || cc; } catch { return cc; } };

/** A time zone the engine can use: an IANA zone name, or a fixed offset such as +04:51 or +05:53:20. */
export function validZone(z: unknown): z is string {
  if (typeof z !== 'string' || !z || z.length > 64) return false;
  if (/^[+-]\d{2}:\d{2}(:\d{2})?$/.test(z)) return true;
  try { new Intl.DateTimeFormat('en-US', { timeZone: z }); return true; } catch { return false; }
}
