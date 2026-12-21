// Muhurat finder and car numerology for NAKSH369's automated reports.
// Everything here is computed, not written by the AI: the AI only explains the windows this file finds.
// Rules follow common Vedic muhurat practice (panchang: vara, tithi, nakshatra; Rahu Kaal; Tara and Chandra bala).
// Himanshou: check the nakshatra and weekday lists below against your own practice and change them here.
import * as A from 'astronomy-engine';
import { lahiri, localToUtc, NAKSHATRAS, SIGNS, computeChart, birthNumber, destinyNumber, reduceToRoot } from './jyotish.mjs';

const norm = (x) => ((x % 360) + 360) % 360;
const NAK = 360 / 27;
export const VARA = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const VARA_LORD = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'];
const HORA_ORDER = ['Sun', 'Venus', 'Mercury', 'Moon', 'Saturn', 'Jupiter', 'Mars'];
// Rahu Kaal: which eighth of the daytime, counted from 1, by weekday (Sunday first).
const RAHU_PART = [8, 2, 7, 5, 6, 4, 3];
export const TITHIS = ['Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami', 'Shashthi', 'Saptami', 'Ashtami', 'Navami', 'Dashami', 'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Purnima'];

const N = (...names) => new Set(names.map(n => NAKSHATRAS.indexOf(n)));
/** Muhurat rules by purpose. tithiAvoid uses 1-30 (Shukla 1-15, Krishna 16-30). */
export const PURPOSES = {
  property: {
    label: 'Property registration or purchase',
    nak: N('Rohini', 'Mrigashira', 'Punarvasu', 'Pushya', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati', 'Anuradha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Uttara Bhadrapada', 'Revati'),
    vara: new Set([1, 3, 4, 5]), // Monday, Wednesday, Thursday, Friday
    hours: [9, 17], // office hours, local time
    horas: new Set(['Jupiter', 'Venus', 'Mercury', 'Moon']),
  },
  marriage: {
    label: 'Marriage',
    nak: N('Rohini', 'Mrigashira', 'Magha', 'Uttara Phalguni', 'Hasta', 'Swati', 'Anuradha', 'Mula', 'Uttara Ashadha', 'Uttara Bhadrapada', 'Revati'),
    vara: new Set([1, 3, 4, 5]),
    hours: [6, 23],
    horas: new Set(['Jupiter', 'Venus', 'Moon', 'Mercury']),
  },
  interview: {
    label: 'Job interview',
    nak: N('Ashwini', 'Rohini', 'Mrigashira', 'Punarvasu', 'Pushya', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati', 'Anuradha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Uttara Bhadrapada', 'Revati'),
    vara: new Set([0, 1, 3, 4, 5]),
    hours: [8, 19],
    horas: new Set(['Jupiter', 'Sun', 'Mercury', 'Venus']),
    anyDay: true, // an interview date is often fixed: still list the best hours on any weekday
  },
  vehicle: {
    label: 'Taking delivery of a car',
    nak: N('Ashwini', 'Mrigashira', 'Punarvasu', 'Pushya', 'Hasta', 'Chitra', 'Swati', 'Anuradha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Revati'),
    vara: new Set([1, 3, 4, 5]),
    hours: [8, 20],
    horas: new Set(['Venus', 'Mercury', 'Jupiter', 'Moon']),
  },
};
const RIKTA_AMA = new Set([4, 9, 14, 19, 24, 29, 30]);

/** Panchang facts at one moment (tropical differences equal sidereal ones). */
export function panchangAt(date) {
  const t = A.MakeTime(date);
  const sunT = A.SunPosition(t).elon, moonT = A.EclipticGeoMoon(t).lon;
  const ay = lahiri(t);
  const moonS = norm(moonT - ay), sunS = norm(sunT - ay);
  const tithi = Math.floor(norm(moonT - sunT) / 12) + 1; // 1..30
  return { tithi, nak: Math.floor(moonS / NAK), moonSign: Math.floor(moonS / 30), sunS, moonS, t };
}
export const tithiName = (n) => (n <= 15 ? 'Shukla ' : 'Krishna ') + (n === 30 ? 'Amavasya' : TITHIS[(n - 1) % 15]);

/** Tara bala: count from the birth nakshatra; 3 (Vipat), 5 (Pratyari) and 7 (Naidhana) are avoided. */
export const tara = (birthNak, nak) => ((nak - birthNak + 27) % 27) % 9 + 1;
export const taraOk = (birthNak, nak) => ![3, 5, 7].includes(tara(birthNak, nak));
/** Chandra bala: the transit Moon 6th, 8th or 12th from the birth Moon sign is avoided. */
export const chandraOk = (birthSign, sign) => ![6, 8, 12].includes(((sign - birthSign + 12) % 12) + 1);

function angDist(a, b) { const d = Math.abs(norm(a - b)); return d > 180 ? 360 - d : d; }
/** Marriage season checks: no Sun in Sagittarius or Pisces (Kharmas), no combust Jupiter or Venus. */
function marriageSeasonOk(p) {
  const sunSign = Math.floor(p.sunS / 30);
  if (sunSign === 8 || sunSign === 11) return 'Sun in ' + SIGNS[sunSign] + ' (Kharmas)';
  for (const [body, orb] of [['Jupiter', 11], ['Venus', 10]]) {
    const lon = norm(A.Ecliptic(A.GeoVector(body, p.t, true)).elon - lahiri(p.t));
    if (angDist(lon, p.sunS) < orb) return body + ' combust';
  }
  return '';
}

function sunTimes(y, m, d, place) {
  const obs = new A.Observer(place.lat, place.lon, 0);
  const midnight = localToUtc(y, m, d, 0, 0, place.tz);
  const rise = A.SearchRiseSet(A.Body.Sun, obs, +1, midnight, 1);
  const set = A.SearchRiseSet(A.Body.Sun, obs, -1, midnight, 1);
  if (!rise || !set) return null;
  return { rise: rise.date, set: set.date };
}

const fmtLocal = (date, tz) => new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(date);
const fmtDay = (date, tz) => new Intl.DateTimeFormat('en-GB', { timeZone: tz, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(date);
const localParts = (date, tz) => { const p = {}; for (const x of new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', weekday: 'short', hour: '2-digit', minute: '2-digit' }).formatToParts(date)) p[x.type] = x.value; return { wd: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), h: Number(p.hour) + Number(p.minute) / 60 }; };

/**
 * Finds muhurat windows between two dates (inclusive) at a place.
 * people: [{ nak, moonSign }] for each person whose Tara and Chandra bala must hold.
 * Returns up to `max` windows, best first, each with its date, local times and panchang.
 */
export function findWindows(purpose, from, to, place, people = [], { max = 5, stepMin = 10, minLen = 40 } = {}) {
  const P = PURPOSES[purpose];
  if (!P) throw new Error('unknown purpose ' + purpose);
  const out = [], skipped = [];
  const day = new Date(Date.UTC(from.y, from.m - 1, from.d));
  const end = Date.UTC(to.y, to.m - 1, to.d);
  for (let n = 0; day.getTime() <= end && n < 120; n++, day.setUTCDate(day.getUTCDate() + 1)) {
    const y = day.getUTCFullYear(), m = day.getUTCMonth() + 1, d = day.getUTCDate();
    const st = sunTimes(y, m, d, place);
    if (!st) continue;
    const wd = localParts(st.rise, place.tz).wd;
    if (!P.vara.has(wd) && !P.anyDay) { skipped.push({ y, m, d, why: VARA[wd] }); continue; }
    const len = st.set - st.rise, part = len / 8;
    const rk = [st.rise.getTime() + (RAHU_PART[wd] - 1) * part, st.rise.getTime() + RAHU_PART[wd] * part];
    const hora = (ms) => {
      // day horas from sunrise to sunset, night horas after; the first hora belongs to the weekday's lord
      const dayLen = len / 12;
      const k = ms < st.set.getTime() ? Math.floor((ms - st.rise.getTime()) / dayLen) : 12 + Math.floor((ms - st.set.getTime()) / ((86400000 - len) / 12));
      return HORA_ORDER[(HORA_ORDER.indexOf(VARA_LORD[wd]) + k) % 7];
    };
    const startMs = localToUtc(y, m, d, P.hours[0], 0, place.tz).getTime();
    const endMs = localToUtc(y, m, d, P.hours[1], 0, place.tz).getTime();
    let run = null; const runs = [];
    for (let ms = Math.max(startMs, st.rise.getTime()); ms <= endMs; ms += stepMin * 60000) {
      const p = panchangAt(new Date(ms));
      let good = P.nak.has(p.nak) && !RIKTA_AMA.has(p.tithi) && !(ms >= rk[0] && ms < rk[1])
        && people.every(b => taraOk(b.nak, p.nak) && chandraOk(b.moonSign, p.moonSign));
      if (good && purpose === 'marriage' && marriageSeasonOk(p)) good = false;
      if (good) {
        if (!run) run = { start: ms, p, score: 0, horas: new Set() };
        run.end = Math.min(ms + stepMin * 60000, endMs);
        const h = hora(ms); if (P.horas.has(h)) { run.score += 1; run.horas.add(h); }
      } else if (run) { runs.push(run); run = null; }
    }
    if (run) runs.push(run);
    for (const r of runs) {
      if (r.end - r.start < minLen * 60000) continue;
      out.push({
        date: `${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y}`, day: fmtDay(new Date(r.start), place.tz),
        from: fmtLocal(new Date(r.start), place.tz), to: fmtLocal(new Date(r.end), place.tz),
        nakshatra: NAKSHATRAS[r.p.nak], tithi: tithiName(r.p.tithi), weekday: VARA[wd],
        rahuKaal: `${fmtLocal(new Date(rk[0]), place.tz)} to ${fmtLocal(new Date(rk[1]), place.tz)}`,
        goodHoras: [...r.horas], score: r.score + (P.vara.has(wd) ? 3 : 0) + Math.min(6, (r.end - r.start) / 3600000),
      });
    }
  }
  out.sort((a, b) => b.score - a.score);
  return { windows: out.slice(0, max), skipped, purpose: P.label };
}

/** Birth nakshatra and Moon sign for Tara and Chandra bala. */
export function moonOf(dob, tob, place) {
  const [d, m, y] = dob.split('/').map(Number);
  const [hh, mm] = tob ? tob.split(':').map(Number) : [12, 0];
  const c = computeChart(localToUtc(y, m, d, hh, mm, place.tz), place.lat, place.lon, !!tob);
  return { nak: c.nakshatra.index, moonSign: c.moon.sign, nakName: c.nakshatra.name };
}

// ── Car numerology ──────────────────────────────────────────────────────────
// Friendly and unfriendly numbers, colours and days for each root number (a common Indian numerology table).
// Himanshou: check this table against your own and change it here.
export const NUM = {
  1: { friends: [1, 2, 3, 5, 9], avoid: [8], colours: ['gold', 'orange', 'yellow'], day: 'Sunday' },
  2: { friends: [1, 2, 3, 5], avoid: [8, 9], colours: ['white', 'cream', 'silver'], day: 'Monday' },
  3: { friends: [1, 2, 3, 5, 9], avoid: [6], colours: ['yellow', 'gold'], day: 'Thursday' },
  4: { friends: [1, 5, 6, 7], avoid: [2, 9], colours: ['grey', 'blue'], day: 'Saturday' },
  5: { friends: [1, 2, 3, 5, 6], avoid: [], colours: ['green', 'light grey'], day: 'Wednesday' },
  6: { friends: [4, 5, 6, 8], avoid: [3], colours: ['white', 'light blue', 'pink'], day: 'Friday' },
  7: { friends: [1, 4, 5, 6], avoid: [8, 9], colours: ['white', 'light green'], day: 'Monday' },
  8: { friends: [5, 6, 8], avoid: [1, 2, 4], colours: ['dark blue', 'black'], day: 'Saturday' },
  9: { friends: [1, 2, 3, 5, 9], avoid: [4, 8], colours: ['red', 'maroon'], day: 'Tuesday' },
};
const digits = (s) => String(s).replace(/\D/g, '');
export const plateRoot = (plate) => { const ds = digits(plate); return ds ? reduceToRoot(ds.split('').reduce((a, c) => a + Number(c), 0)) : null; };

/** Facts for a car numerology report: the buyer's numbers, each plate checked, good colours and delivery dates. */
export function carNumerology(o, place) {
  const [d, m, y] = o.dob.split('/').map(Number);
  const b = birthNumber(d), dn = destinyNumber(y, m, d);
  const verdict = (r) => (NUM[b].avoid.includes(r) || NUM[dn].avoid.includes(r)) ? 'not advised'
    : (NUM[b].friends.includes(r) && NUM[dn].friends.includes(r)) ? 'very good'
      : (NUM[b].friends.includes(r) || NUM[dn].friends.includes(r)) ? 'good' : 'neutral';
  const plates = (o.plates || []).slice(0, 10).map(p => ({ plate: p, root: plateRoot(p), verdict: plateRoot(p) ? verdict(plateRoot(p)) : 'no digits' }));
  const goodRoots = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(r => verdict(r) === 'very good' || verdict(r) === 'good');
  const colours = [...new Set([...NUM[b].colours, ...NUM[dn].colours])];
  let delivery = null;
  if (o.from && o.to && place) {
    const me = moonOf(o.dob, o.tob, place);
    delivery = findWindows('vehicle', o.from, o.to, place, [me], { max: 4 });
    delivery.windows = delivery.windows.map(w => { const [dd, mm, yy] = w.date.split('/').map(Number); const r = destinyNumber(yy, mm, dd); return { ...w, dateNumber: r, dateVerdict: verdict(r) }; })
      .sort((a, b) => (b.dateVerdict === 'very good') - (a.dateVerdict === 'very good') || b.score - a.score);
  }
  return { birthNumber: b, destinyNumber: dn, goodRoots, avoidRoots: [...new Set([...NUM[b].avoid, ...NUM[dn].avoid])], colours, plates, delivery };
}
