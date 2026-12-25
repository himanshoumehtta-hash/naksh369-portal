// Builds the free NAKSH369 Golden Life Map from the KP engine's blueprint.
// No calculation happens here: placements, cusps and dasha dates all come from the engine.
// The wording comes from lib/reportText.ts (draft for Himanshou's review).
import {
  PLANET, LAGNA, MOON_SIGN, NAKSHATRA, GIFT, AREAS, GOLDEN, WINDOW, NUMBER, CTA, DISCLAIMER,
  MESSAGE, THEME, CARDS, CHAPTER_HEADLINE, PAGES, AREA_EXTRA, LEARNING_JOURNEY, GOLDEN_NOTE, INTENTION, NEXT_MOMENT, QUOTE, ABOUT,
} from './reportText';
import { birthNumber, destinyNumber, SIGNS, SIGN_LORDS } from './jyotish';
import { buildYearMap, type YearMap } from './yearMap';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const NAK_SPAN = 360 / 27;

export interface AreaCard { id: string; label: string; headline: string; text: string; opportunity: string; step: string }
export interface Chapter { dates: string; headline: string; text: string; golden: boolean }
export interface LifeMap {
  version: 'lifemap-1';
  name: string; firstName: string;
  birth: { date: string; time: string; place: string };
  timeKnown: boolean; generated: string; engine: string;
  cautions: string[];
  message: string;
  theme: { headline: string; text: string };
  cards: { label: string; headline: string; text: string }[];
  intention: string;
  pages: typeof PAGES;
  areas: Record<string, AreaCard>;
  learning: typeof LEARNING_JOURNEY;
  chapters: Chapter[];
  goldenLine: string;
  goldenNote: typeof GOLDEN_NOTE;
  next: typeof NEXT_MOMENT;
  quote: string; about: string;
  cta: typeof CTA; disclaimer: string[];
  /** Free 2027 Personal Year Map (lead magnet), from the same engine blueprint. */
  year2027?: YearMap;
}

export const fmtDay = (iso: string) => { const [y, m, d] = iso.slice(0, 10).split('-').map(Number); return `${d} ${MONTHS[m - 1]} ${y}`; };
const fmtLongDay = (iso: string) => { const [y, m, d] = iso.slice(0, 10).split('-').map(Number); return `${String(d).padStart(2, '0')} ${MONTHS_LONG[m - 1]} ${y}`; };
const fmtMonth = (iso: string) => { const [y, m] = iso.slice(0, 7).split('-').map(Number); return `${MONTHS_LONG[m - 1]} ${y}`; };
const ageAt = (dob: string, iso: string) => {
  const [by, bm, bd] = dob.split('-').map(Number); const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  return y - by - (m < bm || (m === bm && d < bd) ? 1 : 0);
};
const signIndex = (s: string) => SIGNS.indexOf(s);
const clock = (t: string) => { const [h, m] = t.split(':').map(Number); return `${String(((h + 11) % 12) + 1).padStart(2, '0')}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`; };

