// The paid NAKSH369 Life Map Reading (9 pages, ₹1,499): the Golden Life Map, made fuller.
// Everything chart-based comes from the KP engine's blueprint; the wording comes from lib/reportText.ts (draft).
import { buildLifeMap, analyseChart, fmtDay, type LifeMap } from './freeReport';
import { AREAS, PLANET, CHAPTER_HEADLINE, PAID_PAGES, QUESTION_KEYS, QUESTION_TEXT, ACTIVATION, PERSONAL_YEAR, PAID_CTA, NUMBER } from './reportText';
import { calculateLifePath, calculateBirthdayNumber, calculatePersonalYear, lifePathDescriptions } from './numerology';

const MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const fmtMonth = (iso: string) => { const [y, m] = iso.slice(0, 7).split('-').map(Number); return `${MONTHS_LONG[m - 1]} ${y}`; };
const ageAt = (dob: string, iso: string) => {
  const [by, bm, bd] = dob.split('-').map(Number); const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  return y - by - (m < bm || (m === bm && d < bd) ? 1 : 0);
};
const GRAHAS = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'];

export interface Window { label: string; from: string; to: string; age: number; now: boolean }
export interface PaidLifeMap extends LifeMap {
  paidPages: typeof PAID_PAGES;
  question: { text: string; areaId: string | null; intro: string };
  bestYears: { id: string; label: string; windows: Window[] }[];
  decade: { dates: string; ages: string; label: string; headline: string; theme: string; areas: string[]; golden: boolean; now: boolean }[];
  months: { dates: string; lord: string; headline: string; lean: string }[];
  activation: { daily: string; weekly: string; season: string; dailyLord: string; seasonLord: string };
  numbers2: { lifePath: number; lifePathText: string; birthday: number; birthdayText: string; years: { year: number; n: number; text: string }[] };
  placements: { name: string; sign: string; house: number | null; star: string }[];
  d1: { firstSign: number; lagnaSign: number | null; planets: { name: string; sign: number; retro: boolean }[] };
  paidCta: typeof PAID_CTA;
}

const SIGNS = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
const numText = (n: number) => (NUMBER[n] || lifePathDescriptions[n] || '').replace(' — ', ': ');

