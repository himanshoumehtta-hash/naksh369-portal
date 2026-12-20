// NAKSH369 free chart engine: sidereal (Lahiri) positions, Lagna, nakshatra,
// Vimshottari dasha and numerology. Runs in the visitor's browser.
// Planetary positions come from Astronomy Engine (MIT licence, Don Cross).
import * as A from 'astronomy-engine';

export const SIGNS = ['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
export const SIGNS_HI = ['Mesha','Vrishabha','Mithuna','Karka','Simha','Kanya','Tula','Vrishchika','Dhanu','Makara','Kumbha','Meena'];
export const SIGN_LORDS = ['Mars','Venus','Mercury','Moon','Sun','Mercury','Venus','Mars','Jupiter','Saturn','Saturn','Jupiter'];
export const NAKSHATRAS = ['Ashwini','Bharani','Krittika','Rohini','Mrigashira','Ardra','Punarvasu','Pushya','Ashlesha','Magha','Purva Phalguni','Uttara Phalguni','Hasta','Chitra','Swati','Vishakha','Anuradha','Jyeshtha','Mula','Purva Ashadha','Uttara Ashadha','Shravana','Dhanishta','Shatabhisha','Purva Bhadrapada','Uttara Bhadrapada','Revati'];
const DASHA_ORDER = ['Ketu','Venus','Sun','Moon','Mars','Rahu','Jupiter','Saturn','Mercury'];
const DASHA_YEARS: Record<string, number> = { Ketu:7, Venus:20, Sun:6, Moon:10, Mars:7, Rahu:18, Jupiter:16, Saturn:19, Mercury:17 };
const YEAR_DAYS = 365.25;

const norm = (x: number) => ((x % 360) + 360) % 360;
const rad = Math.PI / 180;

/** Lahiri (Chitrapaksha) ayanamsa in degrees, true (with nutation). */
export function lahiri(t: A.AstroTime): number {
  const T = t.tt / 36525; // Julian centuries of TT from J2000
  const mean = 23.8570923254552 + (5028.796195 * T + 1.1054348 * T * T) / 3600;
  return mean + A.e_tilt(t).dpsi / 3600;
}

/** Convert a local wall-clock time in an IANA time zone to a UTC Date. */
export function localToUtc(y: number, mo: number, d: number, h: number, mi: number, tz: string): Date {
  const guess = Date.UTC(y, mo - 1, d, h, mi);
  const offsetAt = (ms: number) => {
    const f = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const p: Record<string, number> = {};
    for (const part of f.formatToParts(new Date(ms))) if (part.type !== 'literal') p[part.type] = Number(part.value);
    return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - ms;
  };
  let utc = guess - offsetAt(guess);
  utc = guess - offsetAt(utc);
  return new Date(utc);
}

export interface Placement { name: string; lon: number; sign: number; deg: number; house?: number; retro?: boolean }
export interface Chart {
  utc: Date; ayanamsa: number; lagna: Placement | null; planets: Placement[];
  moon: Placement; nakshatra: { index: number; name: string; pada: number; lord: string };
  dasha: { md: string; mdStart: Date; mdEnd: Date; ad: string; adStart: Date; adEnd: Date } | null;
}

function tropicalLon(body: string, t: A.AstroTime): number {
  if (body === 'Sun') return A.SunPosition(t).elon;
  if (body === 'Moon') return A.EclipticGeoMoon(t).lon;
  return A.Ecliptic(A.GeoVector(body as A.Body, t, true)).elon;
}

function meanNode(t: A.AstroTime): number {
  const T = t.tt / 36525;
  return norm(125.0445479 - 1934.1362891 * T + 0.0020754 * T * T + T * T * T / 467441 - T * T * T * T / 60616000);
}

function ascendant(t: A.AstroTime, lat: number, lon: number): number {
  const ramc = norm(A.SiderealTime(t) * 15 + lon) * rad;
  const eps = A.e_tilt(t).tobl * rad;
  const phi = lat * rad;
  const asc = Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(eps) + Math.tan(phi) * Math.sin(eps)));
  return norm(asc / rad);
}

const place = (name: string, lon: number): Placement => ({ name, lon, sign: Math.floor(lon / 30), deg: lon % 30 });

function addDays(d: Date, days: number) { return new Date(d.getTime() + days * 86400000); }

export function vimshottari(moonLon: number, birth: Date, at: Date) {
  const span = 360 / 27;
  const idx = Math.floor(moonLon / span);
  const lord = DASHA_ORDER[idx % 9];
  const done = (moonLon % span) / span;
  // start of the birth mahadasha (in the past)
  let start = addDays(birth, -done * DASHA_YEARS[lord] * YEAR_DAYS);
  let i = DASHA_ORDER.indexOf(lord);
  for (let k = 0; k < 30; k++) {
    const md = DASHA_ORDER[(i + k) % 9];
    const end = addDays(start, DASHA_YEARS[md] * YEAR_DAYS);
    if (at < end) {
      let aStart = start;
      const j = DASHA_ORDER.indexOf(md);
      for (let m = 0; m < 9; m++) {
        const ad = DASHA_ORDER[(j + m) % 9];
        const aEnd = addDays(aStart, DASHA_YEARS[md] * DASHA_YEARS[ad] / 120 * YEAR_DAYS);
        if (at < aEnd) return { md, mdStart: start, mdEnd: end, ad, adStart: aStart, adEnd: aEnd };
        aStart = aEnd;
      }
    }
    start = end;
  }
  return null;
}

export function computeChart(utc: Date, lat: number, lon: number, timeKnown = true, now = new Date()): Chart {
  const t = A.MakeTime(utc);
  const ay = lahiri(t);
  const sid = (x: number) => norm(x - ay);
  const names = ['Sun','Moon','Mars','Mercury','Jupiter','Venus','Saturn'];
  const planets = names.map(n => place(n, sid(tropicalLon(n, t))));
  // retrograde: compare with position 1 hour later
  const t2 = A.MakeTime(new Date(utc.getTime() + 3600000));
  for (const p of planets) {
    if (p.name === 'Sun' || p.name === 'Moon') continue;
    const d = norm(tropicalLon(p.name, t2) - tropicalLon(p.name, t) + 180) - 180;
    p.retro = d < 0;
  }
  const rahu = sid(meanNode(t));
  planets.push(place('Rahu', rahu), place('Ketu', norm(rahu + 180)));
  const lagna = timeKnown ? place('Lagna', sid(ascendant(t, lat, lon))) : null;
  if (lagna) for (const p of planets) p.house = ((p.sign - lagna.sign + 12) % 12) + 1;
  const moon = planets[1];
  const span = 360 / 27;
  const ni = Math.floor(moon.lon / span);
  return {
    utc, ayanamsa: ay, lagna, planets, moon,
    nakshatra: { index: ni, name: NAKSHATRAS[ni], pada: Math.floor((moon.lon % span) / (span / 4)) + 1, lord: DASHA_ORDER[ni % 9] },
    dasha: vimshottari(moon.lon, utc, now),
  };
}

// ── Numerology ──────────────────────────────────────────────────────────────
const digitSum = (n: number) => String(n).split('').reduce((a, c) => a + Number(c), 0);
export function reduceToRoot(n: number): number { while (n > 9) n = digitSum(n); return n; }
/** Birth (Moolank / psychic) number: the day of birth reduced to one digit. */
export const birthNumber = (day: number) => reduceToRoot(day);
/** Destiny (Bhagyank / life path) number: all digits of the full date reduced to one digit. */
export const destinyNumber = (y: number, m: number, d: number) => reduceToRoot(digitSum(d) + digitSum(m) + digitSum(y));