export function buildLifeMap(bp: any, ctx: { name: string; dob: string; time: string | null; place: string; tz: string; now?: Date }): LifeMap {
  const now = ctx.now || new Date();
  const nowIso = now.toISOString();
  const iso = (v: any) => (typeof v === 'string' ? v : new Date(v).toISOString());
  const timeKnown = !!ctx.time;
  const name = (ctx.name || '').trim();
  const firstName = name.split(/\s+/)[0] || '';
  const lagna = bp.lagna, moon = bp.luminaries?.moon, sun = bp.luminaries?.sun;
  const run = bp.dasha?.running || {};
  const md = run.mahadasha;
  const cautions: string[] = [];

  if (!timeKnown) {
    cautions.push('You did not give a birth time, so this Life Map is read from your Moon sign and the dates are approximate. Add your birth time for a sharper map.');
    const pos = moon ? moon.lon % NAK_SPAN : NAK_SPAN / 2;
    if (pos < 6.6 || NAK_SPAN - pos < 6.6) cautions.push('Your birth star may differ depending on your exact birth time.');
  } else if (bp.birthTimeSensitivity?.lagnaAtRisk) {
    cautions.push('Your rising sign is close to changing at your birth time, so it is worth checking the time on your birth record.');
  }

  const T = analyseChart(bp, { dob: ctx.dob, timeKnown, now });
  const { hits, strengthOf, subs, need, label, best, goldenFrom, goldenLine } = T;
  type Sub = ChartSub;

  // Dated chapters: the next shorter periods of the one running now, then the sub-periods after it.
  const chapters: Chapter[] = [];
  const say = (lord: string) => `A season of ${PLANET[lord]?.theme}. A good time to ${PLANET[lord]?.lean}.`;
  const cur = subs.find(s => s.now);
  if (cur) {
    // Skip a short period that ends within six weeks, show the next two, then the rest of the current sub-period as one.
    const soon = new Date(now.getTime() + 45 * 864e5).toISOString();
    const parts = cur.parts.filter(p => p.end > soon);
    for (const p of parts.slice(0, 2)) chapters.push({ dates: `${fmtMonth(p.start <= nowIso ? nowIso : p.from)} to ${fmtMonth(p.to)}`, headline: CHAPTER_HEADLINE[p.lord], text: say(p.lord), golden: false });
    if (parts.length > 2) chapters.push({ dates: `${fmtMonth(parts[2].from)} to ${fmtMonth(cur.to)}`, headline: CHAPTER_HEADLINE[cur.lord], text: say(cur.lord), golden: cur === best });
  }
  for (const s of subs) {
    if (chapters.length >= 4) break;
    if (s === cur && chapters.length) continue;
    chapters.push({ dates: `${fmtMonth(s.now ? nowIso : s.from)} to ${fmtMonth(s.to)}`, headline: CHAPTER_HEADLINE[s.lord], text: say(s.lord), golden: s === best });
  }
  if (best && !chapters.some(c => c.golden)) chapters[chapters.length - 1] = { dates: `${fmtMonth(goldenFrom)} to ${fmtMonth(best.to)}`, headline: CHAPTER_HEADLINE[best.lord], text: say(best.lord), golden: true };

  const areas: Record<string, AreaCard> = {};
  for (const a of AREAS) {
    const pl = strengthOf(a.cusp);
    const w = subs.find(s => hits(s.lord, a.houses) >= need);
    const extra = AREA_EXTRA[a.id];
    areas[a.id] = {
      id: a.id, label: a.title, headline: extra.headline,
      text: `${extra.opener || ''}${a.line}${pl && GIFT[pl] ? ` Your chart gives you ${GIFT[pl]} here.` : ''}`,
      opportunity: !w ? WINDOW.none : w.now ? WINDOW.now(label(w), fmtDay(w.to), a.act) : WINDOW.next(label(w), fmtDay(w.from), ageAt(ctx.dob, w.from), a.act),
      step: extra.step,
    };
  }

  const [y, m, d] = ctx.dob.split('-').map(Number);
  const nd = destinyNumber(y, m, d); void birthNumber;
  const themeSign = timeKnown && lagna ? lagna.sign : moon?.sign;
  const leadSign = timeKnown && lagna ? lagna.sign : sun?.sign;
  const cards = [
    { label: 'Leadership', headline: CARDS.lead, text: LAGNA[leadSign] || '' },
    { label: 'Heart', headline: CARDS.heart, text: MOON_SIGN[moon?.sign] || '' },
    { label: 'Gifts', headline: CARDS.gifts, text: moon ? `You were born under ${NAKSHATRA[moon.nakshatra] || moon.nakshatra}` : '' },
    { label: 'Purpose', headline: CARDS.purpose, text: `Your destiny number is ${nd}: ${NUMBER[nd].split(': ')[0]}. ${NUMBER[nd].split(': ')[1].replace(/^./, c => c.toUpperCase())}.` },
  ];
  // The intention follows the period that covers most of the coming year.
  const mid = new Date(now.getTime() + 182 * 864e5).toISOString();
  const yearLord = cur?.parts.find(p => p.start <= mid && p.end > mid)?.lord || cur?.lord || md?.lord || 'Jupiter';

  return {
    version: 'lifemap-1', name, firstName,
    birth: { date: fmtLongDay(ctx.dob), time: timeKnown ? clock(ctx.time!) : 'Not known', place: ctx.place },
    timeKnown, generated: nowIso,
    engine: `${bp.engine?.name || 'NAKSH369 KP Engine'} ${bp.engine?.version || ''}`.trim(),
    cautions,
    message: MESSAGE[md?.lord] || MESSAGE.Jupiter,
    theme: THEME[themeSign] || THEME.Cancer,
    cards, intention: INTENTION(PLANET[yearLord]?.lean || PLANET.Jupiter.lean),
    pages: PAGES, areas, learning: LEARNING_JOURNEY,
    chapters, goldenLine, goldenNote: GOLDEN_NOTE,
    next: NEXT_MOMENT, quote: QUOTE, about: ABOUT,
    cta: CTA, disclaimer: DISCLAIMER,
    year2027: buildYearMap(bp, { dob: ctx.dob, timeKnown }),
  };
}