export function buildPaidLifeMap(bp: any, ctx: { name: string; dob: string; time: string | null; place: string; tz: string; questions?: string | null; now?: Date }): PaidLifeMap {
  const now = ctx.now || new Date();
  const base = buildLifeMap(bp, ctx);
  const timeKnown = !!ctx.time;
  const T = analyseChart(bp, { dob: ctx.dob, timeKnown, now, years: 20 });
  const { hits, subs, need, label, cur, nowIso } = T;
  // The golden period stays the one the free report shows (twelve years ahead).
  const g = analyseChart(bp, { dob: ctx.dob, timeKnown, now }).best;
  const best = g ? subs.find(s => s.from === g.from && s.lord === g.lord) || null : null;
  const win = (s: typeof subs[number]): Window => ({ label: label(s), from: s.now ? nowIso.slice(0, 10) : s.from, to: s.to, age: ageAt(ctx.dob, s.now ? nowIso : s.from), now: s.now });

  // Up to two favourable windows per area, and a fuller opportunity line on each area card.
  // Shorter windows too: the months inside each sub-period over the next five years.
  const fiveYears = new Date(now.getTime() + 5 * 365.25 * 864e5).toISOString();
  const shortWins = subs.flatMap(s => s.parts.filter(p => p.end > nowIso && p.start < fiveYears).map(p => ({ lord: p.lord, w: { label: `${p.lord} months of your ${label(s).replace(/^start of your (\w+) chapter$/, '$1 period')}`, from: p.start <= nowIso ? nowIso.slice(0, 10) : p.from, to: p.to, age: ageAt(ctx.dob, p.start <= nowIso ? nowIso : p.from), now: p.start <= nowIso } })));
  const bestYears = AREAS.map(a => {
    const longW = subs.find(s => hits(s.lord, a.houses) >= need);
    const shortW = shortWins.find(x => hits(x.lord, a.houses) >= need)?.w;
    const windows = [shortW, longW ? win(longW) : undefined].filter((x): x is Window => !!x).sort((x, y) => x.from.localeCompare(y.from));
    if (longW && windows.length < 2) { const second = subs.find(s => s !== longW && hits(s.lord, a.houses) >= need); if (second) windows.push(win(second)); }
    return { id: a.id, label: a.title, windows: windows.slice(0, 2) };
  });
  for (const b of bestYears) {
    const card = base.areas[b.id];
    if (!card) continue;
    const extra = b.windows.filter(w => !card.opportunity.includes(fmtDay(w.from)));
    for (const w of extra) card.opportunity += w.now ? ` You are in the ${w.label} now, until ${fmtDay(w.to)}, which also supports it.` : ` The ${w.label} from ${fmtDay(w.from)}, around age ${w.age}, is another good window.`;
  }

  // The client's question: which life area it touches, by keywords.
  const q = (ctx.questions || '').trim();
  const lower = q.toLowerCase();
  const found = q ? QUESTION_KEYS.filter(([, keys]) => keys.some(k => new RegExp(`\\b${k}`).test(lower))).map(([id]) => id) : [];
  const areaId = found.length === 1 ? found[0] : found.length ? found[0] : null;
  const areaLabel = AREAS.find(a => a.id === areaId)?.title || '';
  const question = { text: q, areaId, intro: !q ? QUESTION_TEXT.none : areaId ? QUESTION_TEXT.intro(areaLabel) : QUESTION_TEXT.general };

  // The decade ahead, sub-period by sub-period, with the areas each one favours.
  const tenYears = new Date(now.getTime() + 10 * 365.25 * 864e5).toISOString();
  const decade = subs.filter(s => s.now || s.from <= tenYears.slice(0, 10)).map(s => {
    const w = win(s);
    return {
      dates: `${fmtMonth(w.from)} to ${fmtMonth(s.to)}`, ages: `${w.age} to ${ageAt(ctx.dob, s.to)}`, label: label(s).replace(/^start/, 'Start'),
      headline: CHAPTER_HEADLINE[s.lord], theme: PLANET[s.lord]?.theme || '',
      areas: AREAS.filter(a => hits(s.lord, a.houses) >= need).map(a => a.title.split(' and ')[0]).slice(0, 3),
      golden: s === best, now: s.now,
    };
  });

  // The next twelve months, by the shorter periods inside the sub-periods.
  const yearEnd = new Date(now.getTime() + 365 * 864e5).toISOString();
  const months: PaidLifeMap['months'] = [];
  for (const s of subs) for (const p of s.parts) {
    if (p.end <= nowIso || p.start >= yearEnd) continue;
    const a1 = fmtMonth(p.start <= nowIso ? nowIso : p.from), a2 = fmtMonth(p.end < yearEnd ? p.to : yearEnd);
    months.push({ dates: a1 === a2 ? a1 : `${a1} to ${a2}`, lord: p.lord, headline: CHAPTER_HEADLINE[p.lord], lean: PLANET[p.lord]?.lean || '' });
  }

  const pdLord = cur?.parts.find(p => p.start <= nowIso && p.end > nowIso)?.lord || cur?.lord || 'Jupiter';
  const adLord = cur?.lord || 'Jupiter';
  const activation = { daily: ACTIVATION[pdLord].daily, weekly: ACTIVATION[adLord].weekly, season: ACTIVATION[adLord].season, dailyLord: pdLord, seasonLord: adLord };

  const lifePath = calculateLifePath(ctx.dob), birthday = calculateBirthdayNumber(ctx.dob);
  const y0 = now.getFullYear() + (now.getMonth() >= 10 ? 1 : 0);
  const years = [y0, y0 + 1, y0 + 2].map(y => { const n = calculatePersonalYear(ctx.dob, y); const k = n > 9 ? n.toString().split('').reduce((a, c) => a + Number(c), 0) : n; return { year: y, n, text: PERSONAL_YEAR[k] || '' }; });

  const placements = (bp.planets || []).filter((p: any) => GRAHAS.includes(p.name)).map((p: any) => ({ name: p.name, sign: p.sign, house: timeKnown ? p.house : null, star: p.nakshatra }));
  const lagnaSign = timeKnown && bp.lagna ? SIGNS.indexOf(bp.lagna.sign) : null;
  const moonSign = SIGNS.indexOf(bp.luminaries?.moon?.sign);
  const d1 = { lagnaSign, firstSign: lagnaSign ?? Math.max(0, moonSign), planets: (bp.planets || []).filter((p: any) => GRAHAS.includes(p.name)).map((p: any) => ({ name: p.name, sign: SIGNS.indexOf(p.sign), retro: !!p.retrograde && !['Rahu', 'Ketu'].includes(p.name) })) };

  return {
    ...base, paidPages: PAID_PAGES, question, bestYears, decade, months, activation,
    numbers2: { lifePath, lifePathText: numText(lifePath), birthday, birthdayText: numText(birthday), years },
    placements, d1, paidCta: PAID_CTA,
  };
}
