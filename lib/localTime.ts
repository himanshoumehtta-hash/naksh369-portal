// Old local clock times in India that the IANA time zone database does not model.
// Mumbai kept Bombay Time (UTC+4:51) for civil use until 1955, and Kolkata kept
// Calcutta Time (UTC+5:53:20) until 1948, long after IST was adopted in 1906.
// The browser's Asia/Kolkata zone treats both cities as IST, so a birth time read off
// a local clock there comes out about 39 minutes early (Mumbai) or 23 minutes late (Kolkata).
// Sources (read 22 Dec 2026): Wikipedia "Bombay Time" and "Time in India".
// The exact end days and how these cities applied War Time (1 Sep 1942 to 15 Oct 1945)
// are not settled in the sources, so the visitor always sees the choice and can change it.

export type ClockChoice = { id: string; label: string; offsetMin: number | null }; // null = use the IANA zone
export type ClockInfo = { city: string; choices: ClockChoice[]; defaultId: string; note: string };

const CITIES = [
  { city: 'Mumbai', lat: 18.975, lon: 72.826, km: 35, local: 'Bombay Time (UTC+4:51)', offsetMin: 4 * 60 + 51, until: '1955-01-01', endText: 'until 1955' },
  { city: 'Kolkata', lat: 22.572, lon: 88.364, km: 30, local: 'Calcutta Time (UTC+5:53:20)', offsetMin: 5 * 60 + 53 + 20 / 60, until: '1948-09-01', endText: 'until 1948' },
];
const WAR_FROM = '1942-09-01', WAR_TO = '1945-10-15';

function km(lat1: number, lon1: number, lat2: number, lon2: number) {
  const r = Math.PI / 180, dLat = (lat2 - lat1) * r, dLon = (lon2 - lon1) * r;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.sin(dLon / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(a));
}

/** Choices of clock for a birth in Mumbai or Kolkata on a date when the city kept its own time; null otherwise. */
export function localClockInfo(cc: string, lat: number, lon: number, dobIso: string): ClockInfo | null {
  if (cc !== 'IN' || !/^\d{4}-\d{2}-\d{2}$/.test(dobIso)) return null;
  const c = CITIES.find(x => km(lat, lon, x.lat, x.lon) <= x.km);
  if (!c) return null;
  const yearEnd = String(Number(c.until.slice(0, 4)) + 1) + '-01-01'; // show the choice through the uncertain final year
  if (dobIso >= yearEnd) return null;
  const war = dobIso >= WAR_FROM && dobIso < WAR_TO;
  const choices: ClockChoice[] = [
    { id: 'local', label: c.local, offsetMin: c.offsetMin },
    { id: 'zone', label: war ? 'IST War Time (UTC+6:30)' : 'Indian Standard Time (UTC+5:30)', offsetMin: null },
  ];
  const defaultId = war || dobIso >= c.until ? 'zone' : 'local';
  const note = war
    ? `${c.city} kept its own local time ${c.endText}, and India moved IST one hour ahead from September 1942 to October 1945. Records differ on which clock ${c.city} hospitals used in those years, so please choose the one on your record if you know it.`
    : `${c.city} kept its own local time ${c.endText}, after the rest of India moved to IST. A birth time from a local clock or certificate of that time is usually in ${c.local.split(' (')[0]}. Change this only if your record says IST.`;
  return { city: c.city, choices, defaultId, note };
}

/** UTC instant for a wall-clock time at a fixed offset from UTC, in minutes. */
export function fixedOffsetToUtc(y: number, mo: number, d: number, h: number, mi: number, offsetMin: number): Date {
  return new Date(Date.UTC(y, mo - 1, d, h, mi) - Math.round(offsetMin * 60000));
}