export interface ChartSub { md: string; lord: string; from: string; to: string; now: boolean; parts: { lord: string; from: string; to: string; start: string; end: string }[] }

/** Shared reading of the engine output: which houses each planet stands for, the sub-periods ahead and the golden period. */
export function analyseChart(bp: any, ctx: { dob: string; timeKnown: boolean; now: Date; years?: number }) {
  const { timeKnown, now } = ctx;
  const nowIso = now.toISOString();
  const iso = (v: any) => (typeof v === 'string' ? v : new Date(v).toISOString());
  const moon = bp.luminaries?.moon;
  const md = bp.dasha?.running?.mahadasha;
  // Houses a planet stands for. With a birth time: KP significations from the engine.
  // Without one: lordship and placement counted from the Moon sign.
  const moonIdx = moon ? signIndex(moon.sign) : 0;
  const fromMoon = (h: number) => (moonIdx + h - 1) % 12;
  const planetHouses = (pl: string): number[] => {
    if (timeKnown) return (bp.planets || []).find((p: any) => p.name === pl)?.signifies || [];
    const out = new Set<number>();
    for (let h = 1; h <= 12; h++) if (SIGN_LORDS[fromMoon(h)] === pl) out.add(h);
    const p = (bp.planets || []).find((x: any) => x.name === pl);
    if (p) out.add(((signIndex(p.sign) - moonIdx + 12) % 12) + 1);
    return [...out];
  };
  const hits = (pl: string, houses: number[]) => planetHouses(pl).filter(h => houses.includes(h)).length;
  const strengthOf = (cusp: number) => (timeKnown ? bp.cusps?.[cusp - 1]?.subLord : SIGN_LORDS[fromMoon(cusp)]);

  // Sub-periods from now, up to twelve years ahead, with their own shorter periods.
  const horizon = new Date(now.getTime() + (ctx.years || 12) * 365.25 * 864e5).toISOString();
  const subs: ChartSub[] = [];
  for (const maha of bp.dasha?.list || []) for (const sub of maha.periods || []) {
    const start = iso(sub.start), end = iso(sub.end);
    if (end < nowIso || start > horizon) continue;
    subs.push({ md: maha.lord, lord: sub.lord, from: sub.from, to: sub.to, now: start <= nowIso, parts: (sub.periods || []).map((p: any) => ({ lord: p.lord, from: p.from, to: p.to, start: iso(p.start), end: iso(p.end) })) });
  }
  const need = timeKnown ? 2 : 1;
  const label = (s: { md: string; lord: string }) => (md && s.md !== md.lord ? (s.lord === s.md ? `start of your ${s.md} chapter` : `${s.lord} period of your ${s.md} chapter`) : `${s.lord} period`);

  // Golden period: the sub-period linking most strongly to growth, recognition and goals.
  let best: ChartSub | null = null, bestScore = 0;
  for (const s of subs) { const sc = hits(s.lord, GOLDEN.houses) * 2 + hits(s.md, GOLDEN.houses); if (sc > bestScore) { best = s; bestScore = sc; } }
  if (bestScore < 2) best = null;
  const goldenFrom = best ? (best.now ? nowIso.slice(0, 10) : best.from) : '';
  const goldenLine = best ? `${GOLDEN.line(label(best), fmtDay(goldenFrom), fmtDay(best.to), ageAt(ctx.dob, goldenFrom), ageAt(ctx.dob, best.to))} ${GOLDEN.act}` : GOLDEN.none;

  const cur = subs.find(s => s.now) || null;
  return { moonIdx, planetHouses, hits, strengthOf, subs, need, label, best, goldenFrom, goldenLine, cur, nowIso };
}
